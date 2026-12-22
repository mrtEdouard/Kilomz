import { useState, type FormEvent } from 'react'

import authCar from '@/assets/auth-car.webp'
import KilomzLogo from '@/components/KilomzLogo'
import { login, register, type Session } from '@/lib/auth'

type AuthMode = 'welcome' | 'login' | 'register'

type AuthPageProps = {
  onAuthenticated: (session: Session) => void
}

function BackIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="m15 19-7-7 7-7" />
    </svg>
  )
}

function EyeIcon({ crossed }: { crossed: boolean }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6Z" />
      <circle cx="12" cy="12" r="2.5" />
      {crossed && <path d="m4 4 16 16" />}
    </svg>
  )
}

function AuthPage({ onAuthenticated }: AuthPageProps) {
  const [mode, setMode] = useState<AuthMode>('welcome')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [acceptedTerms, setAcceptedTerms] = useState(false)
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const isRegistering = mode === 'register'

  const changeMode = (nextMode: AuthMode) => {
    setMode(nextMode)
    setError('')
    setPassword('')
    setShowPassword(false)
  }

  const validate = () => {
    if (isRegistering && name.trim().length < 2) {
      return 'Votre prénom doit contenir au moins 2 caractères.'
    }

    if (password.length < 8) {
      return 'Le mot de passe doit contenir au moins 8 caractères.'
    }

    if (isRegistering && !acceptedTerms) {
      return "Vous devez accepter les conditions d'utilisation."
    }

    return ''
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError('')

    const validationError = validate()
    if (validationError) {
      setError(validationError)
      return
    }

    setIsSubmitting(true)

    try {
      const session = isRegistering
        ? await register(name, email, password)
        : await login(email, password)
      onAuthenticated(session)
    } catch (caughtError) {
      setError(
        caughtError instanceof Error
          ? caughtError.message
          : 'Une erreur inattendue est survenue.',
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  if (mode === 'welcome') {
    return (
      <main className="auth-stage">
        <section className="auth-screen welcome-screen">
          <div className="welcome-screen__visual">
            <img src={authCar} alt="Voiture garée sur une route de montagne" />
            <KilomzLogo className="welcome-screen__logo" />
          </div>

          <div className="welcome-screen__content">
            <h1>
              Votre voiture.
              <br />
              Sans mauvaises surprises.
            </h1>
            <p>Suivez vos entretiens, vos dépenses et vos échéances.</p>

            <div className="welcome-screen__actions">
              <button
                className="auth-button auth-button--primary"
                type="button"
                onClick={() => changeMode('register')}
              >
                Créer un compte
              </button>
              <button
                className="auth-button auth-button--secondary"
                type="button"
                onClick={() => changeMode('login')}
              >
                Se connecter
              </button>
            </div>
          </div>
        </section>
      </main>
    )
  }

  return (
    <main className="auth-stage">
      <section className="auth-screen form-screen">
        <header className="form-screen__header">
          <button
            className="back-button"
            type="button"
            aria-label="Retour"
            onClick={() => changeMode('welcome')}
          >
            <BackIcon />
          </button>
          <KilomzLogo className="form-screen__logo" />
        </header>

        <img
          className="form-screen__image"
          src={authCar}
          alt="Phare avant d'une voiture anthracite"
        />

        <div className="form-screen__content">
          <h1>{isRegistering ? 'Créer un compte' : 'Connexion'}</h1>

          <form
            className="auth-form"
            onSubmit={(event) => {
              void handleSubmit(event)
            }}
          >
            {isRegistering && (
              <label className="form-field">
                <span>Prénom</span>
                <input
                  type="text"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  autoComplete="given-name"
                  placeholder="Votre prénom"
                  required
                  minLength={2}
                />
              </label>
            )}

            <label className="form-field">
              <span>Adresse e-mail</span>
              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                autoComplete="email"
                placeholder="Votre adresse e-mail"
                required
              />
            </label>

            <label className="form-field">
              <span>Mot de passe</span>
              <span className="password-field">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  autoComplete={
                    isRegistering ? 'new-password' : 'current-password'
                  }
                  placeholder="Votre mot de passe"
                  required
                  minLength={8}
                />
                <button
                  type="button"
                  aria-label={
                    showPassword
                      ? 'Masquer le mot de passe'
                      : 'Afficher le mot de passe'
                  }
                  onClick={() => setShowPassword((isVisible) => !isVisible)}
                >
                  <EyeIcon crossed={showPassword} />
                </button>
              </span>
            </label>

            {isRegistering && (
              <label className="terms-field">
                <input
                  type="checkbox"
                  checked={acceptedTerms}
                  onChange={(event) => setAcceptedTerms(event.target.checked)}
                  required
                />
                <span>
                  J'accepte les <u>conditions d'utilisation</u> et la{' '}
                  <u>politique de confidentialité</u>.
                </span>
              </label>
            )}

            <p className="auth-form__error" role="alert" aria-live="polite">
              {error}
            </p>

            <button
              className="auth-button auth-button--primary submit-button"
              type="submit"
              disabled={isSubmitting}
            >
              {isSubmitting
                ? 'Chargement…'
                : isRegistering
                  ? 'Créer mon compte'
                  : 'Se connecter'}
            </button>
          </form>

          <p className="form-screen__switch">
            {isRegistering ? 'Déjà un compte ?' : 'Pas encore de compte ?'}{' '}
            <button
              type="button"
              onClick={() => changeMode(isRegistering ? 'login' : 'register')}
            >
              {isRegistering ? 'Se connecter' : "S'inscrire"}
            </button>
          </p>
        </div>
      </section>
    </main>
  )
}

export default AuthPage
