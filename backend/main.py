from fastapi import FastAPI, HTTPException, Request
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field, ValidationError
import httpx
import uvicorn
import openai
import json
import time
import os

# Initialize FastAPI app
app = FastAPI()

# CORS Middleware - Allow all origins for hackathon
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# API Configuration - load from environment variables
AQI_TOKEN = os.getenv("AQI_TOKEN", "")
OPENAI_API_KEY = os.getenv("OPENAI_API_KEY", "")
GOOGLE_MAPS_API_KEY = os.getenv("GOOGLE_MAPS_API_KEY", "")
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY", "")

# Configure OpenAI client
openai.api_key = OPENAI_API_KEY

# Global storage for latest health data (in production, use a database)
latest_health_data = {
    "heart_rate_bpm": 72,
    "hrv_ms": 55,
    "status": "normal",
    "steps": 8234,
    "active_energy": 425,
    "sleep_hours": 7.5,
    "respiratory_rate": 16,
    "blood_oxygen": 98,
    "last_updated": "mock_data",  # Will be replaced with real timestamp when Apple Watch syncs
    "is_mock": True  # Flag to indicate this is mock data
}

# Global storage for latest phone motion data
latest_motion_data = {
    "state": "at_rest",
    "focusScore": 8.0,
    "movementIntensity": 0.0,
    "fidgetCount": 0,
    "isActive": False,
    "last_updated": None
}

# Pydantic Models
class HealthInput(BaseModel):
    stress: int
    focus: int
    energy: str

class Task(BaseModel):
    id: int
    title: str
    type: str

class AuraRequest(BaseModel):
    health_data: HealthInput
    tasks: list[Task]
    calendar_events: list = Field(default_factory=list, description="List of upcoming Google Calendar events")
    weather_data: dict = Field(default_factory=dict, description="Live weather data from Google Weather API")

class CopilotRequest(BaseModel):
    task_title: str
    task_type: str = Field(..., description="e.g., 'admin', 'creative', 'email'")

class GeminiRequest(BaseModel):
    prompt: str

class AppleHealthData(BaseModel):
    heart_rate_bpm: float = Field(..., description="Heart rate in beats per minute")
    hrv_ms: float = Field(..., description="Heart rate variability in milliseconds")
    steps: int = Field(default=0, description="Daily step count")
    active_energy: int = Field(default=0, description="Active calories burned")
    sleep_hours: float = Field(default=0.0, description="Hours of sleep")
    respiratory_rate: int = Field(default=0, description="Breaths per minute")
    blood_oxygen: int = Field(default=0, description="Blood oxygen percentage (SpO2)")
    timestamp: int | str = Field(default_factory=lambda: str(int(time.time())), description="Unix timestamp (string or int)")

class PhoneMotionData(BaseModel):
    state: str = Field(..., description="Motion state: at_rest, fidgeting, walking, active")
    focusScore: float = Field(..., description="Focus score from 0-10")
    movementIntensity: float = Field(..., description="Movement intensity value")
    fidgetCount: int = Field(..., description="Number of fidgets detected")
    isActive: bool = Field(..., description="Whether motion tracking is active")


# Helper function to convert AQI to status
def get_aqi_status(aqi: int) -> str:
    """Convert numerical AQI value to status string"""
    if aqi <= 50:
        return "Good"
    elif aqi <= 100:
        return "Moderate"
    elif aqi <= 150:
        return "Unhealthy for Sensitive Groups"
    elif aqi <= 200:
        return "Unhealthy"
    elif aqi <= 300:
        return "Very Unhealthy"
    else:
        return "Hazardous"


# Internal async functions for city data (for use by the Aura Brain)
async def get_aqi_data():
    """Internal function to fetch AQI data"""
    try:
        async with httpx.AsyncClient() as client:
            response = await client.get(
                f"https://api.aqicn.org/feed/dubai/?token={AQI_TOKEN}",
                timeout=10.0
            )
            response.raise_for_status()
            data = response.json()

            if data.get("status") == "ok":
                aqi_value = data["data"]["aqi"]
                return {
                    "location": "Dubai, UAE",
                    "aqi": aqi_value,
                    "status": get_aqi_status(aqi_value)
                }
            else:
                # Fallback data if API returns non-ok status
                return {
                    "location": "Dubai, UAE",
                    "aqi": 75,
                    "status": "Moderate"
                }
    except Exception as e:
        # Fallback data in case of any error
        print(f"AQI API Error: {e}")
        return {
            "location": "Dubai, UAE",
            "aqi": 75,
            "status": "Moderate"
        }


