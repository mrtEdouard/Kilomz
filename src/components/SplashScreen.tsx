import { useEffect } from 'react'

import KilomzLogo from '@/components/KilomzLogo'

type SplashScreenProps = {
  onComplete: () => void
}

function SplashScreen({ onComplete }: SplashScreenProps) {
  useEffect(() => {
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    const timeout = window.setTimeout(onComplete, reducedMotion ? 300 : 2400)

    return () => window.clearTimeout(timeout)
  }, [onComplete])

  return (
    <main className="splash-screen" aria-label="Chargement de Kilomz">
      <KilomzLogo animated className="splash-screen__logo" />
    </main>
  )
}

export default SplashScreen
