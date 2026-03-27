import React, { createContext, useContext, useMemo, useState } from 'react'

import { api } from '@/lib/api'
import { clearAuthState, loadAuthState, saveAuthState } from '@/lib/authStorage'
import type { AuthState, AuthUser } from '@/lib/authStorage'

type AuthContextValue = {
	user: AuthUser | null
	token: string | null
	isAuthenticated: boolean
	login: (email: string, password: string) => Promise<void>
	register: (name: string, email: string, password: string) => Promise<void>
	logout: () => void
}

const AuthContext = createContext<AuthContextValue | null>(null)

function normalizeAuthResponse(data: unknown): AuthState {
	const obj = data as { token?: unknown; user?: unknown }
	if (!obj?.token || typeof obj.token !== 'string') {
		throw new Error('Invalid auth response')
	}
	const user = obj.user as Partial<AuthUser>
	if (!user || typeof user !== 'object') throw new Error('Invalid auth response')
	if (typeof user.id !== 'string' || typeof user.name !== 'string' || typeof user.email !== 'string') {
		throw new Error('Invalid auth response')
	}
	return { token: obj.token, user: user as AuthUser }
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
	const initial = typeof window !== 'undefined' ? loadAuthState() : null
	const [auth, setAuth] = useState<AuthState | null>(initial)

	const value = useMemo<AuthContextValue>(() => {
		return {
			user: auth?.user ?? null,
			token: auth?.token ?? null,
			isAuthenticated: Boolean(auth?.token),
			async login(email: string, password: string) {
				const res = await api.post('/api/auth/login', { email, password })
				const next = normalizeAuthResponse(res.data)
				saveAuthState(next)
				setAuth(next)
			},
			async register(name: string, email: string, password: string) {
				const res = await api.post('/api/auth/register', { name, email, password })
				const next = normalizeAuthResponse(res.data)
				saveAuthState(next)
				setAuth(next)
			},
			logout() {
				clearAuthState()
				setAuth(null)
			},
		}
	}, [auth])

	return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth(): AuthContextValue {
	const ctx = useContext(AuthContext)
	if (!ctx) throw new Error('useAuth must be used within AuthProvider')
	return ctx
}
