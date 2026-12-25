
import { useState } from 'react'

import Header from './components/Header'
import ControlPanel from './components/ControlPanel'
import PlanetSelector from './components/PlanetSelector'
import PlanetInfo from './components/PlanetInfo'
import ComparisonPanel from './components/ComparisonPanel'

import SolarSystemScene from './scene/SolarSystemScene'
import { planetData } from './data/planetData'
import { useSimulation } from './hooks/useSimulation'

import './styles/global.css'
import './styles/ui.css'

function App() {
  const [selectedPlanetId, setSelectedPlanetId] = useState('earth')

  const {
    isPlaying,
    speed,
    elapsedDays,
    play,
    pause,
    reset,
    setSpeed,
  } = useSimulation()

  const selectedPlanet = planetData.find(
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
    <main className="app">
      <Header />

      <section className="solar-system-view">
        <SolarSystemScene
          planets={planetData}
          elapsedDays={elapsedDays}
          selectedPlanetId={selectedPlanetId}
          onSelectPlanet={handleSelectPlanet}
        />

        <ControlPanel
          isPlaying={isPlaying}
          speed={speed}
          onPlay={play}
          onPause={pause}
          onReset={reset}
          onSpeedChange={setSpeed}
        />

        <PlanetSelector
          planets={planetData}
          selectedPlanetId={selectedPlanetId}
          onSelectPlanet={handleSelectPlanet}
        />
      </section>

      <section className="details-section">
        <PlanetInfo
          planet={selectedPlanet}
        />

        <ComparisonPanel
          planets={planetData}
        />
      </section>
    </main>
  )
}

export default App
