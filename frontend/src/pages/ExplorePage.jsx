import React, { useState, useMemo, useEffect } from 'react'
import { Input } from '../components/ui/input'
import EventCard from '../components/EventCard'
import { motion } from 'framer-motion'
import { eventsAPI } from '../services/api'

const ExplorePage = () => {
  const [searchValue, setSearchValue] = useState('')
  const [activeTab, setActiveTab] = useState('popular')
  const [currentPage, setCurrentPage] = useState(1)
  const [categoryFilter, setCategoryFilter] = useState('')
  const [dateFilter, setDateFilter] = useState('')
  const [societyFilter, setSocietyFilter] = useState('')
  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // Fetch events on component mount
  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await eventsAPI.getAll()
        setEvents(response.data)
      } catch (err) {
        setError('Failed to load events')
        console.error('Error fetching events:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchEvents()
  }, [])

  const EVENTS_PER_PAGE = 6

  // Filtered and sorted events (only approved events)
  const filteredEvents = useMemo(() => {
    let filtered = events.filter(
      (event) =>
        event.status === 'approved' &&
        event.title.toLowerCase().includes(searchValue.toLowerCase()) &&
        (categoryFilter ? event.category === categoryFilter : true) &&
        (societyFilter ? event.society === societyFilter : true) &&
        (dateFilter ? event.date === dateFilter : true)
    )

    switch (activeTab) {
      case 'popular':
        filtered = filtered.sort((a, b) => b.attendance - a.attendance)
        break
      case 'upcoming':
        filtered = filtered.sort((a, b) => new Date(a.date) - new Date(b.date))
        break
      case 'rated':
        filtered = filtered.sort((a, b) => b.rating - a.rating)
        break
    }

    return filtered
  }, [events, searchValue, activeTab, categoryFilter, dateFilter, societyFilter])

  // Pagination logic
  const totalPages = Math.ceil(filteredEvents.length / EVENTS_PER_PAGE)
  const paginatedEvents = filteredEvents.slice(
    (currentPage - 1) * EVENTS_PER_PAGE,
    currentPage * EVENTS_PER_PAGE
  )

  // Unique filter options (only from approved events)
  const approvedEvents = events.filter(event => event.status === 'approved')
  const categories = [...new Set(approvedEvents.map((e) => e.category))]
  const societies = [...new Set(approvedEvents.map((e) => e.society?.name || e.society))]
  const dates = [...new Set(approvedEvents.map((e) => new Date(e.date).toLocaleDateString()))]

  if (loading) {
    return (
      <div className="flex flex-1 justify-center py-10 px-4 bg-sand-fade text-gray-800">
        <div className="w-full max-w-6xl text-center">
          <p className="text-lg text-gray-600">Loading events...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex flex-1 justify-center py-10 px-4 bg-sand-fade text-gray-800">
        <div className="w-full max-w-6xl text-center">
          <p className="text-lg text-red-500">{error}</p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-1 justify-center py-10 px-4 bg-sand-fade text-gray-800">
      <div className="w-full max-w-6xl">
        {/* 🔍 Hero Section */}
        <div className="relative overflow-hidden rounded-b-3xl shadow-md mb-8">
          {/* Animated Gradient Background */}
          <motion.div className="absolute inset-0">
            <motion.div
              animate={{ x: [0, 50, 0], y: [0, 30, 0], scale: [1, 1.1, 1] }}
              transition={{
                duration: 10,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -top-32 -left-20 w-80 h-80 bg-emerald-400/30 rounded-full blur-3xl"
            />
            <motion.div
              animate={{ x: [0, -40, 0], y: [0, -30, 0], scale: [1, 1.15, 1] }}
              transition={{
                duration: 12,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute bottom-0 right-0 w-96 h-96 bg-teal-400/30 rounded-full blur-3xl"
            />
          </motion.div>

          {/* Glassmorphism Overlay */}
          <div className="relative z-10 backdrop-blur-md bg-white/20 border-b border-white/30">
            <div className="py-16 text-center text-gray-900">
              <motion.h1
                initial={{ opacity: 0, y: -30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-5xl font-extrabold"
              >
                Explore
              </motion.h1>
              <p className="mt-3 text-lg text-gray-700 font-medium">
                Discover new opportunities and resources 🔍
              </p>
            </div>
          </div>
        </div>

        {/* Search Bar */}
        <div className="mb-8">
          <div className="relative">
            <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
              search
            </span>
            <Input
              className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3 pl-12 pr-4 text-gray-800 placeholder-gray-400 focus:ring-2 focus:ring-emerald-300 focus:border-emerald-400"
              placeholder="Search for events or societies"
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
            />
          </div>
        </div>

        {/* Filter Dropdowns */}
        <div className="flex flex-wrap items-center gap-3 mb-8">
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="h-10 rounded-xl border border-gray-200 bg-gray-50 px-4 text-gray-800 hover:bg-emerald-50 transition-colors"
          >
            <option value="">All Categories</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>

          <select
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value)}
            className="h-10 rounded-xl border border-gray-200 bg-gray-50 px-4 text-gray-800 hover:bg-emerald-50 transition-colors"
          >
            <option value="">All Dates</option>
            {dates.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>

          <select
            value={societyFilter}
            onChange={(e) => setSocietyFilter(e.target.value)}
            className="h-10 rounded-xl border border-gray-200 bg-gray-50 px-4 text-gray-800 hover:bg-emerald-50 transition-colors"
          >
            <option value="">All Societies</option>
            {societies.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>

        {/* Tabs */}
        <div className="mb-6">
          <h2 className="text-2xl font-bold tracking-tight mb-4 text-gray-900">Upcoming Events</h2>
          <div className="border-b border-gray-200 flex gap-6">
            {['popular', 'upcoming', 'rated'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex flex-col items-center justify-center pb-3 pt-2 transition-colors ${
                  activeTab === tab
                    ? 'border-b-2 border-emerald-500 text-gray-900 font-semibold'
                    : 'border-b-2 border-transparent text-gray-500 hover:text-emerald-500'
                }`}
              >
                <p className="text-sm font-bold">
                  {tab === 'popular' ? 'Most Popular' : tab === 'upcoming' ? 'Upcoming Soon' : 'Highest Rated'}
                </p>
              </button>
            ))}
          </div>
        </div>

        {/* Event Grid */}
        {filteredEvents.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No events found matching your criteria.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {paginatedEvents.map((event) => (
              <EventCard key={event._id} event={event} />
            ))}
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center p-4 mt-8 gap-2 flex-wrap">
            <button
              onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
              className="flex items-center justify-center w-10 h-10 rounded-full hover:bg-emerald-50 transition-colors disabled:opacity-50"
            >
              <span className="material-symbols-outlined text-gray-700">chevron_left</span>
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`flex items-center justify-center w-10 h-10 rounded-full text-sm font-medium transition-colors ${
                  currentPage === page ? 'bg-emerald-500 text-white' : 'hover:bg-emerald-50 text-gray-700'
                }`}
              >
                {page}
              </button>
            ))}

            <button
              onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
              disabled={currentPage === totalPages}
              className="flex items-center justify-center w-10 h-10 rounded-full hover:bg-emerald-50 transition-colors disabled:opacity-50"
            >
              <span className="material-symbols-outlined text-gray-700">chevron_right</span>
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default ExplorePage
