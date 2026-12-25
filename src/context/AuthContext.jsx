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
    (phoneOrEmail, password) => {
      const cleanedPhone = String(phoneOrEmail || '').replace(/\D/g, '')
      const cleanedEmail = String(phoneOrEmail || '').trim().toLowerCase()
      const found = users.find((u) => {
        if (cleanedPhone.length === 10 && u.phone === cleanedPhone) return true
        return u.email && u.email.toLowerCase() === cleanedEmail && u.password === password
      })
      if (!found) return { ok: false, reason: 'invalid' }
      const { password: _pw, ...safeUser } = found
      setUser(safeUser)
      return { ok: true, user: safeUser }
    },
    [users],
  )

  const register = useCallback(
    (data) => {
      const phone = String(data.phone || '').replace(/\D/g, '')
      if (phone && users.some((u) => (u.phone || '') === phone)) return { ok: false, reason: 'exists' }
      const newUser = {
        id: `u_${Date.now()}`,
        name: String(data.name).trim(),
        phone,
        email: String(data.email || '').trim().toLowerCase(),
        role: data.role || 'buyer',
        country: String(data.country).trim(),
        company: String(data.company || '').trim(),
        joined: new Date().toISOString(),
      }
      setUsers((prev) => [...prev, newUser])
      setUser(newUser)
      return { ok: true, user: newUser }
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
