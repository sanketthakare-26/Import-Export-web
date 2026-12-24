import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'

const USERS_KEY = 'gat.users'
const SESSION_KEY = 'gat.session'
const AuthContext = createContext(null)

function readJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

export function AuthProvider({ children }) {
  const [users, setUsers] = useState(() => readJSON(USERS_KEY, []))
  const [user, setUser] = useState(() => readJSON(SESSION_KEY, null))

  useEffect(() => {
    try {
      localStorage.setItem(USERS_KEY, JSON.stringify(users))
    } catch {
      // ignore
    }
  }, [users])

  useEffect(() => {
    try {
      if (user) localStorage.setItem(SESSION_KEY, JSON.stringify(user))
      else localStorage.removeItem(SESSION_KEY)
    } catch {
      // ignore
    }
  }, [user])

  const login = useCallback(
    (email, password) => {
      const found = users.find(
        (u) => u.email.toLowerCase() === String(email).trim().toLowerCase() && u.password === password,
      )
      if (!found) return { ok: false, reason: 'invalid' }
      const { password: _pw, ...safeUser } = found
      setUser(safeUser)
      return { ok: true, user: safeUser }
    },
    [users],
  )

  const register = useCallback(
    (data) => {
      const email = String(data.email).trim().toLowerCase()
      if (users.some((u) => u.email.toLowerCase() === email)) return { ok: false, reason: 'exists' }
      const newUser = {
        id: `u_${Date.now()}`,
        name: String(data.name).trim(),
        email,
        password: data.password,
        role: data.role,
        country: String(data.country).trim(),
        company: String(data.company || '').trim(),
        joined: new Date().toISOString(),
      }
      setUsers((prev) => [...prev, newUser])
      const { password: _pw, ...safeUser } = newUser
      setUser(safeUser)
      return { ok: true, user: safeUser }
    },
    [users],
  )

  const logout = useCallback(() => setUser(null), [])

  const value = useMemo(
    () => ({ user, login, register, logout, isAuthenticated: Boolean(user) }),
    [user, login, register, logout],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
