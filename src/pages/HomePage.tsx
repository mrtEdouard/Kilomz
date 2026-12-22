import { useState, type FormEvent, type ReactNode } from 'react'

import KilomzLogo from '@/components/KilomzLogo'
import type { Session } from '@/lib/auth'
import { compressVehiclePhoto } from '@/lib/images'
import {
  createVehicle,
  deleteVehicle,
  formatMileage,
  getVehicles,
  updateVehicle,
  type Vehicle,
  type VehicleDraft,
} from '@/lib/vehicles'

type HomePageProps = { session: Session; onLogout: () => void }
type Tab = 'home' | 'garage' | 'maintenance' | 'profile'
type Overlay = 'vehicle-form' | null
type IconProps = { children: ReactNode; className?: string; viewBox?: string }

function Icon({ children, className = '', viewBox = '0 0 24 24' }: IconProps) {
  return (
    <svg className={className} viewBox={viewBox} aria-hidden="true">
      {children}
    </svg>
  )
}

function BackIcon() {
  return (
    <Icon>
      <path d="m15 18-6-6 6-6" />
    </Icon>
  )
}

function VehiclePhoto({
  vehicle,
  className = '',
}: {
  vehicle: Vehicle
  className?: string
}) {
  if (vehicle.photo) {
    return (
      <img
        className={className}
        src={vehicle.photo}
        alt={`${vehicle.brand} ${vehicle.model}`}
      />
    )
  }

  return (
    <span className={`vehicle-photo-placeholder ${className}`}>
      <Icon>
        <path d="M4 7h3l1.5-2h7L17 7h3v12H4Z" />
        <circle cx="12" cy="13" r="3" />
      </Icon>
      Ajouter une photo
    </span>
  )
}

function AppHeader({
  onNotifications,
  showNotification,
}: {
  onNotifications: () => void
  showNotification: boolean
}) {
  return (
    <header className="app-header">
      <KilomzLogo className="app-header__logo" />
      <button
        className="notification-button"
        type="button"
        aria-label="Notifications"
        aria-expanded={showNotification}
        onClick={onNotifications}
      >
        <Icon>
          <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" />
          <path d="M10 21h4" />
        </Icon>
        <span />
      </button>
      {showNotification && (
        <p className="header-popover">Aucune nouvelle notification.</p>
      )}
    </header>
  )
}

function EmptyVehicle({ onAdd }: { onAdd: () => void }) {
  return (
    <div className="empty-vehicle">
      <Icon>
        <path d="m5 11 2-5h10l2 5" />
        <path d="M3 11h18v7H3z" />
        <path d="M6 18v2M18 18v2" />
      </Icon>
      <h2>Aucun véhicule</h2>
      <p>Ajoutez votre voiture pour suivre ses entretiens et ses échéances.</p>
      <button className="primary-action" type="button" onClick={onAdd}>
        Ajouter mon véhicule
      </button>
    </div>
  )
}

function HomeView({
  firstName,
  vehicle,
  onAdd,
  onEdit,
}: {
  firstName: string
  vehicle?: Vehicle
  onAdd: () => void
  onEdit: () => void
}) {
  return (
    <div className="app-content home-view">
      <h1>Bonjour {firstName}</h1>
      {!vehicle ? (
        <EmptyVehicle onAdd={onAdd} />
      ) : (
        <>
          <button className="vehicle-visual" type="button" onClick={onEdit}>
            <VehiclePhoto vehicle={vehicle} />
            <span>
              {vehicle.photo ? 'Changer la photo' : 'Ajouter une photo'}
            </span>
          </button>
          <div className="vehicle-tools" aria-label="Actions du véhicule">
            <button type="button" onClick={onEdit}>
              <Icon>
                <path d="M4 7h3l1.5-2h7L17 7h3v12H4Z" />
                <circle cx="12" cy="13" r="3" />
              </Icon>
              Photo
            </button>
            <span className="vehicle-tools__separator" />
            <button type="button" onClick={onEdit}>
              <Icon>
                <path d="m14.7 5.3 4 4L9 19H5v-4Z" />
                <path d="m12.7 7.3 4 4" />
              </Icon>
              Modifier
            </button>
          </div>
          <div className="vehicle-summary">
            <h2>
              {vehicle.brand} {vehicle.model}
            </h2>
            <p>{formatMileage(vehicle.mileage)} km</p>
          </div>
          <MaintenanceRows />
        </>
      )}
    </div>
  )
}

