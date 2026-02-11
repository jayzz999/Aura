#!/bin/bash

echo "🚗 Testing Live Traffic Alert System"
echo "===================================="
echo ""

# Test data: Create a meeting that starts in 45 minutes
# With 40 minutes travel time, this should trigger a "LEAVE NOW" alert

CURRENT_TIME=$(date -u +"%Y-%m-%dT%H:%M:%SZ")
MEETING_TIME=$(date -u -v +45M +"%Y-%m-%dT%H:%M:%SZ")

echo "📅 Current time: $CURRENT_TIME"
echo "📅 Meeting time: $MEETING_TIME (in 45 minutes)"
echo "🚗 Travel time: 40 minutes (heavy traffic)"
echo ""

# Create test request payload
cat > /tmp/test_traffic_payload.json <<EOF
{
  "health_data": {
    "stress": 6,
    "focus": 7,
    "energy": "medium"
  },
  "tasks": [
    {
      "id": 1,
      "title": "Prepare presentation slides",
      "type": "creative"
    },
    {
      "id": 2,
      "title": "Review quarterly reports",
      "type": "admin"
    }
  ],
  "calendar_events": [
    {
      "summary": "Client Meeting - Important Pitch",
      "location": "Dubai Media City, Dubai",
      "start": {
        "dateTime": "$MEETING_TIME"
      },
      "travel_time_min": 40
    }
  ],
  "weather_data": {
    "temperature": 28,
    "condition": "Clear"
  }
}
EOF

echo "📤 Sending request to Aura AI..."
echo ""

# Send request to the backend
RESPONSE=$(curl -s -X POST http://127.0.0.1:8000/api/aura/recommend \
  -H "Content-Type: application/json" \
  -d @/tmp/test_traffic_payload.json)

echo "📥 AI Response:"
echo "$RESPONSE" | python3 -m json.tool

echo ""
echo "🔍 Analyzing response..."
echo ""

# Check if traffic alert was generated
if echo "$RESPONSE" | grep -q '"type": "traffic"'; then
  echo "✅ SUCCESS: Traffic alert recommendation found!"
else
  echo "❌ FAIL: No traffic alert recommendation found"
fi

if echo "$RESPONSE" | grep -iq 'traffic\|leave'; then
  echo "✅ SUCCESS: Message contains 'traffic' or 'leave' keywords"
else
  echo "❌ FAIL: Message doesn't contain required keywords"
fi

# Clean up
rm /tmp/test_traffic_payload.json

echo ""
echo "Test complete!"
