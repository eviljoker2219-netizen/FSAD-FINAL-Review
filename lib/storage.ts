"use client"

import type { Achievement, User, UserRole } from "./types"
import { DEMO_ACHIEVEMENTS, DEMO_USERS } from "./types"

const ACHIEVEMENTS_KEY = "eduportal_achievements"
const AUTH_KEY = "eduportal_auth"
const USERS_KEY = "eduportal_users"

function isBrowser(): boolean {
  return typeof window !== "undefined"
}

// -- Users Storage --

export function getUsers(): User[] {
  if (!isBrowser()) return []
  try {
    const raw = localStorage.getItem(USERS_KEY)
    if (!raw) {
      localStorage.setItem(USERS_KEY, JSON.stringify(DEMO_USERS))
      return DEMO_USERS
    }
    return JSON.parse(raw)
  } catch {
    return []
  }
}

export function getUsersByRole(role: UserRole): User[] {
  return getUsers().filter((u) => u.role === role)
}

export function getUserById(id: string): User | undefined {
  return getUsers().find((u) => u.id === id)
}

export function saveUser(user: User): void {
  if (!isBrowser()) return
  const all = getUsers()
  const idx = all.findIndex((u) => u.id === user.id)
  if (idx >= 0) {
    all[idx] = user
  } else {
    all.push(user)
  }
  localStorage.setItem(USERS_KEY, JSON.stringify(all))
}

export function deleteUser(id: string): void {
  if (!isBrowser()) return
  const all = getUsers().filter((u) => u.id !== id)
  localStorage.setItem(USERS_KEY, JSON.stringify(all))
}

export function getStudentsForParent(parentId: string): User[] {
  const parent = getUserById(parentId)
  if (!parent || !parent.childrenIds) return []
  return parent.childrenIds
    .map((cid) => getUserById(cid))
    .filter((u): u is User => !!u)
}

export function getStudentsForTeacher(): User[] {
  return getUsersByRole("student")
}

// -- Achievements Storage --

export function getAchievements(studentId?: string): Achievement[] {
  if (!isBrowser()) return []
  try {
    const raw = localStorage.getItem(ACHIEVEMENTS_KEY)
    if (!raw) {
      localStorage.setItem(ACHIEVEMENTS_KEY, JSON.stringify(DEMO_ACHIEVEMENTS))
      return studentId
        ? DEMO_ACHIEVEMENTS.filter((a) => a.studentId === studentId)
        : DEMO_ACHIEVEMENTS
    }
    const achievements: Achievement[] = JSON.parse(raw)
    return studentId ? achievements.filter((a) => a.studentId === studentId) : achievements
  } catch {
    return []
  }
}

export function getAchievementById(id: string): Achievement | undefined {
  const all = getAchievements()
  return all.find((a) => a.id === id)
}

export function saveAchievement(achievement: Achievement): void {
  if (!isBrowser()) return
  const all = getAchievements()
  const idx = all.findIndex((a) => a.id === achievement.id)
  if (idx >= 0) {
    all[idx] = achievement
  } else {
    all.push(achievement)
  }
  localStorage.setItem(ACHIEVEMENTS_KEY, JSON.stringify(all))
}

export function deleteAchievement(id: string): void {
  if (!isBrowser()) return
  const all = getAchievements().filter((a) => a.id !== id)
  localStorage.setItem(ACHIEVEMENTS_KEY, JSON.stringify(all))
}

// -- Auth Storage --

export function getStoredUser(): User | null {
  if (!isBrowser()) return null
  try {
    const raw = localStorage.getItem(AUTH_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export function setStoredUser(user: User): void {
  if (!isBrowser()) return
  localStorage.setItem(AUTH_KEY, JSON.stringify(user))
}

export function clearStoredUser(): void {
  if (!isBrowser()) return
  localStorage.removeItem(AUTH_KEY)
}

export function authenticateUser(email: string, password: string): User | null {
  const users = getUsers()
  return users.find((u) => u.email === email && u.password === password) ?? null
}

export function registerUser(userData: {
  name: string
  email: string
  password: string
  role: UserRole
}): { success: boolean; error?: string; user?: User } {
  const existing = getUsers()
  if (existing.some((u) => u.email === userData.email)) {
    return { success: false, error: "An account with this email already exists." }
  }

  const newUser: User = {
    id: `${userData.role}-${Date.now()}`,
    name: userData.name,
    email: userData.email,
    role: userData.role,
    password: userData.password,
  }

  saveUser(newUser)
  return { success: true, user: newUser }
}