function MaintenanceRows() {
  return (
    <div className="maintenance-list">
      <div className="maintenance-row">
        <Icon className="maintenance-row__icon">
          <path d="M3 14h12l3-4h3" />
          <path d="M5 14v4h12v-4" />
          <path d="M7 10V7h5l2 3" />
          <path d="M20 5c0 1.1-.9 2-2 2 0-1.1.9-2 2-2Z" />
        </Icon>
        <div>
          <strong>Prochaine vidange</strong>
          <span>Dans 7 500 km</span>
        </div>
        <Icon className="maintenance-row__chevron">
          <path d="m9 18 6-6-6-6" />
        </Icon>
      </div>
      <div className="maintenance-row">
        <Icon className="maintenance-row__icon">
          <rect x="5" y="4" width="14" height="17" rx="1" />
          <path d="M9 4V2h6v2" />
          <path d="m9 12 2 2 4-5" />
        </Icon>
        <div>
          <strong>Contrôle technique</strong>
          <span>Avant le 12 mars 2026</span>
        </div>
        <Icon className="maintenance-row__chevron">
          <path d="m9 18 6-6-6-6" />
        </Icon>
      </div>
    </div>
  )
}

function GarageView({
  vehicle,
  onAdd,
  onEdit,
  onDelete,
}: {
  vehicle?: Vehicle
  onAdd: () => void
  onEdit: () => void
  onDelete: () => void
}) {
  return (
    <div className="app-content garage-view">
      <div className="section-heading">
        <div>
          <h1>Mon garage</h1>
          <p>{vehicle ? '1 / 1 véhicule' : '0 / 1 véhicule'}</p>
        </div>
        {!vehicle && (
          <button
            className="round-action"
            type="button"
            onClick={onAdd}
            aria-label="Ajouter"
          >
            +
          </button>
        )}
      </div>
      {!vehicle ? (
        <EmptyVehicle onAdd={onAdd} />
      ) : (
        <>
          <article className="garage-card">
            <button
              className="garage-card__preview"
              type="button"
              onClick={onEdit}
            >
              <VehiclePhoto vehicle={vehicle} />
            </button>
            <div className="garage-card__details">
              <h2>
                {vehicle.brand} {vehicle.model}
              </h2>
              <p>
                {vehicle.year} · {vehicle.engine}
              </p>
              <p>{formatMileage(vehicle.mileage)} km</p>
            </div>
            <button
              className="icon-action"
              type="button"
              onClick={onEdit}
              aria-label="Modifier le véhicule"
            >
              <Icon>
                <path d="m14.7 5.3 4 4L9 19H5v-4Z" />
                <path d="m12.7 7.3 4 4" />
              </Icon>
            </button>
          </article>
          <div className="garage-actions">
            <button type="button" onClick={onEdit}>
              {vehicle.photo ? 'Photo' : 'Ajouter une photo'}
            </button>
            <button type="button" onClick={onEdit}>
              Modifier
            </button>
            <button className="danger-action" type="button" onClick={onDelete}>
              Supprimer
            </button>
          </div>
          <div className="freemium-card">
            <Icon>
              <path d="M7 10V7a5 5 0 0 1 10 0v3" />
              <rect x="5" y="10" width="14" height="11" rx="2" />
            </Icon>
            <div>
              <strong>Limite de l’offre gratuite atteinte</strong>
              <p>Votre formule actuelle inclut un véhicule.</p>
            </div>
          </div>
          <button
            className="secondary-action is-disabled"
            type="button"
            disabled
          >
            Ajouter un autre véhicule
          </button>
        </>
      )}
    </div>
  )
}

