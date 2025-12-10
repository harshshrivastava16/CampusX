import React from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { useUser } from './contexts/UserContext'
import Layout from './components/Layout'
import LandingPage from './pages/LandingPage'
import LeaderboardPage from './pages/LeaderboardPage'
import ResourceBookingPage from './pages/ResourceBookingPage'
import SponsorsPage from './pages/SponsorsPage'
import AnnouncementsPage from './pages/AnnouncementsPage'
import EventsPage from './pages/EventsPage'
import EventDetailsPage from './pages/EventDetailsPage'
import SocietyPage from './pages/SocietyPage'
import ExplorePage from './pages/ExplorePage'
import ProfilePage from './pages/ProfilePage'
import AdminDashboard from './pages/SuperAdminDashboard'
import LoginPage from './pages/LoginPage'
import SignUpPage from './pages/SignUpPage'
import PasswordResetPage from './pages/PasswordResetPage'
import RedemptionCenterPage from './pages/RedemptionCenterPage'
import VolunteerManagementPage from './pages/VolunteerManagementPage'
import MedicinesPage from './pages/MedicinesPage'
import AboutUsPage from './pages/AboutUsPage'
import ChatPage from './pages/ChatPage'
import ForumPage from './pages/ForumPage'
import HelpSupportPage from './pages/HelpSupportPage'
import NotificationsSettingsPage from './pages/NotificationsSettingsPage'
import EventsCalendarPage from './pages/EventsCalendarPage'
import EventFeedbackPage from './pages/EventFeedbackPage'
import VirtualEventDetailsPage from './pages/VirtualEventDetailsPage'
import CreateEventPage from './pages/CreateEventPage'
import PrivacyPolicyPage from './pages/PrivacyPolicyPage'

// Protected Route Component
const ProtectedRoute = ({ children, allowedRoles = [] }) => {
  const { user, loading } = useUser()

  if (loading) {
    return <div className="flex justify-center items-center h-screen">Loading...</div>
  }

  if (!user) {
    return <Navigate to="/login" replace />
  }

  // If specific roles are required and user doesn't have the right role
  if (allowedRoles.length > 0 && !allowedRoles.includes(user.role)) {
    return <Navigate to="/leaderboard" replace />
  }

  return children
}

// Public Route Component (redirects to dashboard if logged in)
const PublicRoute = ({ children }) => {
  const { user, loading } = useUser()

  if (loading) {
    return <div className="flex justify-center items-center h-screen">Loading...</div>
  }

  if (user) {
    // Redirect based on role - only Admin goes to admin dashboard
    if (user.role === 'Admin') {
      return <Navigate to="/admin" replace />
    }
    return <Navigate to="/leaderboard" replace />
  }

  return children
}

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          {/* Public routes */}
          <Route path="/" element={<PublicRoute><LandingPage /></PublicRoute>} />
          <Route path="/login" element={<PublicRoute><LoginPage /></PublicRoute>} />
          <Route path="/signup" element={<PublicRoute><SignUpPage /></PublicRoute>} />
          <Route path="/reset-password" element={<PublicRoute><PasswordResetPage /></PublicRoute>} />
          <Route path="/about" element={<AboutUsPage />} />
          <Route path="/privacy" element={<PrivacyPolicyPage />} />

          {/* Protected routes with layout */}
          <Route path="/leaderboard" element={<ProtectedRoute><Layout><LeaderboardPage /></Layout></ProtectedRoute>} />
          <Route path="/resources" element={<ProtectedRoute allowedRoles={['Admin']}><Layout><ResourceBookingPage /></Layout></ProtectedRoute>} />
          <Route path="/sponsors" element={<ProtectedRoute allowedRoles={['Admin']}><Layout><SponsorsPage /></Layout></ProtectedRoute>} />
          <Route path="/announcements" element={<ProtectedRoute><Layout><AnnouncementsPage /></Layout></ProtectedRoute>} />
          <Route path="/events" element={<ProtectedRoute><Layout><EventsPage /></Layout></ProtectedRoute>} />
          <Route path="/events/create" element={<ProtectedRoute><Layout><CreateEventPage /></Layout></ProtectedRoute>} />
          <Route path="/events/:id" element={<ProtectedRoute><Layout><EventDetailsPage /></Layout></ProtectedRoute>} />
          <Route path="/societies" element={<ProtectedRoute><Layout><SocietyPage /></Layout></ProtectedRoute>} />
          <Route path="/explore" element={<ProtectedRoute><Layout><ExplorePage /></Layout></ProtectedRoute>} />
          <Route path="/profile" element={<ProtectedRoute><Layout><ProfilePage /></Layout></ProtectedRoute>} />
          <Route path="/admin" element={<ProtectedRoute allowedRoles={['Admin']}><Layout><AdminDashboard /></Layout></ProtectedRoute>} />
          <Route path="/redemption" element={<ProtectedRoute allowedRoles={['Student']}><Layout><RedemptionCenterPage /></Layout></ProtectedRoute>} />
          <Route path="/volunteers" element={<ProtectedRoute allowedRoles={['Admin']}><Layout><VolunteerManagementPage /></Layout></ProtectedRoute>} />
          <Route path="/medicines" element={<ProtectedRoute allowedRoles={['Student']}><Layout><MedicinesPage /></Layout></ProtectedRoute>} />
          <Route path="/chat" element={<ProtectedRoute><Layout><ChatPage /></Layout></ProtectedRoute>} />
          <Route path="/forum" element={<ProtectedRoute><Layout><ForumPage /></Layout></ProtectedRoute>} />
          <Route path="/help" element={<ProtectedRoute><Layout><HelpSupportPage /></Layout></ProtectedRoute>} />
          <Route path="/notifications-settings" element={<ProtectedRoute><Layout><NotificationsSettingsPage /></Layout></ProtectedRoute>} />
          <Route path="/events-calendar" element={<ProtectedRoute><Layout><EventsCalendarPage /></Layout></ProtectedRoute>} />
          <Route path="/event-feedback" element={<ProtectedRoute><Layout><EventFeedbackPage /></Layout></ProtectedRoute>} />
          <Route path="/virtual-event-details" element={<ProtectedRoute><Layout><VirtualEventDetailsPage /></Layout></ProtectedRoute>} />
        </Routes>
      </div>
    </Router>
  )
}

export default App
