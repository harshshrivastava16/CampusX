import React, { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Button } from './ui/button'
import { Input } from './ui/input'
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar'
import { Badge } from './ui/badge'
import { Menu, Search, Bell, MessageSquare, LogOut, Settings, User } from 'lucide-react'
import { useUser } from '../contexts/UserContext'
import { notificationsAPI } from '../services/api'

const Navbar = ({ onToggleSidebar }) => {
  const location = useLocation()
  const navigate = useNavigate()
  const { user, logout } = useUser()

  const [searchQuery, setSearchQuery] = useState('')
  const [notifications, setNotifications] = useState([])
  const [unreadCount, setUnreadCount] = useState(0)
  const [showUserMenu, setShowUserMenu] = useState(false)
  const [showNotifications, setShowNotifications] = useState(false)

  const isActive = (path) => location.pathname === path

  // Fetch notifications on mount
  useEffect(() => {
    const fetchNotifications = async () => {
      if (user?.id) {
        try {
          const response = await notificationsAPI.getByUser(user.id)
          const notifs = response.data
          setNotifications(notifs)
          setUnreadCount(notifs.filter(n => !n.read).length)
        } catch (error) {
          console.error('Failed to fetch notifications:', error)
        }
      }
    }
    fetchNotifications()
  }, [user])

  // Handle search
  const handleSearch = (e) => {
    if (e.key === 'Enter' && searchQuery.trim()) {
      navigate(`/explore?q=${encodeURIComponent(searchQuery.trim())}`)
      setSearchQuery('')
    }
  }

  // Handle notification click
  const handleNotificationClick = async (notification) => {
    if (!notification.read) {
      try {
        await notificationsAPI.markAsRead(notification.id)
        setNotifications(prev => prev.map(n =>
          n.id === notification.id ? { ...n, read: true } : n
        ))
        setUnreadCount(prev => prev - 1)
      } catch (error) {
        console.error('Failed to mark notification as read:', error)
      }
    }
    // Navigate based on notification type
    if (notification.type === 'event') {
      navigate(`/events/${notification.eventId}`)
    } else if (notification.type === 'announcement') {
      navigate('/announcements')
    }
    setShowNotifications(false)
  }

  // Handle logout
  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className="sticky top-0 z-40 backdrop-blur-md bg-[linear-gradient(135deg,_#CBBD93_0%,_#E0D6B8_100%)] border-b border-[#d1c7a8]/70 shadow-md"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">

          {/* Left Side - Logo + Sidebar Toggle */}
          <div className="flex items-center gap-4">
            {/* Mobile Menu Button */}
            <motion.div whileTap={{ scale: 0.9 }} className="md:hidden">
              <Button
                variant="ghost"
                size="icon"
                onClick={onToggleSidebar}
                className="text-neutral-700 hover:bg-white/40 transition-all"
              >
                <Menu className="h-6 w-6" />
              </Button>
            </motion.div>

            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2 group">
              <motion.div
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.2 }}
                className="w-10 h-10 bg-[#C1A874] rounded-xl flex items-center justify-center shadow-lg text-white font-bold text-lg"
              >
                C
              </motion.div>
              <motion.span
                initial={{ opacity: 0, x: -5 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="font-bold text-xl text-[#4B4732] hidden sm:block group-hover:text-[#2e2b1f] transition-colors"
              >
                CollegeHub
              </motion.span>
            </Link>
          </div>

          {/* Center - Search Bar */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="hidden lg:flex items-center relative"
          >
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-neutral-500" />
            <Input
              type="text"
              placeholder="Search events, societies..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={handleSearch}
              className="pl-10 w-72 rounded-xl bg-white/60 border border-[#d1c7a8]/60 placeholder:text-neutral-500 focus:ring-2 focus:ring-[#B7A67B] focus:border-[#B7A67B] transition-all shadow-sm"
            />
          </motion.div>

          {/* Right Side - Actions */}
          <div className="flex items-center space-x-3">
            {/* Notifications */}
            <motion.div whileTap={{ scale: 0.9 }} className="relative">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setShowNotifications(!showNotifications)}
                className="relative hover:bg-white/50 transition-all"
              >
                <Bell className="h-5 w-5 text-neutral-700" />
                {unreadCount > 0 && (
                  <Badge
                    variant="destructive"
                    className="absolute -top-1 -right-1 h-5 w-5 p-0 flex items-center justify-center text-xs font-semibold"
                  >
                    {unreadCount}
                  </Badge>
                )}
              </Button>
              {/* Notifications Dropdown */}
              {showNotifications && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="absolute right-0 top-full mt-2 w-80 bg-white rounded-lg shadow-lg border border-neutral-200 z-50"
                >
                  <div className="p-4 border-b border-neutral-200">
                    <h3 className="font-semibold text-neutral-900">Notifications</h3>
                  </div>
                  <div className="max-h-64 overflow-y-auto">
                    {notifications.length > 0 ? (
                      notifications.slice(0, 5).map((notification) => (
                        <div
                          key={notification.id}
                          onClick={() => handleNotificationClick(notification)}
                          className={`p-3 border-b border-neutral-100 hover:bg-neutral-50 cursor-pointer ${
                            !notification.read ? 'bg-blue-50' : ''
                          }`}
                        >
                          <p className="text-sm text-neutral-800">{notification.message}</p>
                          <p className="text-xs text-neutral-500 mt-1">
                            {new Date(notification.createdAt).toLocaleDateString()}
                          </p>
                        </div>
                      ))
                    ) : (
                      <div className="p-4 text-center text-neutral-500">
                        No notifications
                      </div>
                    )}
                  </div>
                  {notifications.length > 5 && (
                    <div className="p-3 border-t border-neutral-200">
                      <Button variant="ghost" className="w-full text-sm">
                        View all notifications
                      </Button>
                    </div>
                  )}
                </motion.div>
              )}
            </motion.div>

            {/* Messages */}
            <motion.div whileTap={{ scale: 0.9 }}>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => navigate('/chat')}
                className="hover:bg-white/50"
              >
                <MessageSquare className="h-5 w-5 text-neutral-700" />
              </Button>
            </motion.div>

            {/* User Avatar */}
            <div className="relative">
              <Button
                variant="ghost"
                onClick={() => setShowUserMenu(!showUserMenu)}
                className="flex items-center gap-3 p-2 rounded-lg hover:bg-white/40 transition-all group"
              >
                <motion.div whileHover={{ scale: 1.05 }}>
                  <Avatar className="h-9 w-9 border border-white/60 shadow-sm">
                    <AvatarImage
                      src={user?.avatar || 'https://placehold.co/128x128?text=User'}
                    />
                    <AvatarFallback>{user?.name?.charAt(0) || 'U'}</AvatarFallback>
                  </Avatar>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="hidden sm:flex flex-col min-w-0"
                >
                  <p className="text-sm font-semibold text-neutral-900 truncate">
                    {user?.name || 'User'}
                  </p>
                  <p className="text-xs text-neutral-600 truncate">
                    {user?.role || 'Student'}
                  </p>
                </motion.div>
              </Button>
              {/* User Menu Dropdown */}
              {showUserMenu && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="absolute right-0 top-full mt-2 w-48 bg-white rounded-lg shadow-lg border border-neutral-200 z-50"
                >
                  <div className="py-2">
                    <Link
                      to="/profile"
                      onClick={() => setShowUserMenu(false)}
                      className="flex items-center gap-3 px-4 py-2 text-sm text-neutral-700 hover:bg-neutral-50"
                    >
                      <User className="h-4 w-4" />
                      Profile
                    </Link>
                    <Link
                      to="/notifications-settings"
                      onClick={() => setShowUserMenu(false)}
                      className="flex items-center gap-3 px-4 py-2 text-sm text-neutral-700 hover:bg-neutral-50"
                    >
                      <Settings className="h-4 w-4" />
                      Settings
                    </Link>
                    <hr className="my-1" />
                    <button
                      onClick={handleLogout}
                      className="flex items-center gap-3 w-full px-4 py-2 text-sm text-neutral-700 hover:bg-neutral-50"
                    >
                      <LogOut className="h-4 w-4" />
                      Logout
                    </button>
                  </div>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </div>
    </motion.nav>
  )
}

export default Navbar
