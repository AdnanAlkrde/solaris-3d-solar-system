
import { useState } from 'react'
import Header from './components/Header'
import ControlPanel from './components/ControlPanel'
import PlanetSelector from './components/PlanetSelector'
import './styles/global.css'
import './styles/ui.css'

const planets = [
  { id: 'mercury', name: 'Mercury' },
  { id: 'venus', name: 'Venus' },
  { id: 'earth', name: 'Earth' },
  { id: 'mars', name: 'Mars' },
  { id: 'jupiter', name: 'Jupiter' },
  { id: 'saturn', name: 'Saturn' },
  { id: 'uranus', name: 'Uranus' },
  { id: 'neptune', name: 'Neptune' },
]

function App() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [speed, setSpeed] = useState(1)
  const [selectedPlanetId, setSelectedPlanetId] = useState(null)

  const handleReset = () => {
    setIsPlaying(false)
    setSpeed(1)
    setSelectedPlanetId(null)
  }

  return (
    <main className="app">
      <Header />

      <section className="solar-system-view">
        <div className="space-placeholder">
          <div className="space-glow"></div>


          <ControlPanel
            isPlaying={isPlaying}
            speed={speed}
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            onReset={handleReset}
            onSpeedChange={setSpeed}
          />

          <PlanetSelector
            planets={planets}
            selectedPlanetId={selectedPlanetId}
            onSelectPlanet={setSelectedPlanetId}
          />
        </div>
      </section>
    </main>
  )
}

export default App