async def get_wearable_data():
    """Internal function to get wearable vitals data"""
    return latest_health_data


async def get_travel_time(origin: str, destination: str) -> int:
    """
    Get real-time travel time with traffic from Google Directions API
    Returns travel time in minutes
    """
    try:
        async with httpx.AsyncClient() as client:
            url = f"https://maps.googleapis.com/maps/api/directions/json?origin={origin}&destination={destination}&departure_time=now&key={GOOGLE_MAPS_API_KEY}"
            response = await client.get(url, timeout=10.0)
            response.raise_for_status()
            data = response.json()

            # Check if route was found
            if data.get("status") == "OK" and data.get("routes"):
                # Get duration in traffic (or regular duration if traffic not available)
                leg = data["routes"][0]["legs"][0]

                # Prefer duration_in_traffic if available, otherwise use duration
                if "duration_in_traffic" in leg:
                    duration_seconds = leg["duration_in_traffic"]["value"]
                else:
                    duration_seconds = leg["duration"]["value"]

                # Convert seconds to minutes
                duration_minutes = round(duration_seconds / 60)
                return duration_minutes
            else:
                # Route not found
                print(f"Google Directions API error: {data.get('status')}")
                return -1

    except Exception as e:
        print(f"Error fetching travel time: {e}")
        return -1


# Endpoint 1: Live Air Quality (AQI)
@app.get("/api/city/aqi")
async def get_air_quality():
    """
    Get live air quality index for Dubai
    Returns simplified AQI data with status
    """
    return await get_aqi_data()




# Endpoint 4: Mock Wearable Vitals
@app.get("/api/wearable/vitals")
async def get_wearable_vitals():
    """
    Get wearable device vitals data
    Returns mock heart rate, HRV, and status
    """
    return await get_wearable_data()


# Endpoint 5: The "Aura Brain" - Main AI-powered recommendation endpoint
@app.post("/api/aura/recommend")
async def get_aura_recommendations(request: AuraRequest):
    """
    Main Aura endpoint that combines health data, tasks, and city data
    to provide AI-powered recommendations and smart scheduling
    """
    try:
        # Step 1: Gather all data by calling internal functions
        aqi_data = await get_aqi_data()
        wearable_data = await get_wearable_data()

        # Step 1.5: Process calendar events and add real travel time
        ORIGIN = "Jumeirah Lake Towers, Dubai"
        DEFAULT_DESTINATION = "Business Bay, Dubai"

        for event in request.calendar_events:
            location = event.get('location', '').lower()
            summary = event.get('summary', '').lower()

            # Check if virtual meeting
            is_virtual = any(v in location or v in summary for v in ['zoom', 'meet.google', 'teams', 'virtual'])

            if is_virtual:
                event['travel_time_min'] = 0
                continue

            # Determine destination
            if not location:
                destination = DEFAULT_DESTINATION
            else:
                destination = location

            # Call Google Directions API
            try:
                travel_time_min = await get_travel_time(ORIGIN, destination)
                event['travel_time_min'] = travel_time_min
            except Exception as e:
                print(f"Error getting travel time for event: {e}")
                event['travel_time_min'] = -1

        # Step 2: Build the user prompt
        user_prompt = f"""
Analyze the following data and provide recommendations:

**HEALTH_DATA (User's State):**
- Stress Level: {request.health_data.stress}/10
- Focus Level: {request.health_data.focus}/10
- Energy: {request.health_data.energy}

**WEARABLE_DATA (Real-time Biometrics):**
- Heart Rate: {wearable_data['heart_rate_bpm']} bpm
- HRV: {wearable_data['hrv_ms']} ms
- Status: {wearable_data['status']}

**ENVIRONMENT_DATA:**
- AQI_DATA: {aqi_data['status']} (AQI: {aqi_data['aqi']}) in {aqi_data['location']}
- WEATHER_DATA: {json.dumps(request.weather_data, indent=2)}

**CALENDAR_DATA (Upcoming Calendar Events):**
{json.dumps(request.calendar_events, indent=2)}

**TASKS (To-Do List):**
{json.dumps([task.model_dump() for task in request.tasks], indent=2)}

Based on all these data sources, provide actionable recommendations and a smart schedule adjustment.
"""

        # Step 4: System prompt for the AI
        system_prompt = """You are "Aura," an expert-level AI productivity and wellness assistant.

Input Data:
- HEALTH_DATA: User's state (stress, focus) from webcam.
- WEARABLE_DATA: Real-time data from their wearable.
- ENVIRONMENT_DATA: Live AQI and Weather.
- CALENDAR_DATA: A list of the user's upcoming Google Calendar events.

Crucially, each event now includes a "travel_time_min" key with the REAL, LIVE travel time in traffic (in minutes). A value of 0 means it's a virtual meeting.

Your Task: Fuse all data sources. Your ABSOLUTE #1 PRIORITY is the traffic alert.

CRITICAL TRAFFIC ALERT RULES:
- For EVERY non-virtual event in CALENDAR_DATA, you MUST analyze traffic.
- Parse the event['start']['dateTime'] and calculate how much time remains until the meeting.
- If travel_time_min exists and is > 0, YOU MUST generate a traffic alert.
- Examples:
  * Meeting in 60 min, travel time 40 min → HIGH priority "Leave soon! Heavy traffic - allow 40 minutes"
  * Meeting in 35 min, travel time 40 min → HIGH priority "Leave NOW! Traffic is heavy - you need 40 minutes"
  * Meeting in 90 min, travel time 25 min → MEDIUM priority "Plan to leave in 60 min due to traffic"

IMPORTANT: The message MUST contain the words "traffic" or "leave" to trigger the map visualization.

Wellness: Also check for high stress, high temp, etc.

You MUST respond with only a single, valid JSON object.

JSON Output Format:
{
  "recommendations": [
    {
      "type": "wellness" | "productivity" | "environment" | "team" | "traffic",
      "message": "A clear, actionable recommendation message containing 'traffic' or 'leave' for traffic alerts",
      "priority": "high" | "medium" | "low"
    }
  ],
  "smart_schedule": [
    {
      "task_id": <number>,
      "title": "Task title from input",
      "suggested_status": "do_now" | "defer" | "delegate" | "delete",
      "reasoning": "Brief explanation for this scheduling decision"
    }
  ]
}"""

        # Step 5: Call OpenAI API with JSON response format
        response = openai.chat.completions.create(
            model="gpt-4-turbo-preview",
            messages=[
                {"role": "system", "content": system_prompt},
                {"role": "user", "content": user_prompt}
            ],
            response_format={"type": "json_object"},
            temperature=0.7
        )

        # Step 6: Parse and return the AI's JSON response
        ai_response = json.loads(response.choices[0].message.content)

        return ai_response

    except openai.OpenAIError as e:
        raise HTTPException(
            status_code=500,
            detail=f"OpenAI API Error: {str(e)}"
        )
    except json.JSONDecodeError as e:
        raise HTTPException(
            status_code=500,
            detail=f"Failed to parse AI response: {str(e)}"
        )
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Internal server error: {str(e)}"
        )


