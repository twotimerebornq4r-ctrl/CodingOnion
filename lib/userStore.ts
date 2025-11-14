import { promises as fs } from 'fs'
import path from 'path'

const USERS_FILE_PATH = path.join(process.cwd(), 'data', 'users.json')

export type StoredUser = {
  id: string
  name: string
  email: string
  passwordHash: string
  role: '멘토' | '멘티'
  image: string | null
  createdAt: string
}

async function ensureUsersFile() {
  try {
    await fs.access(USERS_FILE_PATH)
  } catch {
    await fs.mkdir(path.dirname(USERS_FILE_PATH), { recursive: true })
    await fs.writeFile(USERS_FILE_PATH, '[]', 'utf-8')
  }
}

export async function getUsers(): Promise<StoredUser[]> {
  await ensureUsersFile()
  const data = await fs.readFile(USERS_FILE_PATH, 'utf-8')
  try {
    const parsed = JSON.parse(data)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export async function findUserByEmail(email: string): Promise<StoredUser | undefined> {
  const users = await getUsers()
  return users.find(user => user.email.toLowerCase() === email.toLowerCase())
}

export async function saveUser(newUser: StoredUser) {
  const users = await getUsers()
  users.push(newUser)
  await fs.writeFile(USERS_FILE_PATH, JSON.stringify(users, null, 2), 'utf-8')
}

