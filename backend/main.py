from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime, timedelta
from engine import HiddenGemEngine
from services import MapService, CalendarService

app = FastAPI(title="Concierge Engine - Hidden Gem Hunter")

# CORS middleware for React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize services
map_service = MapService()
calendar_service = CalendarService()
engine = HiddenGemEngine(map_service, calendar_service)


class PlanRequest(BaseModel):
    city: str
    arrival_time: str  # ISO format
    departure_time: str  # ISO format
    preferences: Optional[dict] = {}


class UpdateRequest(BaseModel):
    plan_id: str
    disruption: dict  # e.g., {"type": "meeting_overrun", "new_time": "..."}


class Location(BaseModel):
    name: str
    address: str
    category: str
    vibe_score: float
    authenticity_score: float
    time_slot: str
    duration_minutes: int
    reasoning: str


class ItineraryPlan(BaseModel):
    plan_id: str
    city: str
    locations: List[Location]
    total_duration_hours: float
    vibe_summary: str


@app.get("/")
def read_root():
    return {"message": "Hidden Gem Hunter - Concierge Engine API", "status": "running"}


@app.post("/plan", response_model=ItineraryPlan)
def create_plan(request: PlanRequest):
    """Create a new itinerary plan based on user constraints."""
    plan = engine.create_plan(
        city=request.city,
        arrival_time=request.arrival_time,
        departure_time=request.departure_time,
        preferences=request.preferences
    )
    return plan


@app.post("/update", response_model=ItineraryPlan)
def update_plan(request: UpdateRequest):
    """Update an existing plan based on real-time disruptions."""
    updated_plan = engine.update_plan(
        plan_id=request.plan_id,
        disruption=request.disruption
    )
    return updated_plan


@app.get("/plans/{plan_id}", response_model=ItineraryPlan)
def get_plan(plan_id: str):
    """Retrieve an existing plan by ID."""
    plan = engine.get_plan(plan_id)
    return plan


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
