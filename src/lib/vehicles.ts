export type Vehicle = {
  id: string
  brand: string
  model: string
  year: number
  engine: string
  mileage: number
  registration: string
  color: string
  photo?: string
}

export type VehicleDraft = Omit<Vehicle, 'id'>

const MAX_FREE_VEHICLES = 1

function storageKey(userId: string) {
  return `kilomz.vehicles.${userId}`
}

function defaultVehicle(): Vehicle {
  return {
    id: crypto.randomUUID(),
    brand: 'Ford',
    model: 'Fiesta',
    year: 2009,
    engine: '1.4 TDCi',
    mileage: 148250,
    registration: '',
    color: 'Gris métallisé',
    photo: '',
  }
}

function writeVehicles(userId: string, vehicles: Vehicle[]) {
  localStorage.setItem(storageKey(userId), JSON.stringify(vehicles))
}

export function getVehicles(userId: string): Vehicle[] {
  const stored = localStorage.getItem(storageKey(userId))

  if (stored === null) {
    const initialVehicles = [defaultVehicle()]
    writeVehicles(userId, initialVehicles)
    return initialVehicles
  }

  try {
    return JSON.parse(stored) as Vehicle[]
  } catch {
    return []
  }
}

export function createVehicle(userId: string, draft: VehicleDraft): Vehicle[] {
  const vehicles = getVehicles(userId)

  if (vehicles.length >= MAX_FREE_VEHICLES) {
    throw new Error('L’offre gratuite est limitée à un véhicule.')
  }

  const nextVehicles = [...vehicles, { ...draft, id: crypto.randomUUID() }]
  writeVehicles(userId, nextVehicles)
  return nextVehicles
}

export function updateVehicle(
  userId: string,
  vehicleId: string,
  draft: VehicleDraft,
): Vehicle[] {
  const vehicles = getVehicles(userId)
  const nextVehicles = vehicles.map((vehicle) =>
    vehicle.id === vehicleId ? { ...draft, id: vehicleId } : vehicle,
  )
  writeVehicles(userId, nextVehicles)
  return nextVehicles
}

export function deleteVehicle(userId: string, vehicleId: string): Vehicle[] {
  const nextVehicles = getVehicles(userId).filter(
    (vehicle) => vehicle.id !== vehicleId,
  )
  writeVehicles(userId, nextVehicles)
  return nextVehicles
}

export function formatMileage(mileage: number) {
  return new Intl.NumberFormat('fr-FR').format(mileage)
}
