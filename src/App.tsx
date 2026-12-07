import { useCallback, useEffect, useState } from 'react'
import './App.css'

type CheckStatus = 'checking' | 'connected' | 'unavailable' | 'unknown'

const apiBaseUrl = (import.meta.env.VITE_API_BASE_URL ?? '').replace(/\/+$/, '')
const apiDocsUrl = apiBaseUrl ? `${apiBaseUrl}/api/docs` : '/api/docs'

async function endpointIsAvailable(path: string): Promise<boolean> {
  try {
    const response = await fetch(`${apiBaseUrl}/api/v1/${path}`, {
      cache: 'no-store',
    })

    return response.ok
  } catch {
    return false
  }
}

function StatusRow({
  label,
  endpoint,
  status,
  detail,
}: {
  label: string
  endpoint: string
  status: CheckStatus
  detail: string
}) {
  const statusLabel = {
    checking: 'Checking',
    connected: 'Connected',
    unavailable: 'Unavailable',
    unknown: 'Unknown',
  }[status]

  return (
    <div className="status-row">
      <div className="status-copy">
        <div className="status-title">
          <span className={`status-dot ${status}`} aria-hidden="true" />
          <h2>{label}</h2>
        </div>
        <code>{endpoint}</code>
        <p>{detail}</p>
      </div>
      <span className={`status-badge ${status}`} role="status">
        {statusLabel}
      </span>
    </div>
  )
}

function App() {
  const [apiStatus, setApiStatus] = useState<CheckStatus>('checking')
  const [databaseStatus, setDatabaseStatus] = useState<CheckStatus>('checking')
  const [isChecking, setIsChecking] = useState(true)
  const [lastChecked, setLastChecked] = useState<Date | null>(null)
  const [refreshRequest, setRefreshRequest] = useState(0)

  useEffect(() => {
    let isCurrent = true

    async function checkConnections() {
      const [apiAvailable, databaseAvailable] = await Promise.all([
        endpointIsAvailable('health'),
        endpointIsAvailable('health/ready'),
      ])

      if (!isCurrent) {
        return
      }

      setApiStatus(apiAvailable ? 'connected' : 'unavailable')
      setDatabaseStatus(
        !apiAvailable
          ? 'unknown'
          : databaseAvailable
            ? 'connected'
            : 'unavailable',
      )
      setLastChecked(new Date())
      setIsChecking(false)
    }

    void checkConnections()

    return () => {
      isCurrent = false
    }
  }, [refreshRequest])

  const checkAgain = useCallback(() => {
    setIsChecking(true)
    setApiStatus('checking')
    setDatabaseStatus('checking')
    setRefreshRequest((request) => request + 1)
  }, [])

  const connectionSummary =
    apiStatus === 'connected' && databaseStatus === 'connected'
      ? 'Frontend can reach the API and database.'
      : apiStatus === 'unavailable'
        ? 'Start the backend, then check the connection again.'
        : databaseStatus === 'unavailable'
          ? 'The API is reachable, but its database is not ready.'
          : 'Checking the local backend connection.'

  return (
    <main className="page-shell">
      <header className="topbar">
        <a className="brand" href="/" aria-label="Gym App home">
          <span className="brand-mark" aria-hidden="true">
            G
          </span>
          <span>gym app</span>
        </a>
        <span className="environment-tag">LOCAL PREVIEW</span>
      </header>

      <section className="intro">
        <p className="eyebrow">FRONTEND · BACKEND CONNECTION</p>
        <h1>One quick check<br />before we build.</h1>
        <p className="intro-copy">
          Confirm the web app can reach its API and PostgreSQL database.
        </p>
      </section>

      <section className="health-panel" aria-labelledby="health-heading">
        <div className="panel-heading">
          <div>
            <p className="eyebrow">SYSTEM STATUS</p>
            <h2 id="health-heading">Development services</h2>
          </div>
          <button
            className="refresh-button"
            type="button"
            onClick={checkAgain}
            disabled={isChecking}
          >
            <span aria-hidden="true">{isChecking ? '…' : '↻'}</span>
            {isChecking ? 'Checking' : 'Check again'}
          </button>
        </div>

        <div className="status-list" aria-live="polite">
          <StatusRow
            label="Backend API"
            endpoint="GET /api/v1/health"
            status={apiStatus}
            detail="NestJS service is responding."
          />
          <StatusRow
            label="PostgreSQL"
            endpoint="GET /api/v1/health/ready"
            status={databaseStatus}
            detail="Backend readiness includes a database query."
          />
        </div>

        <div className="panel-footer">
          <p>{connectionSummary}</p>
          <span>
            {lastChecked
              ? `Last checked ${lastChecked.toLocaleTimeString()}`
              : 'Waiting for first check'}
          </span>
        </div>
      </section>

      <footer className="page-footer">
        <span>Gym plans, built around you.</span>
        <a href={apiDocsUrl} target="_blank" rel="noreferrer">
          Open API docs <span aria-hidden="true">↗</span>
        </a>
      </footer>
    </main>
  )
}

export default App
