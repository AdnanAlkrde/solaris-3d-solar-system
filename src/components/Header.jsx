
function Header() {
  return (
    <header className="app-header">
      <div className="header-brand">
        <div className="brand-icon" aria-hidden="true">
          <span>✦</span>
        </div>

        <div className="brand-text">
          <h1>SOLARIS</h1>
          <p>INTERACTIVE SOLAR SYSTEM</p>
        </div>
      </div>

      <div className="header-status">
        <span className="status-dot" />
        <span>SPACE EXPLORATION</span>
      </div>
    </header>
  )
}

export default Header