function MaintenanceView({ vehicle }: { vehicle?: Vehicle }) {
  return (
    <div className="app-content maintenance-view">
      <div className="section-heading">
        <div>
          <h1>Entretien</h1>
          <p>
            {vehicle ? `${vehicle.brand} ${vehicle.model}` : 'Aucun véhicule'}
          </p>
        </div>
      </div>
      {vehicle ? (
        <>
          <div className="maintenance-progress">
            <span>Prochaine échéance</span>
            <strong>Vidange dans 7 500 km</strong>
            <div>
              <i />
            </div>
            <small>{formatMileage(vehicle.mileage)} km actuellement</small>
          </div>
          <MaintenanceRows />
        </>
      ) : (
        <p className="muted-message">
          Ajoutez d’abord un véhicule depuis le Garage.
        </p>
      )}
    </div>
  )
}

function ProfileView({
  session,
  onLogout,
}: {
  session: Session
  onLogout: () => void
}) {
  return (
    <div className="app-content profile-view">
      <h1>Profil</h1>
      <div className="profile-avatar">
        {session.name.charAt(0).toUpperCase()}
      </div>
      <h2>{session.name}</h2>
      <p>{session.email}</p>
      <div className="profile-plan">
        <span>Formule actuelle</span>
        <strong>Gratuite · 1 véhicule</strong>
      </div>
      <button className="secondary-action" type="button" onClick={onLogout}>
        Se déconnecter
      </button>
    </div>
  )
}

