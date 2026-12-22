import KilomzLogo from '@/components/KilomzLogo'
import type { Session } from '@/lib/auth'

type HomePageProps = {
  session: Session
  onLogout: () => void
}

function HomePage({ session, onLogout }: HomePageProps) {
  const firstName = session.name.split(' ')[0]

  return (
    <main className="home-page">
      <header className="home-header">
        <KilomzLogo className="home-header__logo" />
        <button type="button" onClick={onLogout}>
          Déconnexion
        </button>
      </header>

      <div className="home-content">
        <section className="home-intro">
          <h1>Bonjour {firstName}</h1>
          <p>Retrouvez ici vos véhicules et leur suivi d'entretien.</p>
        </section>

        <section className="garage-section">
          <header>
            <h2>Mes véhicules</h2>
            <span>0</span>
          </header>
          <div className="garage-section__empty">
            <p>Aucun véhicule enregistré.</p>
            <span>La gestion des véhicules sera ajoutée prochainement.</span>
          </div>
        </section>
      </div>
    </main>
  )
}

export default HomePage
