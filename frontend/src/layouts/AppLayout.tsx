import { NavLink, Outlet } from 'react-router-dom'

function getNavigationClass({ isActive }: { isActive: boolean }): string {
  return isActive ? 'navigation-link navigation-link-active' : 'navigation-link'
}

export function AppLayout() {
  return (
    <div className="app-shell">
      <header className="site-header">
        <div className="container header-content">
          <NavLink className="brand" to="/" aria-label="InvoiceGuard home">
            <span className="brand-mark" aria-hidden="true">
              IG
            </span>
            <span>InvoiceGuard</span>
          </NavLink>

          <nav className="navigation" aria-label="Primary navigation">
            <NavLink className={getNavigationClass} to="/" end>
              Overview
            </NavLink>
            <NavLink className={getNavigationClass} to="/system-status">
              System status
            </NavLink>
          </nav>
        </div>
      </header>

      <main className="main-content">
        <Outlet />
      </main>

      <footer className="site-footer">
        <div className="container footer-content">
          <span>InvoiceGuard</span>
          <span>Synthetic data and simulated payments only</span>
        </div>
      </footer>
    </div>
  )
}
