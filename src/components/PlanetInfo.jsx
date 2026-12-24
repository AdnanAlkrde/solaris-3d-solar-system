function PlanetInfo({ planet, onClose }) {
  if (!planet) return null

  const infoItems = [
    {
      label: 'Radius',
      value: planet.radiusKm,
      unit: 'km',
    },
    {
      label: 'Distance from Sun',
      value: planet.semiMajorAxisAU,
      unit: 'AU',
    },
    {
      label: 'Orbital Period',
      value: planet.orbitalPeriodDays,
      unit: 'days',
    },
    {
      label: 'Rotation Period',
      value: planet.rotationPeriodHours,
      unit: 'hours',
    },
    {
      label: 'Axial Tilt',
      value: planet.axialTiltDeg,
      unit: 'deg',
    },
    {
      label: 'Eccentricity',
      value: planet.eccentricity,
      unit: '',
    },
  ]

  const formatValue = (value) => {
    if (value === undefined || value === null) return 'N/A'

    return Number(value).toLocaleString('en-US', {
      maximumFractionDigits: 6,
    })
  }

  return (
    <section
      id="planet-info-section"
      className={`planet-info planet-bg-${planet.id}`}
      key={planet.id}
    >
      <div className="planet-info-overlay" />

      <div className="planet-info-content">
        <div className="planet-info-header">
          <div>
            <span className="planet-info-label">
              PLANETARY EXPLORATION
            </span>

            <h2>{planet.name}</h2>

            <p>
              Discover the unique world of {planet.name} and explore
              its astronomical characteristics.
            </p>
          </div>

          {onClose && (
            <button
              className="planet-info-close"
              onClick={onClose}
              aria-label="Close planet information"
            >
              Close
            </button>
          )}
        </div>

        <div className="planet-info-grid">
          {infoItems.map((item) => (
            <div className="planet-info-card" key={item.label}>
              <span className="planet-info-card-label">
                {item.label}
              </span>

              <strong>
                {formatValue(item.value)}
                {item.unit && item.value != null && (
                  <small> {item.unit}</small>
                )}
              </strong>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default PlanetInfo