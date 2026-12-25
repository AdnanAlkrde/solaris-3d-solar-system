
function PlanetInfo({ planet, onClose }) {
  if (!planet) return null

  const formatValue = (value) => {
    if (value === undefined || value === null || value === "") {
      return "N/A"
    }

    return Number(value).toLocaleString("en-US", {
      maximumFractionDigits: 6,
    })
  }

  const infoItems = [
    {
      label: "Radius",
      value: planet.radiusKm,
      unit: "km",
    },
    {
      label: "Distance from Sun",
      value: planet.semiMajorAxisAU,
      unit: "AU",
    },
    {
      label: "Orbital Period",
      value: planet.orbitalPeriodDays,
      unit: "days",
    },
    {
      label: "Rotation Period",
      value: planet.rotationPeriodHours,
      unit: "hours",
    },
    {
      label: "Axial Tilt",
      value: planet.axialTiltDeg,
      unit: "°",
    },
    {
      label: "Eccentricity",
      value: planet.eccentricity,
      unit: "",
    },
  ]

  return (
    <section className="planet-info">
      <button className="planet-info-close" onClick={onClose}>
        ×
      </button>

      <div className="planet-info-content">
        <div className="planet-info-visual">
          <div className="planet-glow">
            <img
              src={planet.image}
              alt={planet.name}
              className="planet-info-image"
            />
          </div>
        </div>

        <div className="planet-info-details">
          <span className="planet-info-eyebrow">
            SOLARIS · PLANETARY EXPLORATION
          </span>

          <h2>{planet.name}</h2>

          <p className="planet-info-description">
            {planet.description ||
              `Discover the unique world of ${planet.name} and explore its astronomical characteristics.`}
          </p>

          <div className="planet-info-stats">
            {infoItems.map((item) => (
              <div className="planet-info-row" key={item.label}>
                <span>{item.label}</span>

                <strong>
                  {formatValue(item.value)}
                  {item.unit && ` ${item.unit}`}
                </strong>
              </div>
            ))}
          </div>

          <p className="planet-info-footer">
            Explore the fascinating characteristics of our solar system.
          </p>
        </div>
      </div>
    </section>
  )
}

export default PlanetInfo