function VehicleForm({
  vehicle,
  onCancel,
  onSave,
}: {
  vehicle?: Vehicle
  onCancel: () => void
  onSave: (draft: VehicleDraft) => void
}) {
  const [draft, setDraft] = useState<VehicleDraft>({
    brand: vehicle?.brand ?? 'Ford',
    model: vehicle?.model ?? 'Fiesta',
    year: vehicle?.year ?? new Date().getFullYear(),
    engine: vehicle?.engine ?? '',
    mileage: vehicle?.mileage ?? 0,
    registration: vehicle?.registration ?? '',
    color: vehicle?.color ?? 'Gris métallisé',
    photo: vehicle?.photo ?? '',
  })
  const [photoError, setPhotoError] = useState('')
  const [isPreparingPhoto, setIsPreparingPhoto] = useState(false)
  const update = <Key extends keyof VehicleDraft>(
    key: Key,
    value: VehicleDraft[Key],
  ) => setDraft((current) => ({ ...current, [key]: value }))
  const submit = (event: FormEvent) => {
    event.preventDefault()
    onSave(draft)
  }

  const choosePhoto = async (file?: File) => {
    if (!file) return
    setPhotoError('')
    setIsPreparingPhoto(true)

    try {
      update('photo', await compressVehiclePhoto(file))
    } catch (reason) {
      setPhotoError(
        reason instanceof Error ? reason.message : 'Photo impossible à lire.',
      )
    } finally {
      setIsPreparingPhoto(false)
    }
  }

  return (
    <div className="overlay-screen">
      <header className="overlay-header">
        <button type="button" onClick={onCancel} aria-label="Retour">
          <BackIcon />
        </button>
        <KilomzLogo />
        <span />
      </header>
      <form className="vehicle-form" onSubmit={submit}>
        <h1>{vehicle ? 'Modifier le véhicule' : 'Ajouter un véhicule'}</h1>
        <div className="vehicle-photo-field">
          <div className="vehicle-photo-preview">
            {draft.photo ? (
              <img src={draft.photo} alt="Aperçu du véhicule" />
            ) : (
              <Icon>
                <path d="M4 7h3l1.5-2h7L17 7h3v12H4Z" />
                <circle cx="12" cy="13" r="3" />
              </Icon>
            )}
          </div>
          <div>
            <strong>Photo du véhicule</strong>
            <p>
              Choisissez une photo ou prenez-la directement avec votre
              téléphone.
            </p>
            <label className="photo-picker-button">
              {isPreparingPhoto
                ? 'Préparation…'
                : draft.photo
                  ? 'Changer la photo'
                  : 'Ajouter une photo'}
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                capture="environment"
                disabled={isPreparingPhoto}
                onChange={(event) => void choosePhoto(event.target.files?.[0])}
              />
            </label>
            {draft.photo && (
              <button
                className="remove-photo-button"
                type="button"
                onClick={() => update('photo', '')}
              >
                Retirer
              </button>
            )}
          </div>
          {photoError && <p className="photo-error">{photoError}</p>}
        </div>
        <div className="form-grid">
          <label>
            Marque
            <input
              required
              value={draft.brand}
              onChange={(e) => update('brand', e.target.value)}
            />
          </label>
          <label>
            Modèle
            <input
              required
              value={draft.model}
              onChange={(e) => update('model', e.target.value)}
            />
          </label>
          <label>
            Année
            <input
              required
              min="1950"
              max="2100"
              type="number"
              value={draft.year}
              onChange={(e) => update('year', Number(e.target.value))}
            />
          </label>
          <label>
            Motorisation
            <input
              required
              placeholder="Ex. 1.4 TDCi"
              value={draft.engine}
              onChange={(e) => update('engine', e.target.value)}
            />
          </label>
          <label>
            Kilométrage
            <input
              required
              min="0"
              type="number"
              value={draft.mileage}
              onChange={(e) => update('mileage', Number(e.target.value))}
            />
          </label>
          <label>
            Immatriculation <span>(facultatif)</span>
            <input
              placeholder="AB-123-CD"
              value={draft.registration}
              onChange={(e) =>
                update('registration', e.target.value.toUpperCase())
              }
            />
          </label>
          <label>
            Couleur
            <select
              value={draft.color}
              onChange={(e) => update('color', e.target.value)}
            >
              <option>Gris métallisé</option>
              <option>Noir</option>
              <option>Blanc</option>
              <option>Bleu</option>
              <option>Rouge</option>
            </select>
          </label>
        </div>
        <button className="primary-action form-submit" type="submit">
          {vehicle ? 'Enregistrer les modifications' : 'Ajouter mon véhicule'}
        </button>
      </form>
    </div>
  )
}

function BottomNavigation({
  active,
  onChange,
}: {
  active: Tab
  onChange: (tab: Tab) => void
}) {
  const items: { id: Tab; label: string; icon: ReactNode }[] = [
    {
      id: 'home',
      label: 'Accueil',
      icon: (
        <>
          <path d="m3 11 9-8 9 8" />
          <path d="M5 10v10h14V10" />
          <path d="M9 20v-6h6v6" />
        </>
      ),
    },
    {
      id: 'garage',
      label: 'Garage',
      icon: (
        <>
          <path d="m5 11 2-5h10l2 5" />
          <path d="M3 11h18v7H3z" />
          <path d="M6 18v2M18 18v2" />
          <circle cx="7" cy="15" r="1" />
          <circle cx="17" cy="15" r="1" />
        </>
      ),
    },
    {
      id: 'maintenance',
      label: 'Entretien',
      icon: (
        <path d="M14.7 6.3a4 4 0 0 0-5-5l2.2 2.2-3.4 3.4-2.2-2.2a4 4 0 0 0 5 5L20 18.4 18.4 20l-8.7-8.7" />
      ),
    },
    {
      id: 'profile',
      label: 'Profil',
      icon: (
        <>
          <circle cx="12" cy="7" r="4" />
          <path d="M4 21a8 8 0 0 1 16 0" />
        </>
      ),
    },
  ]
  return (
    <nav className="bottom-navigation" aria-label="Navigation principale">
      {items.map((item) => (
        <button
          className={active === item.id ? 'is-active' : ''}
          type="button"
          onClick={() => onChange(item.id)}
          key={item.id}
        >
          <Icon>{item.icon}</Icon>
          <span>{item.label}</span>
        </button>
      ))}
    </nav>
  )
}

