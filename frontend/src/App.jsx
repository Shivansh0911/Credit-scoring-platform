import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import useStore from './store/useStore'
import Layout from './components/layout/Layout'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import ScoreApplicant from './pages/ScoreApplicant'
import ScoreResult from './pages/ScoreResult'
import ApplicantHistory from './pages/ApplicantHistory'
import ApplicantDetail from './pages/ApplicantDetail'

function ProtectedRoute({ children }) {
  const isAuthenticated = useStore((s) => s.isAuthenticated)
  if (!isAuthenticated) return <Navigate to="/login" replace />
  return <Layout>{children}</Layout>
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route
          path="/dashboard"
          element={<ProtectedRoute><Dashboard /></ProtectedRoute>}
        />
        <Route
          path="/score"
          element={<ProtectedRoute><ScoreApplicant /></ProtectedRoute>}
        />
        <Route
          path="/score/result"
          element={<ProtectedRoute><ScoreResult /></ProtectedRoute>}
        />
        <Route
          path="/applicants"
          element={<ProtectedRoute><ApplicantHistory /></ProtectedRoute>}
        />
        <Route
          path="/applicants/:id"
          element={<ProtectedRoute><ApplicantDetail /></ProtectedRoute>}
        />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
