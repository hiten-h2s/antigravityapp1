"""
Mock services for Google Maps and Google Calendar
In production, these would connect to real APIs
"""


class MapService:
    """Mock Google Maps service for location and routing."""
    
    def get_location(self, query: str) -> dict:
        """Get location details (mocked)."""
        return {
            "name": query,
            "lat": 28.4595,
            "lng": 77.0266,
            "address": f"Mocked address for {query}"
        }
    
    def get_route(self, origin: str, destination: str) -> dict:
        """Get route between two points (mocked)."""
        return {
            "distance_km": 5.2,
            "duration_minutes": 15,
            "route": "Mocked route via local roads"
        }
    
    def search_nearby(self, lat: float, lng: float, category: str, radius_km: int = 2) -> list:
        """Search for nearby places (mocked)."""
        return [
            {"name": f"Hidden {category} spot 1", "distance_km": 0.8},
            {"name": f"Local {category} gem", "distance_km": 1.2}
        ]


class CalendarService:
    """Mock Google Calendar service for event management."""
    
    def __init__(self):
        self.events = []
    
    def create_event(self, title: str, start_time: str, end_time: str, location: str) -> dict:
        """Create a calendar event (mocked)."""
        event = {
            "id": f"evt_{len(self.events)}",
            "title": title,
            "start": start_time,
            "end": end_time,
            "location": location,
            "status": "confirmed"
        }
        self.events.append(event)
        return event
    
    def get_events(self, start_date: str, end_date: str) -> list:
        """Get events in a date range (mocked)."""
        return self.events
    
    def update_event(self, event_id: str, updates: dict) -> dict:
        """Update an existing event (mocked)."""
        for event in self.events:
            if event["id"] == event_id:
                event.update(updates)
                return event
        return None
