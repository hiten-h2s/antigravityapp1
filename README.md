# Hidden Gem Hunter - Concierge Engine

A dynamic, AI-powered travel orchestration engine that finds authentic, "un-Googleable" local experiences and adapts in real-time to changes in your schedule.

## 🌟 Features

- **Authenticity First**: Discovers hidden gems with high authenticity scores
- **Real-Time Adaptation**: Automatically adjusts plans when meetings run late or flights delay
- **Smart Logistics**: Integrates with Google Maps and Google Calendar (mocked for demo)
- **Premium UI**: Beautiful dark theme with glassmorphism and gradient animations
- **Vertical Focus**: Hidden Gem Hunter personality - skips tourist traps

## 🚀 Tech Stack

**Frontend:**
- React 18 with Vite
- TailwindCSS for styling
- Modern glassmorphism and gradient effects

**Backend:**
- Python FastAPI
- Pydantic for data validation
- Mock services for Maps & Calendar

## 📦 Installation & Setup

### Prerequisites
- Node.js 20+ 
- Python 3.8+

### Backend Setup

Since the system uses an externally-managed Python environment, we'll use a virtual environment:

```bash
cd backend

# First, ensure python3-venv is installed
# You may need to run: sudo apt install python3-venv

# Create virtual environment
python3 -m venv venv

# Activate it
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt
```

Or use the setup script:

```bash
# From project root
chmod +x setup_backend.sh
./setup_backend.sh
```


### Frontend Setup

```bash
cd frontend

# Dependencies are already installed from Vite setup
# If needed, run:
npm install
```

## 🏃 Running the Application

### 1. Start the Backend

```bash
cd backend
source venv/bin/activate
python main.py
```


The API will be available at `http://localhost:8000`

### 2. Start the Frontend

Open a new terminal:

```bash
cd frontend
npm run dev
```

The UI will be available at `http://localhost:5173`

## 🎯 Usage

1. Open `http://localhost:5173` in your browser
2. Click "Start Your Journey"
3. Select your city (Gurugram or Bengaluru)
4. Set arrival and departure times
5. Click "Generate Itinerary" to see your personalized hidden gems plan
6. Click "Simulate Delay (60min)" to test real-time re-planning

## 📡 API Endpoints

- `GET /` - Health check
- `POST /plan` - Create a new itinerary
- `POST /update` - Update plan based on disruptions
- `GET /plans/{plan_id}` - Retrieve existing plan

## 🎨 Design Highlights

- **Dark Theme**: Sophisticated dark mode with purple/pink gradients
- **Glassmorphism**: Frosted glass effect on cards
- **Micro-animations**: Smooth transitions and hover effects
- **Timeline View**: Visual itinerary with authenticity scores
- **Responsive**: Works on desktop and mobile

## 🧠 Hidden Gem Logic

The engine prioritizes:
- **Authenticity Score** (9.0+): Places not on typical "Top 10" lists
- **Time-of-Day Matching**: Morning cafes, evening viewpoints, night music venues
- **Local Vibes**: Hole-in-the-wall spots, secret trails, family-run establishments
- **Dynamic Routing**: Adjusts subsequent locations when schedule changes

## 📁 Project Structure

```
concierge_engine/
├── backend/
│   ├── main.py           # FastAPI app and routes
│   ├── engine.py         # Hidden Gem Hunter core logic
│   ├── services.py       # Mock Maps & Calendar services
│   └── requirements.txt  # Python dependencies
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── Hero.jsx       # Landing page
    │   │   └── Dashboard.jsx  # Main itinerary interface
    │   ├── App.jsx            # Router
    │   └── index.css          # Tailwind + custom styles
    ├── tailwind.config.js     # Tailwind configuration
    └── package.json           # Node dependencies
```

## 🔮 Future Enhancements

- Real Google Maps/Calendar API integration
- User authentication
- Save/share itineraries
- More cities and hidden gems
- Weather integration
- Cost estimation

## 🎓 Built For

**The 24-Hour City Orchestration Engine Challenge**
- Vertical: Hidden Gem Hunter (Vibe-Seeker)
- Goal: Uncover the "Un-Googleable" with dynamic real-time adaptation

---

Made with ✨ by Antigravity AI
