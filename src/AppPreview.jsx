
import { useState } from 'react'
import Header from './components/Header'
import ControlPanel from './components/ControlPanel'
import PlanetSelector from './components/PlanetSelector'
import PlanetInfo from './components/PlanetInfo'
import ComparisonPanel from './components/ComparisonPanel'
import './styles/global.css'
import './styles/ui.css'

const planets = [
  {
    id: 'mercury',
    name: 'Mercury',
    radius: 2439,
    distanceFromSun: 57900000,
    orbitalPeriod: 88,
    rotationPeriod: 1407,
    axialTilt: 0.034,
    orbitalInclination: 7,
  },
  {
    id: 'venus',
    name: 'Venus',
    radius: 6051,
    distanceFromSun: 108200000,
    orbitalPeriod: 225,
    rotationPeriod: -5832,
    axialTilt: 177.4,
    orbitalInclination: 3.39,
  },
  {
    id: 'earth',
    name: 'Earth',
    radius: 6371,
    distanceFromSun: 149600000,
    orbitalPeriod: 365.25,
    rotationPeriod: 24,
    axialTilt: 23.44,
    orbitalInclination: 0,
  },
  {
    id: 'mars',
    name: 'Mars',
    radius: 3389,
    distanceFromSun: 227900000,
    orbitalPeriod: 687,
    rotationPeriod: 24.6,
    axialTilt: 25.19,
    orbitalInclination: 1.85,
  },
  {
    id: 'jupiter',
    name: 'Jupiter',
    radius: 69911,
    distanceFromSun: 778500000,
    orbitalPeriod: 4333,
    rotationPeriod: 9.9,
    axialTilt: 3.13,
    orbitalInclination: 1.3,
  },
  {
    id: 'saturn',
    name: 'Saturn',
    radius: 58232,
    distanceFromSun: 1434000000,
    orbitalPeriod: 10759,
    rotationPeriod: 10.7,
    axialTilt: 26.73,
    orbitalInclination: 2.49,
  },
  {
    id: 'uranus',
    name: 'Uranus',
    radius: 25362,
    distanceFromSun: 2871000000,
    orbitalPeriod: 30687,
    rotationPeriod: -17.2,
    axialTilt: 97.77,
    orbitalInclination: 0.77,
  },
  {
    id: 'neptune',
    name: 'Neptune',
    radius: 24622,
    distanceFromSun: 4495000000,
    orbitalPeriod: 60190,
    rotationPeriod: 16.1,
    axialTilt: 28.32,
    orbitalInclination: 1.77,
  },
]

function AppPreview() {
  const [selectedPlanetId, setSelectedPlanetId] = useState('earth')
  const [isPlaying, setIsPlaying] = useState(true)
  const [speed, setSpeed] = useState(1)

  const selectedPlanet = planets.find(
    (planet) => planet.id === selectedPlanetId,
  )

  const handleSelectPlanet = (planetId) => {
    setSelectedPlanetId(planetId)

    requestAnimationFrame(() => {
      document
        .getElementById('planet-info-section')
        ?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        })
    })
  }

  return (
    <div className="app">
      <Header />

      <section className="solar-system-view">
        <div className="space-placeholder">
          <div className="space-glow" />

          <div className="scene-label">
            <span className="scene-label-dot" />
            SOLAR SYSTEM EXPLORER
          </div>

          <div className="scene-message">
            <h2>SOLARIS</h2>
            <p>Explore the wonders of our solar system</p>
          </div>

          <div className="scene-coordinates">
            <span>8 PLANETS</span>
            <span> • </span>
            <span>INFINITE DISCOVERY</span>
          </div>
        </div>

        <ControlPanel
          isPlaying={isPlaying}
          speed={speed}
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          onReset={() => setSpeed(1)}
          onSpeedChange={setSpeed}
        />

        <PlanetSelector
          planets={planets}
          selectedPlanetId={selectedPlanetId}
          onSelectPlanet={handleSelectPlanet}
        />
      </section>

      <section className="details-section">
        <PlanetInfo planet={selectedPlanet} />
        <ComparisonPanel planets={planets} />
      </section>
    </div>
  )
}

export default AppPreview
