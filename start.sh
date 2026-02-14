#!/bin/bash

echo "🚀 Starting Concierge Engine..."
echo ""

# Start backend in background
echo "📡 Starting Backend API on port 8000..."
cd backend
python3 main.py &
BACKEND_PID=$!

# Wait for backend to start
sleep 2

# Start frontend
echo "🎨 Starting Frontend on port 5173..."
cd ../frontend
npm run dev

# Cleanup on exit
trap "kill $BACKEND_PID" EXIT
