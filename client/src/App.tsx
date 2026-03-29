import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'

import { AppLayout } from '@/components/layout/AppLayout'
import LoginPage from '@/pages/Login'
import RegisterPage from '@/pages/Register'
import AnalyticsPage from '@/pages/Analytics'
import CoursesPage from '@/pages/Courses.tsx'
import CourseDetailPage from '@/pages/CourseDetail'
import DashboardPage from '@/pages/Dashboard'
import DocumentsPage from '@/pages/Documents'
import KnowledgeGraphPage from '@/pages/KnowledgeGraph'
import PracticeLabPage from './pages/PracticeLab'
import DocumentWorkspacePage from './pages/DocumentWorkspace'
import ProfilePage from '@/pages/Profile'
import PricingPage from '@/pages/Pricing'
import { RequireAuth } from '@/routes/RequireAuth'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route
          element={
            <RequireAuth>
              <AppLayout />
            </RequireAuth>
          }
        >
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<DashboardPage />} />
          <Route path="documents" element={<DocumentsPage />} />
          <Route path="courses" element={<CoursesPage />} />
          <Route path="courses/:id" element={<CourseDetailPage />} />
          <Route path="knowledge-graph" element={<KnowledgeGraphPage />} />
          <Route path="practice-lab" element={<PracticeLabPage />} />
          <Route path="documents/:id" element={<DocumentWorkspacePage />} />
          <Route path="pricing" element={<PricingPage />} />
          <Route path="profile" element={<ProfilePage />} />
          <Route path="chat" element={<Navigate to="/documents" replace />} />
          <Route path="quiz" element={<Navigate to="/documents" replace />} />
          <Route path="flashcards" element={<Navigate to="/documents" replace />} />
          <Route path="analytics" element={<AnalyticsPage />} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
