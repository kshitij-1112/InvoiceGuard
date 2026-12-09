import { useQuery } from '@tanstack/react-query'

import { getApiHealth } from '../services/health'

export function SystemStatusPage() {
  const healthQuery = useQuery({
    queryKey: ['api-health'],
    queryFn: getApiHealth,
    retry: 1,
    refetchInterval: 30_000,
  })

  return (
    <section className="page-section">
      <div className="container narrow-container">
        <div className="page-heading">
          <p className="eyebrow">Development environment</p>
          <h1>System status</h1>
          <p>
            This page calls the versioned FastAPI health endpoint and refreshes
            automatically every 30 seconds.
          </p>
        </div>

        <div className="status-panel" aria-live="polite">
          {healthQuery.isPending && (
            <div className="status-state">
              <span className="status-indicator status-indicator-loading" />
              <div>
                <h2>Checking API connection</h2>
                <p>Waiting for the InvoiceGuard backend to respond.</p>
              </div>
            </div>
          )}

          {healthQuery.isError && (
            <div className="status-state">
              <span className="status-indicator status-indicator-error" />
              <div>
                <h2>Backend unavailable</h2>
                <p>
                  Start FastAPI on http://127.0.0.1:8000 and try the connection
                  again.
                </p>
                <button
                  className="button button-primary"
                  type="button"
                  onClick={() => healthQuery.refetch()}
                >
                  Try again
                </button>
              </div>
            </div>
          )}

          {healthQuery.isSuccess && (
            <div className="status-state">
              <span className="status-indicator status-indicator-success" />
              <div className="status-content">
                <div>
                  <h2>Backend connected</h2>
                  <p>The frontend received a valid FastAPI health response.</p>
                </div>

                <dl className="status-details">
                  <div>
                    <dt>Status</dt>
                    <dd>{healthQuery.data.status}</dd>
                  </div>
                  <div>
                    <dt>Service</dt>
                    <dd>{healthQuery.data.service}</dd>
                  </div>
                  <div>
                    <dt>Environment</dt>
                    <dd>{healthQuery.data.environment}</dd>
                  </div>
                </dl>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
