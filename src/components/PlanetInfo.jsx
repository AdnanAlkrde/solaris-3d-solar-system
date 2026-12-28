
function PlanetInfo({ planet, onClose }) {
  if (!planet) return null

  const formatValue = (value) => {
    if (value === undefined || value === null || value === '') {
      return 'N/A'
    }

    const number = Number(value)

    if (!Number.isFinite(number)) {
      return 'N/A'
    }

    return number.toLocaleString('en-US', {
      maximumFractionDigits: 6,
    })
  }

  const infoItems = [
    {
      label: 'Radius',
      value: planet.radiusKm,
      unit: 'km',
      icon: '◉',
    },
    {
      label: 'Distance from Sun',
      value: planet.semiMajorAxisAU,
      unit: 'AU',
      icon: '↗',
    },
    {
      label: 'Orbital Period',
      value: planet.orbitalPeriodDays,
      unit: 'days',
      icon: '◷',
    },
    {
      label: 'Rotation Period',
      value: planet.rotationPeriodHours,
      unit: 'hours',
      icon: '⟳',
    },
    {
      label: 'Axial Tilt',
      value: planet.axialTiltDeg,
      unit: '°',
      icon: '∠',
    },
    {
      label: 'Eccentricity',
      value: planet.eccentricity,
      unit: '',
      icon: 'e',
    },
  ]

  return (
    <section
      className="planet-info"
      id="planet-info-section"
    >
      <div className="planet-info-space-glow" />

      <div className="planet-info-layout">
        <div className="planet-info-visual">
          <div className="planet-info-planet-glow" />

          <div className="planet-info-orbit" />
          <div className="planet-info-orbit orbit-two" />

          <img
            src={`${import.meta.env.BASE_URL}planets/${planet.id}.jpg`}
            alt={`${planet.name} planet`}
            className="planet-info-image"
          />

          <span className="planet-info-visual-caption">
            SOLAR SYSTEM / PLANETARY BODY
          </span>
        </div>

        <div className="planet-info-details">
          <div className="planet-info-header">
            <div>
              <div className="planet-info-label">
                <span className="planet-info-label-dot" />
                SOLARIS · PLANETARY EXPLORATION
              </div>

              <h2>{planet.name}</h2>

              <p className="planet-info-description">
                {planet.description ||
                  `Discover the unique world of ${planet.name} and explore its astronomical characteristics.`}
              </p>
            </div>

            {onClose && (
              <button
                type="button"
                className="planet-info-close"
                onClick={onClose}
                aria-label="Close planet information"
              >
                ×
              </button>
            )}
          </div>

          <div className="planet-info-table">
            {infoItems.map((item) => (
              <div className="planet-info-row" key={item.label}>
                <span
                  className="planet-info-row-icon"
                  aria-hidden="true"
                >
                  {item.icon}
                </span>

                <span className="planet-info-row-label">
                  {item.label}
                </span>

                <strong className="planet-info-row-value">
                  {formatValue(item.value)}
                  {item.unit && <small>{item.unit}</small>}
                </strong>
              </div>
            ))}
          </div>

          <div className="planet-info-footer">
            <span className="planet-info-footer-line" />

            <p>
              Explore the fascinating characteristics of our solar system.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default PlanetInfo
