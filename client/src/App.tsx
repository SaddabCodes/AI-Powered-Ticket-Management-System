import { useEffect, useState } from 'react'
import './App.css'

type HealthResponse = {
  status: string
}

function App() {
  const [message, setMessage] = useState('Checking API health...')

  useEffect(() => {
    const checkHealth = async () => {
      try {
        const response = await fetch('/api/health')
        if (!response.ok) {
          throw new Error(`Healthcheck failed with status ${response.status}`)
        }

        const data = (await response.json()) as HealthResponse
        setMessage(
          data.status === 'ok'
            ? 'Healthcheck passed: API is up.'
            : `Healthcheck returned status: ${data.status}`,
        )
      } catch {
        setMessage('Healthcheck failed: unable to reach API.')
      }
    }

    void checkHealth()
  }, [])

  return (
    <div>
      <h1>Client App</h1>
      <p>{message}</p>
    </div>
  )
}

export default App