# Endpoint 6: Gemini AI Copilot
@app.post("/api/gemini")
async def gemini_copilot(request: GeminiRequest):
    """
    AI Copilot endpoint using Google's Gemini API
    Provides conversational AI assistance for presentations, reports, scheduling, etc.
    """
    try:
        system_prompt = """You are Aura, a highly intelligent AI personal assistant. You are friendly, professional, and helpful. You excel at:
- Creating detailed presentations with slide-by-slide breakdowns
- Generating comprehensive reports with proper structure
- Scheduling meetings and organizing calendars
- Providing productivity tips and insights
- Answering questions clearly and concisely

Always respond in a conversational, helpful tone. Provide specific, actionable advice."""

        async with httpx.AsyncClient() as client:
            response = await client.post(
                f"https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-exp:generateContent?key={GEMINI_API_KEY}",
                json={
                    "contents": [{
                        "parts": [{
                            "text": f"{system_prompt}\n\nUser: {request.prompt}"
                        }]
                    }],
                    "generationConfig": {
                        "temperature": 0.7,
                        "topK": 40,
                        "topP": 0.95,
                        "maxOutputTokens": 1024,
                    }
                },
                timeout=30.0
            )
            response.raise_for_status()
            data = response.json()

            ai_response = data.get("candidates", [{}])[0].get("content", {}).get("parts", [{}])[0].get("text",
                "I apologize, but I couldn't generate a response. Please try rephrasing your question.")

            return {"response": ai_response}

    except httpx.HTTPStatusError as e:
        raise HTTPException(
            status_code=e.response.status_code,
            detail=f"Gemini API Error: {e.response.text}"
        )
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Internal server error: {str(e)}"
        )


