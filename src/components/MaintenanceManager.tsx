import { useState, type FormEvent, type ReactNode } from 'react'

import KilomzLogo from '@/components/KilomzLogo'
import { compressVehiclePhoto } from '@/lib/images'
import {
  buildMaintenanceReminders,
  formatDate,
  getMaintenanceTemplates,
  suggestedNextDue,
  type Intervention,
  type InterventionDraft,
  type MaintenanceReminder,
} from '@/lib/maintenance'
import { formatMileage, type Vehicle } from '@/lib/vehicles'

type IconProps = { children: ReactNode; className?: string }

function Icon({ children, className = '' }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      {children}
    </svg>
  )
}

function reminderText(reminder: MaintenanceReminder) {
  if (!reminder.latest) return 'Historique à renseigner'
  const parts: string[] = []
  if (reminder.dueDate) parts.push(formatDate(reminder.dueDate))
  if (reminder.dueMileage)
    parts.push(`${formatMileage(reminder.dueMileage)} km`)
  return parts.length ? parts.join(' · ') : 'Selon l’usure'
}

function statusLabel(status: MaintenanceReminder['status']) {
  if (status === 'overdue') return 'En retard'
  if (status === 'soon') return 'Bientôt'
  if (status === 'upcoming') return 'À venir'
  return 'À renseigner'
}

export function MaintenanceManager({
  vehicle,
  interventions,
  onAdd,
  onEdit,
  onDelete,
}: {
  vehicle: Vehicle
  interventions: Intervention[]
  onAdd: () => void
  onEdit: (intervention: Intervention) => void
  onDelete: (intervention: Intervention) => void
}) {
  const [view, setView] = useState<'schedule' | 'history'>('schedule')
  const reminders = buildMaintenanceReminders(vehicle, interventions)
  const alerts = reminders.filter(
    (item) => item.status === 'overdue' || item.status === 'soon',
  )

  return (
    <div className="app-content maintenance-manager">
      <div className="section-heading maintenance-heading">
        <div>
          <h1>Entretien</h1>
          <p>
            {vehicle.brand} {vehicle.model}
          </p>
        </div>
        <button
          className="round-action"
          type="button"
          onClick={onAdd}
          aria-label="Ajouter une intervention"
        >
          +
        </button>
      </div>

      <div className="maintenance-summary">
        <div>
          <strong>{interventions.length}</strong>
          <span>interventions</span>
        </div>
        <div>
          <strong>{alerts.length}</strong>
          <span>à surveiller</span>
        </div>
        <div>
          <strong>{formatMileage(vehicle.mileage)}</strong>
          <span>km actuels</span>
        </div>
      </div>

      <div className="maintenance-tabs" role="tablist">
        <button
          className={view === 'schedule' ? 'is-active' : ''}
          type="button"
          onClick={() => setView('schedule')}
        >
          Échéances
        </button>
        <button
          className={view === 'history' ? 'is-active' : ''}
          type="button"
          onClick={() => setView('history')}
        >
          Historique
        </button>
      </div>

      {view === 'schedule' ? (
        <div className="reminder-list">
          {reminders.map((reminder) => (
            <button
              className={`reminder-card is-${reminder.status}`}
              type="button"
              onClick={() =>
                reminder.latest ? onEdit(reminder.latest) : onAdd()
              }
              key={reminder.template.id}
            >
              <span className="reminder-card__marker" />
              <span className="reminder-card__body">
                <strong>{reminder.template.label}</strong>
                <small>{reminderText(reminder)}</small>
              </span>
              <span className="reminder-card__status">
                {statusLabel(reminder.status)}
              </span>
              <Icon>
                <path d="m9 18 6-6-6-6" />
              </Icon>
            </button>
          ))}
        </div>
      ) : interventions.length ? (
        <div className="history-list">
          {interventions.map((intervention) => (
            <article className="history-card" key={intervention.id}>
              {intervention.receiptPhoto ? (
                <img
                  src={intervention.receiptPhoto}
                  alt="Justificatif de l’intervention"
                />
              ) : (
                <div className="history-card__icon">
                  <Icon>
                    <path d="M6 3h12v18l-3-2-3 2-3-2-3 2Z" />
                    <path d="M9 8h6M9 12h6" />
                  </Icon>
                </div>
              )}
              <button
                className="history-card__body"
                type="button"
                onClick={() => onEdit(intervention)}
              >
                <strong>{intervention.title}</strong>
                <span>
                  {formatDate(intervention.performedAt)} ·{' '}
                  {formatMileage(intervention.mileage)} km
                </span>
                <small>
                  {intervention.provider || 'Intervenant non renseigné'}
                  {intervention.cost !== undefined
                    ? ` · ${intervention.cost.toLocaleString('fr-FR')} €`
                    : ''}
                </small>
              </button>
              <button
                className="history-card__delete"
                type="button"
                aria-label="Supprimer l’intervention"
                onClick={() => onDelete(intervention)}
              >
                ×
              </button>
            </article>
          ))}
        </div>
      ) : (
        <div className="empty-history">
          <Icon>
            <path d="M6 3h12v18l-3-2-3 2-3-2-3 2Z" />
            <path d="M9 8h6M9 12h6" />
          </Icon>
          <h2>Aucune intervention</h2>
          <p>
            Ajoutez une facture, une réparation ou un entretien pour commencer
            l’historique.
          </p>
          <button className="primary-action" type="button" onClick={onAdd}>
            Ajouter une intervention
          </button>
        </div>
      )}
    </div>
  )
}

