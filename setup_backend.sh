#!/bin/bash

# Setup script for the backend with venv
cd backend

echo "Setting up Python virtual environment..."

# Create venv (you may need to install python3-venv first)
# Run: sudo apt install python3-venv
python3 -m venv venv

echo "Activating virtual environment..."
source venv/bin/activate

echo "Installing dependencies..."
pip install -r requirements.txt

echo "✅ Backend setup complete!"
echo ""
echo "To start the backend:"
echo "  cd backend"
echo "  source venv/bin/activate"
echo "  python main.py"
