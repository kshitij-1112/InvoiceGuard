import { Link } from 'react-router-dom'

export function NotFoundPage() {
  return (
    <section className="page-section">
      <div className="container narrow-container">
        <div className="empty-state">
          <p className="error-code">404</p>
          <h1>Page not found</h1>
          <p>The page you requested does not exist.</p>
          <Link className="button button-primary" to="/">
            Return to overview
          </Link>
        </div>
      </div>
    </section>
  )
}