function HomePage({ session, onLogout }: HomePageProps) {
  const [activeTab, setActiveTab] = useState<Tab>('home')
  const [overlay, setOverlay] = useState<Overlay>(null)
  const [editingVehicle, setEditingVehicle] = useState<Vehicle | undefined>()
  const [vehicles, setVehicles] = useState(() => getVehicles(session.id))
  const [showNotifications, setShowNotifications] = useState(false)
  const [confirmDelete, setConfirmDelete] = useState(false)
  const [error, setError] = useState('')
  const vehicle = vehicles[0]
  const firstName = session.name.split(' ')[0]

  const openAdd = () => {
    if (vehicles.length >= 1) {
      setActiveTab('garage')
      setError('L’offre gratuite est limitée à un véhicule.')
      return
    }
    setEditingVehicle(undefined)
    setOverlay('vehicle-form')
  }
  const openEdit = () => {
    if (!vehicle) return
    setEditingVehicle(vehicle)
    setOverlay('vehicle-form')
  }
  const saveVehicle = (draft: VehicleDraft) => {
    try {
      const next = editingVehicle
        ? updateVehicle(session.id, editingVehicle.id, draft)
        : createVehicle(session.id, draft)
      setVehicles(next)
      setError('')
      setOverlay(null)
      setActiveTab('garage')
    } catch (reason) {
      setError(
        reason instanceof Error
          ? reason.message
          : 'Impossible d’enregistrer le véhicule.',
      )
      setOverlay(null)
      setActiveTab('garage')
    }
  }

  if (overlay === 'vehicle-form')
    return (
      <main className="app-stage">
        <section className="home-screen">
          <VehicleForm
            vehicle={editingVehicle}
            onCancel={() => setOverlay(null)}
            onSave={saveVehicle}
          />
        </section>
      </main>
    )
  return (
    <main className="app-stage">
      <section className="home-screen">
        <AppHeader
          showNotification={showNotifications}
          onNotifications={() => setShowNotifications((value) => !value)}
        />
        {error && (
          <button
            className="app-toast"
            type="button"
            onClick={() => setError('')}
          >
            {error}
            <span>×</span>
          </button>
        )}
        {activeTab === 'home' && (
          <HomeView
            firstName={firstName}
            vehicle={vehicle}
            onAdd={openAdd}
            onEdit={openEdit}
          />
        )}
        {activeTab === 'garage' && (
          <GarageView
            vehicle={vehicle}
            onAdd={openAdd}
            onEdit={openEdit}
            onDelete={() => setConfirmDelete(true)}
          />
        )}
        {activeTab === 'maintenance' && <MaintenanceView vehicle={vehicle} />}
        {activeTab === 'profile' && (
          <ProfileView session={session} onLogout={onLogout} />
        )}
        <BottomNavigation
          active={activeTab}
          onChange={(tab) => {
            setActiveTab(tab)
            setShowNotifications(false)
            setError('')
          }}
        />
        {confirmDelete && vehicle && (
          <div className="dialog-backdrop">
            <div
              className="confirm-dialog"
              role="alertdialog"
              aria-modal="true"
              aria-labelledby="delete-title"
            >
              <h2 id="delete-title">Supprimer ce véhicule ?</h2>
              <p>
                Les informations de {vehicle.brand} {vehicle.model} seront
                supprimées de ce prototype.
              </p>
              <div>
                <button type="button" onClick={() => setConfirmDelete(false)}>
                  Annuler
                </button>
                <button
                  className="danger-action"
                  type="button"
                  onClick={() => {
                    setVehicles(deleteVehicle(session.id, vehicle.id))
                    setConfirmDelete(false)
                  }}
                >
                  Supprimer
                </button>
              </div>
            </div>
          </div>
        )}
      </section>
    </main>
  )
}

export default HomePage
