export type Session = {
  id: string
  name: string
  email: string
}

type StoredUser = Session & {
  passwordHash: string
  salt: string
}

const USERS_KEY = 'kilomz.users'
const SESSION_KEY = 'kilomz.session'

function readJson<T>(key: string, fallback: T): T {
  try {
    const value = localStorage.getItem(key)
    return value ? (JSON.parse(value) as T) : fallback
  } catch {
    return fallback
  }
}

function getUsers(): StoredUser[] {
  return readJson<StoredUser[]>(USERS_KEY, [])
}

function createSalt() {
  const bytes = crypto.getRandomValues(new Uint8Array(16))
  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join(
    '',
  )
}

async function hashPassword(password: string, salt: string) {
  const data = new TextEncoder().encode(`${salt}:${password}`)
  const digest = await crypto.subtle.digest('SHA-256', data)

  return Array.from(new Uint8Array(digest), (byte) =>
    byte.toString(16).padStart(2, '0'),
  ).join('')
}

function saveSession(user: StoredUser): Session {
  const session = { id: user.id, name: user.name, email: user.email }
  localStorage.setItem(SESSION_KEY, JSON.stringify(session))
  return session
}

export function getSession(): Session | null {
  return readJson<Session | null>(SESSION_KEY, null)
}

export async function register(
  name: string,
  email: string,
  password: string,
): Promise<Session> {
  const normalizedEmail = email.trim().toLowerCase()
  const users = getUsers()

  if (users.some((user) => user.email === normalizedEmail)) {
    throw new Error('Un compte existe déjà avec cette adresse e-mail.')
  }

  const salt = createSalt()
  const user: StoredUser = {
    id: crypto.randomUUID(),
    name: name.trim(),
    email: normalizedEmail,
    passwordHash: await hashPassword(password, salt),
    salt,
  }

  localStorage.setItem(USERS_KEY, JSON.stringify([...users, user]))
  return saveSession(user)
}

export async function login(email: string, password: string): Promise<Session> {
  const normalizedEmail = email.trim().toLowerCase()
  const user = getUsers().find(
    (candidate) => candidate.email === normalizedEmail,
  )

  if (!user) {
    throw new Error('Adresse e-mail ou mot de passe incorrect.')
  }

  const passwordHash = await hashPassword(password, user.salt)

  if (passwordHash !== user.passwordHash) {
    throw new Error('Adresse e-mail ou mot de passe incorrect.')
  }

  return saveSession(user)
}

export function logout() {
  localStorage.removeItem(SESSION_KEY)
}
