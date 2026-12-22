
function PlanetSelector({
  planets = [],
  selectedPlanetId,
  onSelectPlanet,
}) {
  return (
    <section className="planet-selector">
      <div className="selector-heading">
        <div>
          <h3>Celestial Bodies</h3>
          <p>Explore the planets :</p>
        </div>

        <span className="planet-count">
      {planets.length}
        </span>
      </div>

      <div className="planet-list">
        {planets.map((planet, index) => (
          <button
            key={planet.id}
            className={`planet-item ${
              selectedPlanetId === planet.id ? 'selected' : ''
            }`}
            onClick={() => onSelectPlanet(planet.id)}
          >
           
<span className={`planet-thumb planet-${planet.id}`}></span>

<span className="planet-name">{planet.name}</span>

<span className="planet-arrow">↗</span>

          </button>
        ))}
      </div>

      <div className="selector-footer">
        <span className="footer-dot"></span>
        {planets.length} PLANETS AVAILABLE
      </div>
    </section>
  )
}

export default PlanetSelector
