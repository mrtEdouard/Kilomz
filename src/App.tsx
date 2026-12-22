import { useState } from 'react'

import SplashScreen from '@/components/SplashScreen'
import { getSession, logout, type Session } from '@/lib/auth'
import AuthPage from '@/pages/AuthPage'
import HomePage from '@/pages/HomePage'

const SPLASH_SEEN_KEY = 'kilomz.splash-seen'

function shouldShowSplash() {
  try {
    return sessionStorage.getItem(SPLASH_SEEN_KEY) !== '1'
  } catch {
    return true
  }
}

function App() {
  const [isStarting, setIsStarting] = useState(shouldShowSplash)
  const [session, setSession] = useState<Session | null>(() => getSession())

  const handleLogout = () => {
    logout()
    setSession(null)
  }

  const handleSplashComplete = () => {
    try {
      sessionStorage.setItem(SPLASH_SEEN_KEY, '1')
    } catch {
      // The app still starts if session storage is unavailable.
    }
    setIsStarting(false)
  }

  if (isStarting) {
    return <SplashScreen onComplete={handleSplashComplete} />
  }

  if (!session) {
    return <AuthPage onAuthenticated={setSession} />
  }

  return <HomePage session={session} onLogout={handleLogout} />
}

export default App
