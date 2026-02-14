import { useState } from 'react'
import './App.css'
import Dashboard from './components/Dashboard'
import Hero from './components/Hero'

function App() {
  const [showDashboard, setShowDashboard] = useState(false)

  return (
    <div className="min-h-screen bg-gradient-to-br from-gem-darker via-gem-dark to-purple-900 gradient-animate">
      {!showDashboard ? (
        <Hero onStart={() => setShowDashboard(true)} />
      ) : (
        <Dashboard />
      )}
    </div>
  )
}

export default App
