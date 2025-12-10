import React, { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from './ui/button'
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar'
import {
  Calendar,
  Users,
  Trophy,
  Megaphone,
  Home,
  BookOpen,
  Heart,
  Gift,
  LogOut,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react'
import { useUser } from '../contexts/UserContext'

const Sidebar = ({ onClose, collapsed, onToggleCollapse }) => {
  const { user } = useUser()

  // Base navigation for all users - prioritized core features
  const mainNav = [
    { path: '/events', label: 'Events', icon: Calendar },
    { path: '/leaderboard', label: 'Leaderboard', icon: Trophy },
    { path: '/announcements', label: 'Announcements', icon: Megaphone },
  ]

  // Secondary navigation - reduced community features
  const secondaryNav = [
    { path: '/societies', label: 'Societies', icon: Users },
    { path: '/explore', label: 'Explore', icon: Home },
    { path: '/resources', label: 'Resources', icon: BookOpen },
  ]

  // Admin navigation - only for Admin role
  const adminNav = [
    { path: '/admin', label: 'Admin Dashboard', icon: () => <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd"></path></svg> },
  ]

  // Student-specific navigation - limited to essentials
  const studentNav = [
    { path: '/redemption', label: 'Redemption', icon: Gift },
  ]

  // Determine which navigation sections to show based on role
  const isAdmin = user?.role === 'Admin'
  const isStudent = user?.role === 'Student'

  const NavItem = ({ item }) => {
    const Icon = item.icon
    return (
      <div className="relative group">
        <NavLink
          to={item.path}
          className={({ isActive }) =>
            `flex items-center gap-3 px-4 py-3 rounded-xl text-[15px] font-medium transition-all duration-200 ${
              isActive
                ? 'bg-green-100 text-green-700 font-semibold shadow-inner'
                : 'text-neutral-700 hover:bg-white/40 hover:text-green-700'
            }`
          }
        >
          <Icon className="w-5 h-5 shrink-0" />
          <AnimatePresence>
            {!collapsed && (
              <motion.span
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -8 }}
                transition={{ duration: 0.25, ease: 'easeInOut' }}
                className="truncate"
              >
                {item.label}
              </motion.span>
            )}
          </AnimatePresence>
        </NavLink>

        {/* Tooltip (only visible when collapsed) */}
        {collapsed && (
          <span className="absolute left-full ml-3 top-1/2 -translate-y-1/2 bg-neutral-900 text-white text-xs font-medium rounded-md px-2 py-1 opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap shadow-lg transition-opacity duration-200 z-10">
            {item.label}
          </span>
        )}
      </div>
    )
  }

  return (
    <motion.aside
      animate={{ width: collapsed ? 80 : 256 }}
      transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
      className="flex flex-col h-screen shadow-lg border-r border-[#c9bea3]/60 bg-[linear-gradient(135deg,_#CBBD93_0%,_#E0D6B8_100%)] backdrop-blur-lg overflow-hidden"
    >
      {/* Header */}
      

      {/* Navigation */}
      <div className="flex-1 overflow-y-hidden overflow-x-hidden p-4 space-y-6">
        <div>
          <div className="flex items-center justify-between px-4 mb-3">
            <AnimatePresence>
              {!collapsed && (
                <motion.h3
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-xs font-semibold text-neutral-600 uppercase tracking-wider"
                >
                  Main
                </motion.h3>
              )}
            </AnimatePresence>
            <Button
              variant="ghost"
              size="sm"
              onClick={onToggleCollapse}
              className="h-6 w-6 p-0 hover:bg-white/40 text-neutral-600 hover:text-green-700"
            >
              {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
            </Button>
          </div>
          <nav className="space-y-1">
            {mainNav.map((item) => (
              <NavItem key={item.path} item={item} />
            ))}
          </nav>
        </div>

        {/* Admin Section */}
        {isAdmin && (
          <div>
            <AnimatePresence>
              {!collapsed && (
                <motion.h3
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-xs font-semibold text-neutral-600 uppercase tracking-wider mb-3 px-4"
                >
                  Administration
                </motion.h3>
              )}
            </AnimatePresence>
            <nav className="space-y-1">
              {adminNav.map((item) => (
                <NavItem key={item.path} item={item} />
              ))}
            </nav>
          </div>
        )}

        <div>
          <AnimatePresence>
            {!collapsed && (
              <motion.h3
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-xs font-semibold text-neutral-600 uppercase tracking-wider mb-3 px-4"
              >
                More
              </motion.h3>
            )}
          </AnimatePresence>
          <nav className="space-y-1">
            {secondaryNav.map((item) => (
              <NavItem key={item.path} item={item} />
            ))}
          </nav>
        </div>

        {/* Student Section */}
        {isStudent && (
          <div>
            <AnimatePresence>
              {!collapsed && (
                <motion.h3
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-xs font-semibold text-neutral-600 uppercase tracking-wider mb-3 px-4"
                >
                  Student Services
                </motion.h3>
              )}
            </AnimatePresence>
            <nav className="space-y-1">
              {studentNav.map((item) => (
                <NavItem key={item.path} item={item} />
              ))}
            </nav>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-[#cfc4a8]/60 bg-white/20 backdrop-blur-sm">
        <Button
          variant="outline"
          className={`w-full flex items-center ${
            collapsed ? 'justify-center' : 'justify-start gap-2'
          } text-neutral-700 hover:bg-white/50 hover:text-green-700 transition-all border border-white/40`}
          onClick={() => {
            // handle logout
            localStorage.removeItem('token')
            window.location.href = '/'
          }}
        >
          <LogOut className="w-4 h-4" />
          <AnimatePresence>
            {!collapsed && (
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
              >
                Logout
              </motion.span>
            )}
          </AnimatePresence>
        </Button>
      </div>
    </motion.aside>
  )
}

export default Sidebar