export function InterventionForm({
  vehicle,
  intervention,
  onCancel,
  onSave,
}: {
  vehicle: Vehicle
  intervention?: Intervention
  onCancel: () => void
  onSave: (draft: InterventionDraft) => void
}) {
  const templates = getMaintenanceTemplates(vehicle)
  const initialTemplate =
    templates.find((item) => item.id === intervention?.templateId) ??
    templates[0]
  const today = new Date().toISOString().slice(0, 10)
  const initialDate = intervention?.performedAt ?? today
  const initialMileage = intervention?.mileage ?? vehicle.mileage
  const initialSchedule = suggestedNextDue(
    initialTemplate,
    initialDate,
    initialMileage,
  )
  const [draft, setDraft] = useState<InterventionDraft>({
    vehicleId: vehicle.id,
    templateId: intervention?.templateId ?? initialTemplate.id,
    title: intervention?.title ?? initialTemplate.label,
    performedAt: initialDate,
    mileage: initialMileage,
    cost: intervention?.cost,
    provider: intervention?.provider ?? '',
    notes: intervention?.notes ?? '',
    receiptPhoto: intervention?.receiptPhoto ?? '',
    nextDueDate: intervention?.nextDueDate ?? initialSchedule.nextDueDate,
    nextDueMileage:
      intervention?.nextDueMileage ?? initialSchedule.nextDueMileage,
  })
  const [photoError, setPhotoError] = useState('')
  const [isPreparingPhoto, setIsPreparingPhoto] = useState(false)

  const selectTemplate = (templateId: string) => {
    const template =
      templates.find((item) => item.id === templateId) ?? templates[0]
    const schedule = suggestedNextDue(
      template,
      draft.performedAt,
      draft.mileage,
    )
    setDraft((current) => ({
      ...current,
      templateId,
      title: template.label,
      ...schedule,
    }))
  }

  const updateDateOrMileage = (
    values: Partial<Pick<InterventionDraft, 'performedAt' | 'mileage'>>,
  ) => {
    setDraft((current) => {
      const next = { ...current, ...values }
      const template =
        templates.find((item) => item.id === next.templateId) ?? templates[0]
      return {
        ...next,
        ...suggestedNextDue(template, next.performedAt, next.mileage),
      }
    })
  }

  const chooseReceipt = async (file?: File) => {
    if (!file) return
    setPhotoError('')
    setIsPreparingPhoto(true)
    try {
      const receiptPhoto = await compressVehiclePhoto(file)
      setDraft((current) => ({ ...current, receiptPhoto }))
    } catch (reason) {
      setPhotoError(
        reason instanceof Error
          ? reason.message
          : 'Justificatif impossible à lire.',
      )
    } finally {
      setIsPreparingPhoto(false)
    }
  }

  const submit = (event: FormEvent) => {
    event.preventDefault()
    onSave(draft)
  }

  return (
    <div className="overlay-screen">
      <header className="overlay-header">
        <button type="button" onClick={onCancel} aria-label="Retour">
          <Icon>
            <path d="m15 18-6-6 6-6" />
          </Icon>
        </button>
        <KilomzLogo className="overlay-header__logo" />
        <span />
      </header>
      <form className="intervention-form" onSubmit={submit}>
        <h1>
          {intervention ? 'Modifier l’intervention' : 'Nouvelle intervention'}
        </h1>
        <p className="form-intro">
          Conservez les informations et le justificatif dans l’historique du
          véhicule.
        </p>

        <div className="intervention-fields">
          <label>
            Type d’intervention
            <select
              value={draft.templateId}
              onChange={(event) => selectTemplate(event.target.value)}
            >
              {Array.from(new Set(templates.map((item) => item.category))).map(
                (category) => (
                  <optgroup label={category} key={category}>
                    {templates
                      .filter((item) => item.category === category)
                      .map((template) => (
                        <option value={template.id} key={template.id}>
                          {template.label}
                        </option>
                      ))}
                  </optgroup>
                ),
              )}
            </select>
          </label>
          <label>
            Intitulé
            <input
              required
              value={draft.title}
              onChange={(event) =>
                setDraft((current) => ({
                  ...current,
                  title: event.target.value,
                }))
              }
            />
          </label>
          <div className="intervention-fields__row">
            <label>
              Date
              <input
                required
                type="date"
                max={today}
                value={draft.performedAt}
                onChange={(event) =>
                  updateDateOrMileage({ performedAt: event.target.value })
                }
              />
            </label>
            <label>
              Kilométrage
              <input
                required
                type="number"
                min="0"
                value={draft.mileage}
                onChange={(event) =>
                  updateDateOrMileage({ mileage: Number(event.target.value) })
                }
              />
            </label>
          </div>
          <div className="intervention-fields__row">
            <label>
              Garage / intervenant
              <input
                value={draft.provider}
                placeholder="Nom du garage"
                onChange={(event) =>
                  setDraft((current) => ({
                    ...current,
                    provider: event.target.value,
                  }))
                }
              />
            </label>
            <label>
              Coût (€)
              <input
                type="number"
                min="0"
                step="0.01"
                value={draft.cost ?? ''}
                onChange={(event) =>
                  setDraft((current) => ({
                    ...current,
                    cost: event.target.value
                      ? Number(event.target.value)
                      : undefined,
                  }))
                }
              />
            </label>
          </div>
          <label>
            Notes
            <textarea
              rows={3}
              value={draft.notes}
              placeholder="Pièces remplacées, référence, observations…"
              onChange={(event) =>
                setDraft((current) => ({
                  ...current,
                  notes: event.target.value,
                }))
              }
            />
          </label>
        </div>

        <div className="receipt-field">
          {draft.receiptPhoto ? (
            <img src={draft.receiptPhoto} alt="Aperçu du justificatif" />
          ) : (
            <Icon>
              <path d="M6 3h12v18l-3-2-3 2-3-2-3 2Z" />
              <path d="M9 8h6M9 12h6" />
            </Icon>
          )}
          <div>
            <strong>Facture ou reçu</strong>
            <p>Ajoutez une photo du justificatif.</p>
            <label className="photo-picker-button">
              {isPreparingPhoto
                ? 'Préparation…'
                : draft.receiptPhoto
                  ? 'Remplacer'
                  : 'Ajouter une photo'}
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                disabled={isPreparingPhoto}
                onClick={(event) => {
                  event.currentTarget.value = ''
                }}
                onChange={(event) =>
                  void chooseReceipt(event.target.files?.[0])
                }
              />
            </label>
            {draft.receiptPhoto && (
              <button
                className="remove-photo-button"
                type="button"
                onClick={() =>
                  setDraft((current) => ({ ...current, receiptPhoto: '' }))
                }
              >
                Retirer
              </button>
            )}
          </div>
          {photoError && <p className="photo-error">{photoError}</p>}
        </div>

        <div className="next-due-box">
          <strong>Prochaine échéance proposée</strong>
          <p>Le premier seuil atteint déclenchera le rappel.</p>
          <div className="intervention-fields__row">
            <label>
              Date
              <input
                type="date"
                value={draft.nextDueDate ?? ''}
                onChange={(event) =>
                  setDraft((current) => ({
                    ...current,
                    nextDueDate: event.target.value || undefined,
                  }))
                }
              />
            </label>
            <label>
              Kilométrage
              <input
                type="number"
                min="0"
                value={draft.nextDueMileage ?? ''}
                onChange={(event) =>
                  setDraft((current) => ({
                    ...current,
                    nextDueMileage: event.target.value
                      ? Number(event.target.value)
                      : undefined,
                  }))
                }
              />
            </label>
          </div>
        </div>

        <p className="maintenance-disclaimer">
          Valeurs indicatives : le carnet d’entretien constructeur et l’état
          réel du véhicule restent prioritaires.
        </p>
        <button className="primary-action form-submit" type="submit">
          {intervention
            ? 'Enregistrer les modifications'
            : 'Ajouter à l’historique'}
        </button>
      </form>
    </div>
  )
}
