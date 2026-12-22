import type { Vehicle } from '@/lib/vehicles'

export type MaintenanceCategory =
  | 'Révision'
  | 'Moteur'
  | 'Freinage'
  | 'Pneus'
  | 'Fluides'
  | 'Filtres'
  | 'Électricité'
  | 'Visibilité'
  | 'Transmission'
  | 'Châssis'
  | 'Échappement'
  | 'Administratif'
  | 'Autre'

export type MaintenanceTemplate = {
  id: string
  label: string
  category: MaintenanceCategory
  intervalKm?: number
  intervalMonths?: number
  appliesTo?: 'all' | 'thermal' | 'diesel' | 'gasoline' | 'electric'
  isInspection?: boolean
}

export type Intervention = {
  id: string
  vehicleId: string
  templateId: string
  title: string
  performedAt: string
  mileage: number
  cost?: number
  provider?: string
  notes?: string
  receiptPhoto?: string
  nextDueDate?: string
  nextDueMileage?: number
  createdAt: string
}

export type InterventionDraft = Omit<Intervention, 'id' | 'createdAt'>

export type ReminderStatus = 'overdue' | 'soon' | 'upcoming' | 'unknown'

export type MaintenanceReminder = {
  template: MaintenanceTemplate
  latest?: Intervention
  dueDate?: string
  dueMileage?: number
  status: ReminderStatus
}

const INTERVENTIONS_KEY_PREFIX = 'kilomz.interventions.'
const SOON_DAYS = 30
const SOON_KM = 1500

