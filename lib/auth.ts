"use client"

export interface User {
  id: string
  email: string
  name: string
  password: string
  createdAt: string
}

export interface HistoryItem {
  id: string
  userId: string
  tool: string
  fileName: string
  fileUrl: string
  status: string
  createdAt: string
}

// LocalStorage keys
const USERS_KEY = "pdf_tools_users"
const CURRENT_USER_KEY = "pdf_tools_current_user"
const HISTORY_KEY = "pdf_tools_history"

// Helper functions for localStorage
export function getUsers(): User[] {
  if (typeof window === "undefined") return []
  const users = localStorage.getItem(USERS_KEY)
  return users ? JSON.parse(users) : []
}

export function saveUsers(users: User[]) {
  if (typeof window === "undefined") return
  localStorage.setItem(USERS_KEY, JSON.stringify(users))
}

export function getCurrentUser(): User | null {
  if (typeof window === "undefined") return null
  const user = localStorage.getItem(CURRENT_USER_KEY)
  return user ? JSON.parse(user) : null
}

export function setCurrentUser(user: User | null) {
  if (typeof window === "undefined") return
  if (user) {
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user))
  } else {
    localStorage.removeItem(CURRENT_USER_KEY)
  }
}

export function getHistory(): HistoryItem[] {
  if (typeof window === "undefined") return []
  const history = localStorage.getItem(HISTORY_KEY)
  return history ? JSON.parse(history) : []
}

export function saveHistory(history: HistoryItem[]) {
  if (typeof window === "undefined") return
  localStorage.setItem(HISTORY_KEY, JSON.stringify(history))
}

export function addToHistory(item: Omit<HistoryItem, "id" | "createdAt">) {
  const history = getHistory()
  const newItem: HistoryItem = {
    ...item,
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
  }
  history.unshift(newItem)
  saveHistory(history)
  return newItem
}

export function deleteHistoryItem(id: string) {
  const history = getHistory()
  const filtered = history.filter((item) => item.id !== id)
  saveHistory(filtered)
}

// Simple password hashing (in production, this would be done server-side)
export function hashPassword(password: string): string {
  // Simple hash for demo - in production use proper server-side hashing
  return btoa(password)
}

export function verifyPassword(password: string, hashedPassword: string): boolean {
  return btoa(password) === hashedPassword
}

// Server-side stub functions (not used in localStorage mode but imported by some routes)
export async function verifyToken(token: string) {
  return null
}

export async function getSession() {
  return null
}

export async function removeAuthCookie() {
  return
}
