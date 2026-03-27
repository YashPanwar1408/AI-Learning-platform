export type AuthUser = {
	id: string
	name: string
	email: string
}

export type AuthState = {
	token: string
	user: AuthUser
}

const STORAGE_KEY = 'alp_auth'

export function loadAuthState(): AuthState | null {
	try {
		const raw = localStorage.getItem(STORAGE_KEY)
		if (!raw) return null
		const parsed = JSON.parse(raw) as Partial<AuthState>
		if (!parsed?.token || !parsed?.user) return null
		if (typeof parsed.token !== 'string') return null
		if (
			typeof parsed.user !== 'object' ||
			!parsed.user ||
			typeof (parsed.user as AuthUser).id !== 'string' ||
			typeof (parsed.user as AuthUser).email !== 'string' ||
			typeof (parsed.user as AuthUser).name !== 'string'
		)
			return null
		return { token: parsed.token, user: parsed.user as AuthUser }
	} catch {
		return null
	}
}

export function saveAuthState(state: AuthState): void {
	localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
}

export function clearAuthState(): void {
	localStorage.removeItem(STORAGE_KEY)
}
