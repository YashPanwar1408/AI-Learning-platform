import type { LucideIcon } from 'lucide-react'
import { BarChart3, BookOpen, CreditCard, FileText, LayoutDashboard, Share2, TestTube2, User } from 'lucide-react'

export type NavItem = {
	label: string
	to: string
	icon: LucideIcon
}

export const navItems: readonly NavItem[] = [
	{ label: 'Dashboard', to: '/dashboard', icon: LayoutDashboard },
	{ label: 'Analytics', to: '/analytics', icon: BarChart3 },
	{ label: 'Documents', to: '/documents', icon: FileText },
	{ label: 'Courses', to: '/courses', icon: BookOpen },
	{ label: 'Knowledge Graph', to: '/knowledge-graph', icon: Share2 },
	{ label: 'Practice Lab', to: '/practice-lab', icon: TestTube2 },
	{ label: 'Pricing', to: '/pricing', icon: CreditCard },
	{ label: 'Profile', to: '/profile', icon: User },
] as const

export function getTitleFromPath(pathname: string): string {
	const match = navItems.find((item) => item.to === pathname)
	if (match) return match.label
	if (pathname.startsWith('/documents/')) return 'Document'
	return 'Dashboard'
}
