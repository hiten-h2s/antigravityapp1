"""
Hidden Gem Hunter Engine
Core logic for finding authentic, un-Googleable local experiences.
"""
import uuid
from datetime import datetime, timedelta
from typing import Dict, List, Optional


class HiddenGemEngine:
    """The brain of the Hidden Gem Hunter."""
    
    def __init__(self, map_service, calendar_service):
        self.map_service = map_service
        self.calendar_service = calendar_service
        self.plans = {}  # In-memory storage for plans
        
        # Hidden gem database (mock data - in production would be API/DB)
        self.gem_database = {
            "Gurugram": [
                {
                    "name": "Chai Point - Old Sector 14",
                    "category": "cafe",
                    "vibe": "authentic_local",
                    "authenticity_score": 9.2,
                    "time_preference": "morning",
                    "description": "A hole-in-the-wall chai spot where locals gather before work"
                },
                {
                    "name": "Rooftop Vinyl Bar",
                    "category": "nightlife",
                    "vibe": "indie_music",
                    "authenticity_score": 8.7,
                    "time_preference": "night",
                    "description": "Underground indie music venue with local DJs"
                },
                {
                    "name": "Aravalli Viewpoint Trail",
                    "category": "outdoor",
                    "vibe": "secret_nature",
                    "authenticity_score": 9.5,
                    "time_preference": "evening",
                    "description": "Hidden hiking trail with panoramic sunset views"
                },
                {
                    "name": "Khan Chacha Kebab Corner",
                    "category": "food",
                    "vibe": "street_food",
                    "authenticity_score": 9.0,
                    "time_preference": "lunch",
                    "description": "Family-run kebab stall, not on Google Maps"
                },
                {
                    "name": "The Book Nook Cafe",
                    "category": "cafe",
                    "vibe": "cozy_intellectual",
                    "authenticity_score": 8.5,
                    "time_preference": "afternoon",
                    "description": "Quiet library cafe with rare book collection"
                }
            ],
            "Bengaluru": [
                {
                    "name": "CTR Malleswaram",
                    "category": "food",
                    "vibe": "authentic_local",
                    "authenticity_score": 9.8,
                    "time_preference": "morning",
                    "description": "Legendary breakfast spot known only to locals"
                },
                {
                    "name": "Sankey Tank Secret Garden",
                    "category": "outdoor",
                    "vibe": "secret_nature",
                    "authenticity_score": 8.9,
                    "time_preference": "evening",
                    "description": "Hidden garden entrance near the lake"
                }
            ]
        }
    
    def create_plan(self, city: str, arrival_time: str, departure_time: str, preferences: dict) -> dict:
        """Create a new 24-hour itinerary focused on hidden gems."""
        plan_id = str(uuid.uuid4())
        
        arrival_dt = datetime.fromisoformat(arrival_time.replace('Z', '+00:00'))
        departure_dt = datetime.fromisoformat(departure_time.replace('Z', '+00:00'))
        
        # Get hidden gems for the city
        gems = self.gem_database.get(city, [])
        
        # Select gems based on time slots and vibe
        selected_locations = self._select_gems(gems, arrival_dt, departure_dt, preferences)
        
        # Calculate total duration
        total_hours = (departure_dt - arrival_dt).total_seconds() / 3600
        
        plan = {
            "plan_id": plan_id,
            "city": city,
            "locations": selected_locations,
            "total_duration_hours": round(total_hours, 1),
            "vibe_summary": f"Curated {len(selected_locations)} hidden gems in {city}, prioritizing authenticity over popularity"
        }
        
        # Store the plan
        self.plans[plan_id] = plan
        
        return plan
    
    def _select_gems(self, gems: List[dict], start_time: datetime, end_time: datetime, preferences: dict) -> List[dict]:
        """Select and schedule gems based on time and preferences."""
        selected = []
        current_time = start_time
        
        # Time slot mapping
        time_slots = {
            "morning": (6, 11),
            "lunch": (11, 14),
            "afternoon": (14, 17),
            "evening": (17, 20),
            "night": (20, 24)
        }
        
        # Sort gems by authenticity score
        sorted_gems = sorted(gems, key=lambda x: x["authenticity_score"], reverse=True)
        
        for gem in sorted_gems:
            if current_time >= end_time:
                break
            
            # Check if gem fits the current time slot
            hour = current_time.hour
            pref_slot = gem["time_preference"]
            slot_range = time_slots.get(pref_slot, (0, 24))
            
            if slot_range[0] <= hour < slot_range[1]:
                duration = 90 if gem["category"] == "food" else 120  # minutes
                
                location = {
                    "name": gem["name"],
                    "address": f"Local spot in {gem['category']} area",
                    "category": gem["category"],
                    "vibe_score": 9.0,
                    "authenticity_score": gem["authenticity_score"],
                    "time_slot": current_time.strftime("%H:%M"),
                    "duration_minutes": duration,
                    "reasoning": gem["description"]
                }
                
                selected.append(location)
                current_time += timedelta(minutes=duration)
        
        return selected
    
    def update_plan(self, plan_id: str, disruption: dict) -> dict:
        """Re-optimize a plan based on a disruption."""
        if plan_id not in self.plans:
            raise ValueError(f"Plan {plan_id} not found")
        
        plan = self.plans[plan_id]
        
        # Handle different disruption types
        if disruption["type"] == "meeting_overrun":
            # Shift all subsequent locations
            delay_minutes = disruption.get("delay_minutes", 60)
            
            for location in plan["locations"]:
                time_parts = location["time_slot"].split(":")
                current_time = datetime.now().replace(
                    hour=int(time_parts[0]),
                    minute=int(time_parts[1])
                )
                new_time = current_time + timedelta(minutes=delay_minutes)
                location["time_slot"] = new_time.strftime("%H:%M")
            
            plan["vibe_summary"] += f" (Updated: adjusted for {delay_minutes}min delay)"
        
        return plan
    
    def get_plan(self, plan_id: str) -> dict:
        """Retrieve a plan by ID."""
        if plan_id not in self.plans:
            raise ValueError(f"Plan {plan_id} not found")
        return self.plans[plan_id]
