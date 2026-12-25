import { useState } from 'react'

function ComparisonPanel({ planets }) {
  const [planetAId, setPlanetAId] = useState(planets?.[0]?.id || '')
  const [planetBId, setPlanetBId] = useState(
    planets?.[2]?.id || planets?.[1]?.id || '',
  )

  if (!planets || planets.length < 2) return null

  const planetA = planets.find((planet) => planet.id === planetAId) || planets[0]
  const planetB = planets.find((planet) => planet.id === planetBId) || planets[1]

  const comparisonItems = [
    {
      label: 'Radius',
      unit: 'km',
      key: 'radiusKm',
    },
    {
      label: 'Distance from Sun',
      unit: 'AU',
      key: 'semiMajorAxisAU',
    },
    {
      label: 'Orbital Period',
      unit: 'days',
      key: 'orbitalPeriodDays',
    },
    {
      label: 'Rotation Period',
      unit: 'hours',
      key: 'rotationPeriodHours',
    },
    {
      label: 'Axial Tilt',
      unit: 'deg',
      key: 'axialTiltDeg',
    },
    {
      label: 'Eccentricity',
      unit: '',
      key: 'eccentricity',
    },
  ]

  const formatValue = (value) => {
    if (value === undefined || value === null) return 'N/A'

    return Number(value).toLocaleString('en-US', {
      maximumFractionDigits: 6,
    })
  }

  return (
    <section className="comparison-panel">
      <div className="comparison-backgrounds">
        <div
          className="comparison-planet-bg comparison-planet-bg-a"
          style={{
            backgroundImage: `url('/planets/${planetA.id}.jpg')`,
          }}
        />

        <div
          className="comparison-planet-bg comparison-planet-bg-b"
          style={{
            backgroundImage: `url('/planets/${planetB.id}.jpg')`,
          }}
        />

        <div className="comparison-background-overlay" />
      </div>

      <div className="comparison-content">
        <div className="comparison-header">
          <span className="comparison-eyebrow">
            SOLARIS / DATA ANALYSIS
          </span>

          <h2>PLANET COMPARISON</h2>

          <p>Explore the differences between two planets</p>
        </div>

        <div className="comparison-selectors">
          <div className="comparison-select-group">
            <label>PLANET A</label>

            <select
              value={planetA.id}
              onChange={(e) => setPlanetAId(e.target.value)}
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
            <label>PLANET B</label>

            <select
              value={planetB.id}
              onChange={(e) => setPlanetBId(e.target.value)}
            >
              {planets.map((planet) => (
                <option key={planet.id} value={planet.id}>
                  {planet.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="comparison-table">
          <div className="comparison-row comparison-table-header">
            <span>PROPERTY</span>
            <span>{planetA.name.toUpperCase()}</span>
            <span>{planetB.name.toUpperCase()}</span>
          </div>

          {comparisonItems.map((item) => (
            <div className="comparison-row" key={item.key}>
              <span className="comparison-label">{item.label}</span>

              <span className="comparison-value">
                {formatValue(planetA[item.key])}
                {item.unit && <small> {item.unit}</small>}
              </span>

              <span className="comparison-value">
                {formatValue(planetB[item.key])}
                {item.unit && <small> {item.unit}</small>}
              </span>
            </div>
          ))}
        </div>

        <div className="comparison-footer">
          <span>ASTRONOMICAL DATA</span>
          <span>SOLARIS © 2026</span>
        </div>
      </div>
    </section>
  )
}
export default
ComparisonPanel