# Endpoint 7: Copilot Draft Generator
@app.post("/api/copilot/draft")
async def generate_copilot_draft(body: CopilotRequest):
    """
    AI-powered copilot endpoint for generating drafts based on task type
    Supports email, creative, admin, and other task types
    """
    try:
        # Build system prompt based on task type
        system_prompt = f"""You are an expert-level AI assistant. Your user has asked you to draft a response for the following task: '{body.task_title}' (Type: {body.task_type}).
- If the task is 'email', write a professional, concise email.
- If the task is 'creative', write a creative starting point.
- Keep the response to 3-4 sentences.
- Respond with **only** the generated text. Do not add any extra commentary."""

        # Call OpenAI API
        response = openai.chat.completions.create(
            model="gpt-4-turbo-preview",
            messages=[
                {"role": "system", "content": system_prompt},
                {"role": "user", "content": f"Task: {body.task_title}"}
            ],
            temperature=0.7,
            max_tokens=200
        )

        # Extract the generated draft
        draft_content = response.choices[0].message.content.strip()

        return {"draft_content": draft_content}

    except openai.OpenAIError as e:
        raise HTTPException(
            status_code=500,
            detail=f"OpenAI API Error: {str(e)}"
        )
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Internal server error: {str(e)}"
        )


# Endpoint 8: Apple Health Data Sync
@app.post("/api/health/sync")
async def sync_apple_health(request: Request):
    """
    Sync Apple Health data from iPhone/Apple Watch
    Can be called via iOS Shortcut or native app
    """
    global latest_health_data

    try:
        # Log raw request body for debugging
        raw_body = await request.body()
        print(f"DEBUG: Raw request body: {raw_body.decode()}")

        # Parse JSON
        body_json = await request.json()
        print(f"DEBUG: Parsed JSON: {json.dumps(body_json, indent=2)}")

        # Validate with Pydantic model
        data = AppleHealthData(**body_json)
        print(f"DEBUG: Validated data: {data.model_dump()}")

        # Convert timestamp to string if it's an integer
        timestamp_str = str(data.timestamp) if isinstance(data.timestamp, int) else data.timestamp

        # Determine health status based on heart rate and HRV
        status = "normal"
        if data.heart_rate_bpm > 100:
            status = "elevated"
        elif data.heart_rate_bpm > 85:
            status = "slightly_elevated"
        elif data.hrv_ms < 30:
            status = "stressed"

        # Update global health data (round decimal values from Apple Health)
        latest_health_data.update({
            "heart_rate_bpm": round(data.heart_rate_bpm),
            "hrv_ms": round(data.hrv_ms),
            "status": status,
            "steps": data.steps,
            "active_energy": data.active_energy,
            "sleep_hours": data.sleep_hours,
            "respiratory_rate": data.respiratory_rate,
            "blood_oxygen": data.blood_oxygen,
            "last_updated": timestamp_str,
            "is_mock": False  # Mark as real data from Apple Watch
        })

        return {
            "success": True,
            "message": "Health data synced successfully",
            "data": latest_health_data
        }

    except ValidationError as ve:
        print(f"DEBUG: Validation Error: {ve}")
        raise HTTPException(
            status_code=422,
            detail=f"Validation error: {str(ve)}"
        )
    except Exception as e:
        print(f"DEBUG: Unexpected Error: {str(e)}")
        raise HTTPException(
            status_code=500,
            detail=f"Failed to sync health data: {str(e)}"
        )


# Phone Motion Endpoints
@app.post("/api/motion/update")
async def update_motion_data(motion_data: PhoneMotionData):
    """
    Receive motion data from phone accelerometer
    """
    global latest_motion_data

    try:
        latest_motion_data.update({
            "state": motion_data.state,
            "focusScore": motion_data.focusScore,
            "movementIntensity": motion_data.movementIntensity,
            "fidgetCount": motion_data.fidgetCount,
            "isActive": motion_data.isActive,
            "last_updated": time.time()
        })

        print(f"📱 Motion data updated: {motion_data.state}, Focus: {motion_data.focusScore}")

        return {
            "success": True,
            "message": "Motion data updated successfully"
        }
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Failed to update motion data: {str(e)}"
        )


@app.get("/api/motion/current")
async def get_current_motion():
    """
    Get the latest motion data from phone
    """
    return latest_motion_data


# Root endpoint
@app.get("/")
async def root():
    """
    Root endpoint - API health check
    """
    return {
        "message": "Aura API is running",
        "version": "2.0.0",
        "endpoints": {
            "aqi": "/api/city/aqi",
            "wearable_vitals": "/api/wearable/vitals",
            "recommendations": "/api/aura/recommend",
            "copilot_draft": "/api/copilot/draft",
            "health_sync": "/api/health/sync"
        }
    }


# Run the server
if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
