import { useState } from 'react'

import SplashScreen from '@/components/SplashScreen'
import { getSession, logout, type Session } from '@/lib/auth'
import AuthPage from '@/pages/AuthPage'
import HomePage from '@/pages/HomePage'

function App() {
  const [isStarting, setIsStarting] = useState(true)
  const [session, setSession] = useState<Session | null>(() => getSession())

  const handleLogout = () => {
    logout()
    setSession(null)
  }

  if (isStarting) {
    return <SplashScreen onComplete={() => setIsStarting(false)} />
  }

  if (!session) {
    return <AuthPage onAuthenticated={setSession} />
  }

  return <HomePage session={session} onLogout={handleLogout} />
}

export default App
