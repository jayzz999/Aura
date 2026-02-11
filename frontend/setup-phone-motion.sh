#!/bin/bash

echo "📱 Android Motion Sensor Setup Script"
echo "======================================"
echo ""

# Check if ngrok is installed
if ! command -v ngrok &> /dev/null; then
    echo "⚠️  ngrok not found. Installing via Homebrew..."
    brew install ngrok
    echo "✅ ngrok installed!"
else
    echo "✅ ngrok already installed"
fi

echo ""
echo "🚀 Starting services..."
echo ""

# Check if backend is running
if ! lsof -i :8000 &> /dev/null; then
    echo "⚠️  Backend not running on port 8000"
    echo "   Please start your backend first:"
    echo "   cd ../aura-backend && python main.py"
    echo ""
else
    echo "✅ Backend running on port 8000"
fi

# Start Vite dev server
echo "🌐 Starting Vite frontend on port 5174..."
npm run dev -- --host --port 5174 &
VITE_PID=$!
sleep 3

echo "✅ Frontend running on http://localhost:5174"
echo ""

# Start ngrok tunnel
echo "🔒 Creating HTTPS tunnel with ngrok..."
ngrok http 5174 --log=stdout > /tmp/ngrok.log 2>&1 &
NGROK_PID=$!
sleep 3

# Get ngrok URL
NGROK_URL=$(curl -s http://localhost:4040/api/tunnels | grep -o '"public_url":"https://[^"]*' | grep -o 'https://[^"]*' | head -1)

echo ""
echo "✅ Setup Complete!"
echo "=================="
echo ""
echo "📱 On your Android phone, visit:"
echo "   $NGROK_URL/phone"
echo ""
echo "🐛 To stop services:"
echo "   kill $VITE_PID $NGROK_PID"
echo ""
echo "📊 ngrok dashboard: http://localhost:4040"
echo ""