export const MAINTENANCE_TEMPLATES: MaintenanceTemplate[] = [
  {
    id: 'service',
    label: 'Révision générale',
    category: 'Révision',
    intervalKm: 20000,
    intervalMonths: 12,
    appliesTo: 'all',
  },
  {
    id: 'engine-oil',
    label: 'Vidange moteur',
    category: 'Moteur',
    intervalKm: 15000,
    intervalMonths: 12,
    appliesTo: 'thermal',
  },
  {
    id: 'oil-filter',
    label: 'Filtre à huile',
    category: 'Filtres',
    intervalKm: 15000,
    intervalMonths: 12,
    appliesTo: 'thermal',
  },
  {
    id: 'air-filter',
    label: 'Filtre à air',
    category: 'Filtres',
    intervalKm: 30000,
    intervalMonths: 24,
    appliesTo: 'thermal',
  },
  {
    id: 'cabin-filter',
    label: 'Filtre d’habitacle',
    category: 'Filtres',
    intervalKm: 20000,
    intervalMonths: 12,
    appliesTo: 'all',
  },
  {
    id: 'fuel-filter',
    label: 'Filtre à carburant',
    category: 'Filtres',
    intervalKm: 40000,
    intervalMonths: 24,
    appliesTo: 'diesel',
  },
  {
    id: 'spark-plugs',
    label: 'Bougies d’allumage',
    category: 'Moteur',
    intervalKm: 60000,
    intervalMonths: 48,
    appliesTo: 'gasoline',
  },
  {
    id: 'glow-plugs',
    label: 'Bougies de préchauffage',
    category: 'Moteur',
    intervalKm: 80000,
    appliesTo: 'diesel',
  },
  {
    id: 'timing-belt',
    label: 'Courroie de distribution',
    category: 'Moteur',
    intervalKm: 200000,
    intervalMonths: 120,
    appliesTo: 'thermal',
  },
  {
    id: 'accessory-belt',
    label: 'Courroie d’accessoires',
    category: 'Moteur',
    intervalKm: 100000,
    intervalMonths: 72,
    appliesTo: 'thermal',
  },
  {
    id: 'brake-fluid',
    label: 'Liquide de frein',
    category: 'Fluides',
    intervalKm: 50000,
    intervalMonths: 24,
    appliesTo: 'all',
  },
  {
    id: 'coolant',
    label: 'Liquide de refroidissement',
    category: 'Fluides',
    intervalKm: 100000,
    intervalMonths: 60,
    appliesTo: 'all',
  },
  {
    id: 'gearbox-oil',
    label: 'Huile de boîte de vitesses',
    category: 'Transmission',
    intervalKm: 100000,
    intervalMonths: 60,
    appliesTo: 'all',
  },
  {
    id: 'front-brake-pads',
    label: 'Plaquettes de frein avant',
    category: 'Freinage',
    intervalKm: 35000,
    intervalMonths: 36,
    appliesTo: 'all',
  },
  {
    id: 'rear-brake-pads',
    label: 'Plaquettes de frein arrière',
    category: 'Freinage',
    intervalKm: 60000,
    intervalMonths: 48,
    appliesTo: 'all',
  },
  {
    id: 'brake-discs',
    label: 'Disques de frein',
    category: 'Freinage',
    intervalKm: 80000,
    intervalMonths: 60,
    appliesTo: 'all',
  },
  {
    id: 'front-tires',
    label: 'Train de pneus avant',
    category: 'Pneus',
    intervalKm: 40000,
    intervalMonths: 60,
    appliesTo: 'all',
  },
  {
    id: 'rear-tires',
    label: 'Train de pneus arrière',
    category: 'Pneus',
    intervalKm: 50000,
    intervalMonths: 60,
    appliesTo: 'all',
  },
  {
    id: 'tire-inspection',
    label: 'Contrôle des pneus et pression',
    category: 'Pneus',
    intervalKm: 10000,
    intervalMonths: 12,
    appliesTo: 'all',
    isInspection: true,
  },
  {
    id: 'wheel-alignment',
    label: 'Géométrie / parallélisme',
    category: 'Pneus',
    appliesTo: 'all',
  },
  {
    id: 'tire-rotation',
    label: 'Permutation des pneus',
    category: 'Pneus',
    intervalKm: 10000,
    intervalMonths: 12,
    appliesTo: 'all',
  },
  {
    id: 'battery',
    label: 'Batterie 12 V',
    category: 'Électricité',
    intervalMonths: 48,
    appliesTo: 'all',
  },
  {
    id: 'traction-battery',
    label: 'Diagnostic batterie de traction',
    category: 'Électricité',
    intervalKm: 30000,
    intervalMonths: 24,
    appliesTo: 'electric',
    isInspection: true,
  },
  {
    id: 'wipers',
    label: 'Balais d’essuie-glace',
    category: 'Visibilité',
    intervalMonths: 12,
    appliesTo: 'all',
  },
  {
    id: 'lights',
    label: 'Contrôle éclairage et signalisation',
    category: 'Visibilité',
    intervalMonths: 12,
    appliesTo: 'all',
    isInspection: true,
  },
  {
    id: 'air-conditioning',
    label: 'Entretien climatisation',
    category: 'Révision',
    intervalMonths: 24,
    appliesTo: 'all',
  },
  {
    id: 'shock-absorbers',
    label: 'Contrôle amortisseurs',
    category: 'Châssis',
    intervalKm: 20000,
    intervalMonths: 12,
    appliesTo: 'all',
    isInspection: true,
  },
  {
    id: 'suspension',
    label: 'Contrôle suspension et direction',
    category: 'Châssis',
    intervalKm: 20000,
    intervalMonths: 12,
    appliesTo: 'all',
    isInspection: true,
  },
  {
    id: 'clutch',
    label: 'Embrayage',
    category: 'Transmission',
    appliesTo: 'thermal',
  },
  {
    id: 'exhaust',
    label: 'Contrôle échappement',
    category: 'Échappement',
    intervalKm: 20000,
    intervalMonths: 12,
    appliesTo: 'thermal',
    isInspection: true,
  },
  {
    id: 'dpf',
    label: 'Filtre à particules (FAP)',
    category: 'Échappement',
    intervalKm: 20000,
    intervalMonths: 12,
    appliesTo: 'diesel',
    isInspection: true,
  },
  {
    id: 'adblue',
    label: 'Appoint AdBlue',
    category: 'Fluides',
    appliesTo: 'diesel',
  },
  {
    id: 'technical-inspection',
    label: 'Contrôle technique',
    category: 'Administratif',
    intervalMonths: 24,
    appliesTo: 'all',
  },
  {
    id: 'repair',
    label: 'Réparation mécanique',
    category: 'Autre',
    appliesTo: 'all',
  },
  {
    id: 'bodywork',
    label: 'Carrosserie / peinture',
    category: 'Autre',
    appliesTo: 'all',
  },
  {
    id: 'other',
    label: 'Autre intervention',
    category: 'Autre',
    appliesTo: 'all',
  },
]

function storageKey(userId: string) {
  return `${INTERVENTIONS_KEY_PREFIX}${userId}`
}

function readInterventions(userId: string): Intervention[] {
  try {
    const stored = localStorage.getItem(storageKey(userId))
    return stored ? (JSON.parse(stored) as Intervention[]) : []
  } catch {
    return []
  }
}

function writeInterventions(userId: string, interventions: Intervention[]) {
  localStorage.setItem(storageKey(userId), JSON.stringify(interventions))
}

function addMonths(dateString: string, months: number) {
  const date = new Date(`${dateString}T12:00:00`)
  date.setMonth(date.getMonth() + months)
  return date.toISOString().slice(0, 10)
}

function inferPowertrain(vehicle: Vehicle) {
  const value = `${vehicle.engine} ${vehicle.model}`.toLowerCase()
  if (/électrique|electric|ev\b/.test(value)) return 'electric'
  if (/tdci|dci|hdi|diesel|bluehdi|crdi/.test(value)) return 'diesel'
  return 'gasoline'
}

