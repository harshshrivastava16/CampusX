import React, { useState, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Navbar from './Navbar'
import Sidebar from './Sidebar'

const Layout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [isMobile, setIsMobile] = useState(false)
  const location = useLocation()

  // Routes eligible for sidebar
  const sidebarRoutes = [
    '/societies',
    '/admin',
    '/profile',
    '/events',
    '/announcements',
    '/resources',
    '/sponsors',
    '/volunteers',
    '/redemption',
    '/leaderboard',
    '/explore',
  ]

  // Routes without layout (landing + auth)
  const authRoutes = ['/login', '/signup', '/reset-password']
  const noLayoutRoutes = ['/', ...authRoutes]

  // Responsive check
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768)
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  // Should sidebar be available at all on this route?
  const sidebarAllowed = sidebarRoutes.some(route =>
    location.pathname.startsWith(route)
  )

  // Should layout be skipped entirely?
  const skipLayout = noLayoutRoutes.some(route =>
    location.pathname === route
  )

  if (skipLayout) {
    return <>{children}</>
  }

  return (
    <div className="min-h-screen bg-sand-fade">
      {/* Sidebar */}
      {sidebarAllowed && (
        <div
          className={`
            fixed left-0 top-0 h-screen bg-white shadow-lg border-r border-gray-200 z-50
            ${isMobile ? 'w-42 transform transition-transform duration-300 ease-in-out' : ''}
            ${isMobile && !sidebarOpen ? '-translate-x-full' : 'translate-x-0'}
          `}
          style={!isMobile ? { width: sidebarCollapsed ? '80px' : '256px' } : {}}
        >
          <Sidebar
            onClose={() => setSidebarOpen(false)}
            collapsed={sidebarCollapsed}
            onToggleCollapse={() => setSidebarCollapsed(prev => !prev)}
          />
        </div>
      )}

      {/* Overlay for mobile */}
      {isMobile && sidebarOpen && sidebarAllowed && (
        <div
          className="fixed inset-0 bg-black/50 z-40"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Navbar */}
      <div
        className="fixed top-0 right-0 z-40"
        style={!isMobile && sidebarAllowed ? { left: sidebarCollapsed ? '80px' : '256px' } : { left: '0' }}
      >
        <Navbar
          showSidebar={sidebarOpen}
          onToggleSidebar={() => setSidebarOpen(prev => !prev)}
          isMobile={isMobile}
        />
      </div>

      {/* Main Content */}
      <main
        className="pt-16 min-h-screen bg-white overflow-auto"
        style={!isMobile && sidebarAllowed ? { paddingLeft: sidebarCollapsed ? '80px' : '256px' } : {}}
      >
        {children}
      </main>
    </div>
  )
}

export default Layout
