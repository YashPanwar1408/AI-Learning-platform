import { BookOpen, Brain, FileUp, GitBranch, Sparkles } from 'lucide-react'
import { useCallback, useEffect, useMemo, useState } from 'react'

import {
	Card,
	CardContent,
	CardDescription,
	CardFooter,
	CardHeader,
	CardTitle,
} from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { api } from '@/lib/api'
import { onAnalyticsInvalidated } from '@/lib/analyticsEvents'

export default function DashboardPage() {
	const userName = 'Yash'

	type ActivityItem = {
		_id?: string
		type?: string
		label?: string
		createdAt?: string
	}

	const [activityItems, setActivityItems] = useState<ActivityItem[]>([])
	const [activityLoading, setActivityLoading] = useState(false)
	const [activityError, setActivityError] = useState<string | null>(null)

	const lastOpened = (() => {
		try {
			const raw = localStorage.getItem('alp_last_opened_document')
			if (!raw) return null
			const parsed = JSON.parse(raw)
			if (!parsed?.id || !parsed?.title) return null
			return parsed
		} catch {
			return null
		}
	})()

	const continueLearning = lastOpened
		? {
				title: lastOpened.title,
				progressPct: 70,
				to: `/documents/${lastOpened.id}`,
		  }
		: null

	const refreshActivity = useCallback(async () => {
		setActivityError(null)
		setActivityLoading(true)
		try {
			const res = await api.get('/api/activity/recent?limit=6')
			const items = (res.data as { items?: ActivityItem[] })?.items
			setActivityItems(Array.isArray(items) ? items : [])
		} catch (e) {
			const anyErr = e as { response?: { data?: { message?: unknown } } }
			const msg = anyErr?.response?.data?.message
			setActivityError(typeof msg === 'string' && msg.trim() ? msg : 'Failed to load activity')
			setActivityItems([])
		} finally {
			setActivityLoading(false)
		}
	}, [])

	useEffect(() => {
		refreshActivity()
	}, [refreshActivity])

	useEffect(() => {
		return onAnalyticsInvalidated(() => {
			refreshActivity()
		})
	}, [refreshActivity])

	const activity = useMemo(() => {
		return activityItems
			.map((x) => (typeof x?.label === 'string' ? x.label.trim() : ''))
			.filter(Boolean)
	}, [activityItems])

	const quickActions = [
		{ label: 'Upload PDF', to: '/documents', icon: FileUp },
		{ label: 'Generate Course', to: '/courses', icon: Brain },
		{ label: 'Knowledge Graph', to: '/knowledge-graph', icon: GitBranch },
		{ label: 'Practice Lab', to: '/practice-lab', icon: Sparkles },
	] as const

	return (
		<section className="space-y-6">
			{/* HERO */}
			<div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-white via-indigo-50 to-white p-6 shadow-lg ring-1 ring-slate-200 dark:from-slate-950 dark:via-emerald-950/40 dark:to-slate-950 dark:ring-slate-800">
				<div className="relative z-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
					<div className="space-y-2">
						<p className="text-sm font-medium text-slate-600 dark:text-slate-300">AI Learning Platform</p>
						<h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-3xl">
							Hey {userName} <span aria-hidden>👋</span>
						</h1>
						<p className="text-sm text-slate-600 dark:text-slate-300">Ready to level up today?</p>
						<p className="max-w-xl text-sm text-slate-600 dark:text-slate-300">
							Upload documents, generate smart notes, quizzes, and flashcards, and track your progress — all in one focused workspace.
						</p>
					</div>
					<div className="flex flex-col gap-3 sm:flex-row">
						<a
							href={continueLearning?.to ?? '/documents'}
							className="inline-flex h-10 items-center justify-center rounded-2xl bg-indigo-500 px-5 text-sm font-semibold text-white shadow-md transition-all duration-300 hover:bg-indigo-600 hover:shadow-lg active:translate-y-px dark:bg-emerald-500 dark:text-slate-900 dark:hover:bg-emerald-400"
						>
							Continue Learning
						</a>
						<a
							href="/documents"
							className="inline-flex h-10 items-center justify-center rounded-2xl border border-slate-200 bg-white px-5 text-sm font-semibold text-slate-900 shadow-sm transition-all duration-300 hover:bg-slate-50 hover:shadow-md active:translate-y-px dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
						>
							Upload Document
						</a>
					</div>
				</div>

				{/* Decorative blur */}
				<div aria-hidden className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-indigo-500/20 blur-3xl dark:bg-emerald-500/20" />
				<div aria-hidden className="pointer-events-none absolute -bottom-16 -left-14 h-52 w-52 rounded-full bg-slate-900/5 blur-3xl dark:bg-slate-50/10" />
			</div>

			<div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
				{/* Left column */}
				<div className="space-y-6 lg:col-span-2">
					{/* Continue learning */}
					<Card className="rounded-2xl bg-white shadow-md ring-1 ring-slate-200 dark:bg-slate-800 dark:ring-slate-700">
						<CardHeader className="pb-0">
							<CardTitle className="text-slate-900 dark:text-slate-100">Continue learning</CardTitle>
							<CardDescription>Pick up where you left off.</CardDescription>
						</CardHeader>
						<CardContent className="space-y-4">
							{continueLearning ? (
								<div className="space-y-2">
									<div className="flex items-start justify-between gap-4">
										<div className="min-w-0">
											<p className="text-sm font-semibold text-slate-900 dark:text-slate-100 truncate">{continueLearning.title}</p>
											<p className="mt-1 text-sm text-slate-500 dark:text-slate-300">Last opened document</p>
										</div>
										<a
											href={continueLearning.to}
											className="inline-flex h-8 items-center justify-center rounded-2xl bg-indigo-500 px-4 text-xs font-semibold text-white shadow-sm transition-all duration-300 hover:bg-indigo-600 hover:shadow-md active:translate-y-px dark:bg-emerald-500 dark:text-slate-900 dark:hover:bg-emerald-400"
										>
											Resume
										</a>
									</div>
									<div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-300">
										<span>Progress</span>
										<span>{continueLearning.progressPct}%</span>
									</div>
									<Progress value={continueLearning.progressPct} />
								</div>
							) : (
								<div className="flex items-start justify-between gap-4 rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-200 dark:bg-slate-900/40 dark:ring-slate-700">
									<div>
										<p className="text-sm font-semibold text-slate-900 dark:text-slate-100">No document yet</p>
										<p className="mt-1 text-sm text-slate-500 dark:text-slate-300">Upload a PDF to generate quizzes, flashcards, and notes.</p>
									</div>
									<a
										href="/documents"
										className="inline-flex h-8 items-center justify-center rounded-2xl bg-indigo-500 px-4 text-xs font-semibold text-white shadow-sm transition-all duration-300 hover:bg-indigo-600 hover:shadow-md active:translate-y-px dark:bg-emerald-500 dark:text-slate-900 dark:hover:bg-emerald-400"
									>
										Upload
									</a>
								</div>
							)}
						</CardContent>
					</Card>

					{/* Quick actions */}
					<Card className="rounded-2xl bg-white shadow-sm ring-1 ring-slate-200 dark:bg-slate-800 dark:ring-slate-700">
						<CardHeader>
							<CardTitle className="text-slate-900 dark:text-slate-100">Quick actions</CardTitle>
							<CardDescription>Jump back into your learning workflow.</CardDescription>
						</CardHeader>
						<CardContent>
							<div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
								{quickActions.map((a) => {
									const Icon = a.icon
									return (
										<a
											key={a.label}
											href={a.to}
											className="group rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl dark:bg-slate-800 dark:ring-slate-700"
									>
											<div className="flex items-start gap-4">
												<div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-100 text-slate-900 ring-1 ring-slate-200 dark:bg-slate-900 dark:text-slate-100 dark:ring-slate-700">
													<Icon size={18} />
												</div>
												<div className="min-w-0">
													<p className="font-semibold text-slate-900 dark:text-slate-100">{a.label}</p>
													<p className="mt-1 text-sm text-slate-500 dark:text-slate-300">Open</p>
												</div>
											</div>
									</a>
									)
								})}
							</div>
						</CardContent>
					</Card>
				</div>

				{/* Right column */}
				<div className="space-y-6">
					{/* Streak */}
					<div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-700">
						<div className="flex items-center gap-4">
							<div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-700 ring-1 ring-indigo-100 dark:bg-emerald-500/15 dark:text-emerald-300 dark:ring-emerald-500/20">
								<span className="text-lg" aria-hidden>
									🔥
								</span>
							</div>
							<div>
								<p className="text-sm font-semibold text-slate-900 dark:text-slate-100">3 day streak</p>
								<p className="mt-1 text-sm text-slate-600 dark:text-slate-300">Keep going — consistency compounds.</p>
							</div>
						</div>
					</div>

					{/* Recent activity */}
					<Card className="rounded-2xl bg-white shadow-sm ring-1 ring-slate-200 dark:bg-slate-800 dark:ring-slate-700">
						<CardHeader>
							<CardTitle className="text-slate-900 dark:text-slate-100">Recent activity</CardTitle>
							<CardDescription>Your latest learning actions.</CardDescription>
						</CardHeader>
						<CardContent>
							{activityError ? <p className="text-sm text-red-600 dark:text-red-300">{activityError}</p> : null}
							{activityLoading ? (
								<p className="text-sm text-slate-500 dark:text-slate-300">Loading…</p>
							) : activity.length ? (
								<ul className="space-y-3">
									{activity.map((item) => (
										<li key={item} className="flex items-start gap-3">
											<span className="mt-2 h-2 w-2 rounded-full bg-indigo-500 dark:bg-emerald-500" aria-hidden />
											<span className="text-sm text-slate-700 dark:text-slate-200">{item}</span>
										</li>
									))}
								</ul>
							) : (
								<p className="text-sm text-slate-500 dark:text-slate-300">No activity yet. Upload a document to get started.</p>
							)}
						</CardContent>
						<CardFooter className="justify-between">
							<div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-300">
								<BookOpen size={14} />
								<span>Small steps every day</span>
							</div>
							<a
								href="/analytics"
								className="inline-flex h-8 items-center justify-center rounded-2xl px-3 text-xs font-semibold text-slate-700 transition-all duration-300 hover:bg-slate-100 active:translate-y-px dark:text-slate-200 dark:hover:bg-slate-700"
							>
								View analytics
							</a>
						</CardFooter>
					</Card>
				</div>
			</div>
		</section>
	)
}