export function getMaintenanceTemplates(vehicle: Vehicle) {
  const powertrain = inferPowertrain(vehicle)
  const identity =
    `${vehicle.brand} ${vehicle.model} ${vehicle.engine}`.toLowerCase()
  const isFiesta14Tdci =
    identity.includes('ford') &&
    identity.includes('fiesta') &&
    /1[.,]4.*tdci|tdci.*1[.,]4/.test(identity)
  const fiestaOverrides: Record<
    string,
    Partial<Pick<MaintenanceTemplate, 'intervalKm' | 'intervalMonths'>>
  > = {
    service: { intervalKm: 20000, intervalMonths: 12 },
    'engine-oil': { intervalKm: 20000, intervalMonths: 12 },
    'oil-filter': { intervalKm: 20000, intervalMonths: 12 },
    'cabin-filter': { intervalKm: 20000, intervalMonths: 12 },
    'air-filter': { intervalMonths: 36 },
    'brake-fluid': { intervalMonths: 24 },
    'timing-belt': { intervalKm: 200000, intervalMonths: 120 },
    'accessory-belt': { intervalMonths: 120 },
    coolant: { intervalMonths: 120 },
  }

  return MAINTENANCE_TEMPLATES.filter((template) => {
    if (!template.appliesTo || template.appliesTo === 'all') return true
    if (template.appliesTo === 'thermal') return powertrain !== 'electric'
    return template.appliesTo === powertrain
  }).map((template) =>
    isFiesta14Tdci
      ? { ...template, ...fiestaOverrides[template.id] }
      : template,
  )
}

export function getInterventions(userId: string, vehicleId?: string) {
  const interventions = readInterventions(userId)
  return interventions
    .filter((item) => !vehicleId || item.vehicleId === vehicleId)
    .sort((a, b) => b.performedAt.localeCompare(a.performedAt))
}

export function createIntervention(userId: string, draft: InterventionDraft) {
  const item: Intervention = {
    ...draft,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
  }
  const next = [item, ...readInterventions(userId)]
  writeInterventions(userId, next)
  return getInterventions(userId, draft.vehicleId)
}

export function updateIntervention(
  userId: string,
  id: string,
  draft: InterventionDraft,
) {
  const next = readInterventions(userId).map((item) =>
    item.id === id ? { ...item, ...draft } : item,
  )
  writeInterventions(userId, next)
  return getInterventions(userId, draft.vehicleId)
}

export function deleteIntervention(
  userId: string,
  id: string,
  vehicleId: string,
) {
  writeInterventions(
    userId,
    readInterventions(userId).filter((item) => item.id !== id),
  )
  return getInterventions(userId, vehicleId)
}

export function suggestedNextDue(
  template: MaintenanceTemplate,
  performedAt: string,
  mileage: number,
) {
  return {
    nextDueDate: template.intervalMonths
      ? addMonths(performedAt, template.intervalMonths)
      : undefined,
    nextDueMileage: template.intervalKm
      ? mileage + template.intervalKm
      : undefined,
  }
}

export function buildMaintenanceReminders(
  vehicle: Vehicle,
  interventions: Intervention[],
): MaintenanceReminder[] {
  const today = new Date()
  const soonDate = new Date(today)
  soonDate.setDate(soonDate.getDate() + SOON_DAYS)

  return getMaintenanceTemplates(vehicle)
    .map((template) => {
      const latest = interventions.find(
        (item) => item.templateId === template.id,
      )
      if (!latest) return { template, status: 'unknown' as const }

      const suggested = suggestedNextDue(
        template,
        latest.performedAt,
        latest.mileage,
      )
      const dueDate = latest.nextDueDate || suggested.nextDueDate
      const dueMileage = latest.nextDueMileage || suggested.nextDueMileage
      const dateOverdue = dueDate
        ? new Date(`${dueDate}T23:59:59`) < today
        : false
      const kmOverdue = dueMileage ? vehicle.mileage >= dueMileage : false
      const dateSoon = dueDate
        ? new Date(`${dueDate}T23:59:59`) <= soonDate
        : false
      const kmSoon = dueMileage
        ? dueMileage - vehicle.mileage <= SOON_KM
        : false
      const status: ReminderStatus =
        dateOverdue || kmOverdue
          ? 'overdue'
          : dateSoon || kmSoon
            ? 'soon'
            : dueDate || dueMileage
              ? 'upcoming'
              : 'unknown'

      return { template, latest, dueDate, dueMileage, status }
    })
    .sort((a, b) => {
      const priority: Record<ReminderStatus, number> = {
        overdue: 0,
        soon: 1,
        upcoming: 2,
        unknown: 3,
      }
      return priority[a.status] - priority[b.status]
    })
}

export function formatDate(dateString: string) {
  return new Intl.DateTimeFormat('fr-FR', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(new Date(`${dateString}T12:00:00`))
}
