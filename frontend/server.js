import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Gemini API proxy endpoint
app.post('/api/gemini', async (req, res) => {
  try {
    const { prompt } = req.body;
    const geminiApiKey = process.env.VITE_GEMINI_API_KEY;

    if (!geminiApiKey) {
      return res.status(500).json({ error: 'Gemini API key not configured' });
    }

    const systemPrompt = `You are Aura, a highly intelligent AI personal assistant. You are friendly, professional, and helpful. You excel at:
- Creating detailed presentations with slide-by-slide breakdowns
- Generating comprehensive reports with proper structure
- Scheduling meetings and organizing calendars
- Providing productivity tips and insights
- Answering questions clearly and concisely

Always respond in a conversational, helpful tone. Provide specific, actionable advice.`;

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-latest:generateContent?key=${geminiApiKey}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text: `${systemPrompt}\n\nUser: ${prompt}`,
                },
              ],
            },
          ],
          generationConfig: {
            temperature: 0.7,
            topK: 40,
            topP: 0.95,
            maxOutputTokens: 1024,
          },
        }),
      }
    );

    if (!response.ok) {
      const errorText = await response.text();
      console.error('Gemini API Error:', response.status, errorText);
      return res.status(response.status).json({
        error: `API Error: ${response.status} ${response.statusText}`,
        details: errorText
      });
    }

    const data = await response.json();
    const aiResponse = data.candidates?.[0]?.content?.parts?.[0]?.text ||
                      "I apologize, but I couldn't generate a response. Please try rephrasing your question.";

    res.json({ response: aiResponse });
  } catch (error) {
    console.error('Server error:', error);
    res.status(500).json({ error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Gemini API proxy server running on http://localhost:${PORT}`);
});
