import { useState, useEffect } from 'react'

const API_BASE = 'http://localhost:8000'

export default function Dashboard() {
    const [plan, setPlan] = useState(null)
    const [loading, setLoading] = useState(false)
    const [formData, setFormData] = useState({
        city: 'Gurugram',
        arrivalTime: '',
        departureTime: ''
    })

    // Set default times (current time + 24 hours)
    useEffect(() => {
        const now = new Date()
        const tomorrow = new Date(now.getTime() + 24 * 60 * 60 * 1000)

        setFormData({
            city: 'Gurugram',
            arrivalTime: now.toISOString().slice(0, 16),
            departureTime: tomorrow.toISOString().slice(0, 16)
        })
    }, [])

    const handleCreatePlan = async () => {
        setLoading(true)
        try {
            const response = await fetch(`${API_BASE}/plan`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    city: formData.city,
                    arrival_time: new Date(formData.arrivalTime).toISOString(),
                    departure_time: new Date(formData.departureTime).toISOString(),
                    preferences: {}
                })
            })
            const data = await response.json()
            setPlan(data)
        } catch (error) {
            console.error('Error creating plan:', error)
            alert('Failed to create plan. Make sure the backend is running on port 8000.')
        }
        setLoading(false)
    }

    const handleDisruption = async () => {
        if (!plan) return

        setLoading(true)
        try {
            const response = await fetch(`${API_BASE}/update`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    plan_id: plan.plan_id,
                    disruption: {
                        type: 'meeting_overrun',
                        delay_minutes: 60
                    }
                })
            })
            const data = await response.json()
            setPlan(data)
        } catch (error) {
            console.error('Error updating plan:', error)
        }
        setLoading(false)
    }

    return (
        <div className="min-h-screen py-12 px-4">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-bold mb-3 bg-gradient-to-r from-white to-purple-200 bg-clip-text text-transparent">
                        Concierge Command Center
                    </h1>
                    <p className="text-gray-400">Plan your perfect 24-hour journey</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Left Panel - Controls */}
                    <div className="lg:col-span-1">
                        <div className="glass rounded-2xl p-6 sticky top-6">
                            <h2 className="text-xl font-semibold mb-6 text-white">Trip Details</h2>

                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-300 mb-2">City</label>
                                    <select
                                        value={formData.city}
                                        onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                                        className="w-full px-4 py-3 bg-gem-darker border border-purple-500/30 rounded-lg text-white focus:outline-none focus:border-gem-purple transition-colors"
                                    >
                                        <option value="Gurugram">Gurugram</option>
                                        <option value="Bengaluru">Bengaluru</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-300 mb-2">Arrival Time</label>
                                    <input
                                        type="datetime-local"
                                        value={formData.arrivalTime}
                                        onChange={(e) => setFormData({ ...formData, arrivalTime: e.target.value })}
                                        className="w-full px-4 py-3 bg-gem-darker border border-purple-500/30 rounded-lg text-white focus:outline-none focus:border-gem-purple transition-colors"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-300 mb-2">Departure Time</label>
                                    <input
                                        type="datetime-local"
                                        value={formData.departureTime}
                                        onChange={(e) => setFormData({ ...formData, departureTime: e.target.value })}
                                        className="w-full px-4 py-3 bg-gem-darker border border-purple-500/30 rounded-lg text-white focus:outline-none focus:border-gem-purple transition-colors"
                                    />
                                </div>

                                <button
                                    onClick={handleCreatePlan}
                                    disabled={loading}
                                    className="w-full px-6 py-3 bg-gradient-to-r from-gem-purple to-gem-pink rounded-lg font-semibold text-white hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300 disabled:opacity-50"
                                >
                                    {loading ? 'Creating...' : 'Generate Itinerary'}
                                </button>

                                {plan && (
                                    <button
                                        onClick={handleDisruption}
                                        disabled={loading}
                                        className="w-full px-6 py-3 bg-yellow-600 hover:bg-yellow-700 rounded-lg font-semibold text-white transition-all duration-300 disabled:opacity-50"
                                    >
                                        Simulate Delay (60min)
                                    </button>
                                )}
                            </div>

                            {plan && (
                                <div className="mt-6 p-4 bg-purple-900/30 border border-purple-500/30 rounded-lg">
                                    <div className="text-sm text-gray-300 mb-1">Plan ID</div>
                                    <div className="text-xs text-purple-300 font-mono">{plan.plan_id}</div>
                                    <div className="text-sm text-gray-300 mt-3 mb-1">Duration</div>
                                    <div className="text-lg text-white font-semibold">{plan.total_duration_hours}h</div>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Right Panel - Itinerary */}
                    <div className="lg:col-span-2">
                        {!plan ? (
                            <div className="glass rounded-2xl p-12 text-center">
                                <svg className="w-16 h-16 mx-auto mb-4 text-purple-400 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                                </svg>
                                <p className="text-gray-400 text-lg">Generate your first itinerary to get started</p>
                            </div>
                        ) : (
                            <div className="space-y-4">
                                {/* Vibe Summary */}
                                <div className="glass rounded-2xl p-6">
                                    <h3 className="text-lg font-semibold text-white mb-2">Journey Summary</h3>
                                    <p className="text-gray-300">{plan.vibe_summary}</p>
                                </div>

                                {/* Timeline */}
                                <div className="glass rounded-2xl p-6">
                                    <h3 className="text-lg font-semibold text-white mb-6">Your Itinerary</h3>

                                    <div className="space-y-6">
                                        {plan.locations.map((location, index) => (
                                            <LocationCard key={index} location={location} index={index} />
                                        ))}
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}

function LocationCard({ location, index }) {
    const categoryIcons = {
        cafe: '☕',
        food: '🍜',
        nightlife: '🎵',
        outdoor: '🏞️',
        default: '📍'
    }

    const icon = categoryIcons[location.category] || categoryIcons.default

    return (
        <div className="relative pl-8 pb-6 border-l-2 border-purple-500/30 last:border-0 last:pb-0">
            {/* Timeline dot */}
            <div className="absolute left-0 top-0 w-8 h-8 -ml-4 bg-gradient-to-br from-gem-purple to-gem-pink rounded-full flex items-center justify-center text-white font-semibold text-sm shadow-lg shadow-purple-500/50">
                {index + 1}
            </div>

            <div className="bg-gem-darker/50 border border-purple-500/20 rounded-lg p-5 hover:border-gem-purple transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/20">
                <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                            <span className="text-2xl">{icon}</span>
                            <h4 className="text-lg font-semibold text-white">{location.name}</h4>
                        </div>
                        <p className="text-sm text-gray-400">{location.address}</p>
                    </div>
                    <div className="text-right">
                        <div className="text-purple-300 font-semibold">{location.time_slot}</div>
                        <div className="text-xs text-gray-400">{location.duration_minutes} min</div>
                    </div>
                </div>

                <p className="text-sm text-gray-300 mb-3">{location.reasoning}</p>

                <div className="flex gap-3">
                    <span className="px-3 py-1 bg-purple-900/40 border border-purple-500/30 rounded-full text-xs text-purple-200">
                        Authenticity: {location.authenticity_score.toFixed(1)}
                    </span>
                    <span className="px-3 py-1 bg-pink-900/40 border border-pink-500/30 rounded-full text-xs text-pink-200 capitalize">
                        {location.category}
                    </span>
                </div>
            </div>
        </div>
    )
}
