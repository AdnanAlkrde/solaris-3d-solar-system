
import { useState } from 'react'

function ComparisonPanel({ planets = [] }) {
  const [planetAId, setPlanetAId] = useState('')
  const [planetBId, setPlanetBId] = useState('')

  if (planets.length < 2) return null

  const planetA =
    planets.find((planet) => planet.id === planetAId) || planets[0]

  const selectedB = planets.find((planet) => planet.id === planetBId)

  const planetB =
    selectedB && selectedB.id !== planetA.id
      ? selectedB
      : planets.find((planet) => planet.id !== planetA.id)

  const comparisonItems = [
    { label: 'Radius', unit: 'km', key: 'radiusKm' },
    { label: 'Distance from Sun', unit: 'AU', key: 'semiMajorAxisAU' },
    { label: 'Orbital Period', unit: 'days', key: 'orbitalPeriodDays' },
    { label: 'Rotation Period', unit: 'hours', key: 'rotationPeriodHours' },
    { label: 'Axial Tilt', unit: 'deg', key: 'axialTiltDeg' },
    { label: 'Eccentricity', unit: '', key: 'eccentricity' },
  ]

  const getNumber = (value) => {
    if (value === null || value === undefined || value === '') {
      return null
    }

    const number = Number(value)
    return Number.isFinite(number) ? number : null
  }

  const formatValue = (value) => {
    const number = getNumber(value)

    if (number === null) return 'N/A'

    return number.toLocaleString('en-US', {
      maximumFractionDigits: 6,
    })
  }

  const getComparison = (valueA, valueB) => {
    if (valueA === null || valueB === null) {
      return { difference: null, winner: null }
    }

    if (valueA === valueB) {
      return { difference: 0, winner: 'equal' }
    }

    return {
      difference: Math.abs(valueA - valueB),
      winner: valueA > valueB ? 'a' : 'b',
    }
  }

  return (
    <section className="comparison-panel">
      <div className="comparison-backgrounds">
        <div
          className="comparison-planet-bg comparison-planet-bg-a"
          style={{
            backgroundImage: `url('${import.meta.env.BASE_URL}planets/${planetA.id}.jpg')`,
          }}
        />

        <div
          className="comparison-planet-bg comparison-planet-bg-b"
          style={{
            backgroundImage: `url('${import.meta.env.BASE_URL}planets/${planetB.id}.jpg')`,
          }}
        />

        <div className="comparison-background-overlay" />
      </div>

      <div className="comparison-content">
        <header className="comparison-header">
          <span className="comparison-eyebrow">
            SOLARIS / DATA ANALYSIS
          </span>

          <h2>ADVANCED PLANET COMPARISON</h2>

          <p>
            Compare astronomical properties and explore the
            differences between two planets.
          </p>
        </header>

        <div className="comparison-selectors">
          <div className="comparison-select-group">
            <label htmlFor="planet-a-select">PLANET A</label>

            <select
              id="planet-a-select"
              value={planetA.id}
              onChange={(event) => setPlanetAId(event.target.value)}
            >
              {planets.map((planet) => (
                <option key={planet.id} value={planet.id}>
                  {planet.name}
                </option>
              ))}
            </select>
          </div>

          <span className="comparison-vs">VS</span>

          <div className="comparison-select-group">
            <label htmlFor="planet-b-select">PLANET B</label>

            <select
              id="planet-b-select"
              value={planetB.id}
              onChange={(event) => setPlanetBId(event.target.value)}
            >
              {planets.map((planet) => (
                <option
                  key={planet.id}
                  value={planet.id}
                  disabled={planet.id === planetA.id}
                >
                  {planet.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="comparison-legend">
          <span className="legend-item legend-higher">
            <span className="legend-dot" />
            Higher value
          </span>

          <span className="legend-item legend-lower">
            <span className="legend-dot" />
            Lower value
          </span>

          <span className="legend-item legend-equal">
            <span className="legend-dot" />
            Equal values
          </span>
        </div>

        <div className="comparison-table">
          <div className="comparison-row comparison-table-header">
            <span>PROPERTY</span>
            <span>{planetA.name.toUpperCase()}</span>
            <span>{planetB.name.toUpperCase()}</span>
            <span>DIFFERENCE</span>
          </div>

          {comparisonItems.map((item) => {
            const valueA = getNumber(planetA[item.key])
            const valueB = getNumber(planetB[item.key])
            const comparison = getComparison(valueA, valueB)

            return (
              <div className="comparison-row" key={item.key}>
                <span className="comparison-label">
                  {item.label}
                </span>

                <span
                  className={`comparison-value ${
                    comparison.winner === 'a'
                      ? 'comparison-higher'
                      : comparison.winner === 'b'
                        ? 'comparison-lower'
                        : ''
                  }`}
                >
                  {formatValue(valueA)}
                  {item.unit && valueA !== null && (
                    <small> {item.unit}</small>
                  )}
                </span>

                <span
                  className={`comparison-value ${
                    comparison.winner === 'b'
                      ? 'comparison-higher'
                      : comparison.winner === 'a'
                        ? 'comparison-lower'
                        : ''
                  }`}
                >
                  {formatValue(valueB)}
                  {item.unit && valueB !== null && (
                    <small> {item.unit}</small>
                  )}
                </span>

                <span className="comparison-difference">
                  {formatValue(comparison.difference)}
                  {item.unit && comparison.difference !== null && (
                    <small> {item.unit}</small>
                  )}
                </span>
              </div>
            )
          })}
        </div>

        <div className="comparison-footer">
          <span>ASTRONOMICAL DATA</span>
          <span>SOLARIS © 2026</span>
        </div>
      </div>
    </section>
  )
}

export default ComparisonPanel
