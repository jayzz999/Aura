# AI Copilot Setup Guide

## Overview
The AI Copilot is your all-in-one personal assistant with voice support, powered by Google's Gemini API.

## Features
✅ **Voice Recognition** - Speak naturally to your AI assistant
✅ **Text-to-Speech** - Hear responses spoken back to you
✅ **Smart Suggestions** - Quick actions for common tasks
✅ **Multi-purpose Assistant** - Create presentations, reports, schedule meetings, and more

## Quick Actions Available
1. 📊 **Create Presentation** - Generate presentation outlines and content
2. 📄 **Generate Report** - Create detailed reports on any topic
3. 📅 **Schedule Meeting** - Help organize and plan meetings
4. ✨ **AI Suggestions** - Get intelligent recommendations

## Setup Instructions

### Step 1: Get Your Gemini API Key
1. Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy your API key

### Step 2: Add API Key to Your Project
1. Open the `.env` file in the project root
2. Add your Gemini API key:
   ```env
   VITE_GEMINI_API_KEY=your_actual_api_key_here
   ```
3. Save the file

### Step 3: Start Both Servers
**IMPORTANT:** You need to run TWO servers in separate terminals:

**Terminal 1 - Frontend (Vite):**
```bash
npm run dev -- --port 5174
```

**Terminal 2 - Backend (Express API Proxy):**
```bash
npm run server
```

The backend server runs on `http://localhost:3001` and proxies requests to the Gemini API, avoiding CORS issues.

### Step 4: Using the AI Copilot

#### Via Text:
1. Click on "AI Copilot" in the sidebar
2. Type your question or request
3. Press Enter or click the Send button

#### Via Voice:
1. Click the microphone icon (🎤)
2. Speak your question
3. The AI will automatically respond with voice

#### Quick Actions:
- Click any of the quick action buttons
- Complete the prompt with your specific needs
- Send and get instant AI assistance

## Voice Commands Examples

### For Presentations:
- "Create a presentation on climate change with 5 slides"
- "Help me outline a business proposal presentation"

### For Reports:
- "Generate a quarterly sales report template"
- "Create a project status report"

### For Scheduling:
- "Schedule a team meeting for next Tuesday at 2 PM"
- "Help me plan a weekly review meeting"

### For General Help:
- "What should I focus on today?"
- "Give me productivity tips"
- "Help me prioritize my tasks"

## Browser Compatibility

### Voice Features:
- ✅ Chrome/Edge (Full support)
- ✅ Safari (Full support)
- ⚠️ Firefox (Limited voice support)

### Required Permissions:
- **Microphone**: For voice input
- **Audio**: For text-to-speech output

## Tips for Best Results

1. **Be Specific**: The more detail you provide, the better the AI response
2. **Use Voice Naturally**: Speak as you would to a human assistant
3. **Try Quick Actions**: They provide context for better responses
4. **Review Responses**: The AI can refine answers based on feedback

## Troubleshooting

### Voice Not Working?
- Check browser permissions for microphone access
- Make sure you're using a supported browser
- Try clicking the mic button again

### No AI Response?
- **Make sure the backend server is running** (`npm run server`)
- Verify your Gemini API key is correct in `.env`
- Check your internet connection
- Look for error messages in the browser console
- Ensure both servers are running (frontend on 5174, backend on 3001)

### Text-to-Speech Silent?
- Check your system volume
- Ensure browser audio isn't muted
- Click the volume icon to toggle speech

## Privacy & Security

- All conversations are processed through Google's Gemini API
- Voice data is only used for transcription
- No conversation history is stored permanently
- API keys are kept secure in environment variables

## Need Help?

The AI Copilot is here to assist with:
- 📝 Content creation
- 📊 Data analysis
- 📅 Time management
- 🎯 Goal planning
- 💡 Creative brainstorming
- And much more!

Just ask naturally and the AI will help guide you to the best solution.
