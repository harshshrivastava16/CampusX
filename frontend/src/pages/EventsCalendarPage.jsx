import { Button } from '../components/ui/button'
import React, { useState } from 'react'

const upcomingEvents = [
  {
    id: 1,
    title: 'Campus Sustainability Workshop',
    description: 'Learn about sustainable practices on campus.',
    date: '2024-10-05',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDMQ1IzEFNgc9dE15CcDGI4piz8p_oF7ebRfgKEsRD2ezvX-wtJX54NvwA14LrLku56aubvdOwGD2bvgQVuteWX1_Z1HNYiXrekFvCtFJ_4uu9g0rWkpj58ad6FLwyvc45S4oGXMrxnTQBiQz3cr_s5FjyR5tY4iE0KgdOR7-1isIXMEESYeCn4fjwghcXGe0erefWgu2Hj3LyT-hQvAGss_uqEI1eYmPQIBCk8RG9mq_kWxcjjxQ1ruRWnpHaZ4QyqaX87aXdWS1vq',
  },
  {
    id: 2,
    title: 'Tech Innovation Showcase',
    description: 'See the latest tech projects from students.',
    date: '2024-10-14',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB9wTSWU8eu4Y6Mi4q6-Tp4cACUCt2Q2W1ex6x1zOZDfdruHcH3kQhHJQg2nfX5O8qaXRbB9cnrLhUBwUUSDG40ujl6QrAt2Cs0uUE5FiMrViyKnzC8xmlbOGwzop7MFBQm9KwWRzYcL6Ap_eM6d7lbarmH9g7B5e523Sm71KZ3kD5LXvzOzkEFUPGkBl8vO47zlkRgshfA0R3tEtluIPhW_jj-RU1v9rDvUmjYAzes9yZIWGXuHA6GHPP2A54xSSUUO29_iFeYfpoL',
  },
  {
    id: 3,
    title: 'Arts and Culture Festival',
    description: 'Performances, art, and cultural displays.',
    date: '2024-10-22',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD6JroGsz-7YjG9iafJFVXI8RQfM30rNdTWrWs6Id6eRKYr5WtO0QCGvvKG4dUN4P0UaTwelPlOFy5tZCafoQu5nsqo539d4BhwyhLifM203_t09eVKh2tcJEmqFbphtifS8g3r5HIZfbxFfKDC7MlyO28r5-bid5H5UaRqC7b-B5jLfctJao73UJOk5kLsnVNXupvB4ARKVPqWW306fMaPDPUjrTddhuwPGm3tX0OIzgGF8HwsvzzA_T39_Nmm1Wx2X6ErGohifHJQ',
  },
]

const EventsCalendarPage = () => {
  const [currentDate, setCurrentDate] = useState(new Date())
  const [selectedDay, setSelectedDay] = useState(null)

  const year = currentDate.getFullYear()
  const month = currentDate.getMonth()
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const firstDayIndex = new Date(year, month, 1).getDay()

  const prevMonth = () => setCurrentDate(new Date(year, month - 1))
  const nextMonth = () => setCurrentDate(new Date(year, month + 1))

  const eventsForSelectedDay = upcomingEvents.filter((event) => {
    const eventDate = new Date(event.date)
    return (
      selectedDay &&
      eventDate.getDate() === selectedDay &&
      eventDate.getMonth() === month &&
      eventDate.getFullYear() === year
    )
  })

  return (
    <div className="flex flex-col min-h-screen bg-[linear-gradient(135deg,_#CBBD93_0%,_#E0D6B8_100%)] text-gray-800 font-sans">
      <main className="flex-1 px-6 py-8 lg:px-10">
        <div className="max-w-7xl mx-auto space-y-8">
          {/* Header */}
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-gray-900">Events Calendar</h2>
            <p className="mt-2 text-gray-600">Click a day to see events happening on that day.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Calendar */}
            <div className="space-y-4 lg:col-span-2">
              <div className="flex items-center justify-between">
                <button
                  className="flex h-10 w-10 items-center justify-center rounded-lg text-gray-600 hover:bg-emerald-100 hover:text-emerald-600 transition-shadow shadow-sm"
                  onClick={prevMonth}
                >
                  &lt;
                </button>
                <h3 className="text-lg font-semibold text-gray-900">
                  {currentDate.toLocaleString('default', { month: 'long' })} {year}
                </h3>
                <button
                  className="flex h-10 w-10 items-center justify-center rounded-lg text-gray-600 hover:bg-emerald-100 hover:text-emerald-600 transition-shadow shadow-sm"
                  onClick={nextMonth}
                >
                  &gt;
                </button>
              </div>

              <div className="grid grid-cols-7 gap-px rounded-lg border border-gray-200 bg-gray-200 overflow-hidden">
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
                  <div
                    key={day}
                    className="py-2 text-center text-xs font-semibold uppercase tracking-wider text-gray-600 bg-white"
                  >
                    {day}
                  </div>
                ))}

                {Array.from({ length: firstDayIndex }).map((_, i) => (
                  <div key={`empty-${i}`} className="bg-white" />
                ))}

                {Array.from({ length: daysInMonth }, (_, i) => {
                  const day = i + 1
                  const isEventDay = upcomingEvents.some((event) => {
                    const d = new Date(event.date)
                    return d.getDate() === day && d.getMonth() === month && d.getFullYear() === year
                  })
                  const isSelected = selectedDay === day
                  return (
                    <button
                      key={day}
                      onClick={() => setSelectedDay(day)}
                      className={`relative p-2 text-sm rounded w-full transition-shadow ${
                        isSelected
                          ? 'bg-emerald-500 text-white font-semibold shadow-lg'
                          : isEventDay
                          ? 'bg-emerald-100 text-emerald-600 font-semibold shadow-sm'
                          : 'bg-white text-gray-800 hover:bg-emerald-50'
                      }`}
                    >
                      {day}
                      {isEventDay && !isSelected && (
                        <span className="absolute bottom-1 left-1/2 -translate-x-1/2 h-1 w-1 rounded-full bg-emerald-500"></span>
                      )}
                    </button>
                  )
                })}
              </div>

              {selectedDay && eventsForSelectedDay.length > 0 && (
                <div className="mt-6 space-y-4">
                  <h4 className="text-lg font-semibold text-gray-900">
                    Events on {currentDate.toLocaleString('default', { month: 'long' })} {selectedDay}
                  </h4>
                  {eventsForSelectedDay.map((event) => (
                    <a
                      key={event.id}
                      href="#"
                      className="group block transition-transform hover:scale-105"
                    >
                      <div className="flex items-start gap-4 bg-white rounded-xl shadow-md p-4">
                        <div
                          className="w-24 h-24 flex-shrink-0 rounded-lg bg-cover bg-center shadow-inner"
                          style={{ backgroundImage: `url("${event.image}")` }}
                        />
                        <div className="flex-1">
                          <p className="font-semibold text-gray-900 group-hover:text-emerald-600 transition-colors">
                            {event.title}
                          </p>
                          <p className="text-sm text-gray-600 mt-1">{event.description}</p>
                          <p className="text-sm text-emerald-600 font-medium mt-2">{event.date}</p>
                        </div>
                      </div>
                    </a>
                  ))}
                </div>
              )}
            </div>

            {/* Upcoming Events Sidebar */}
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Upcoming Events</h3>
              <div className="space-y-4">
                {upcomingEvents.map((event) => (
                  <a key={event.id} href="#" className="group block transition-transform hover:scale-105">
                    <div className="flex items-start gap-4 bg-white rounded-xl shadow-md p-4">
                      <div
                        className="w-24 h-24 flex-shrink-0 rounded-lg bg-cover bg-center shadow-inner"
                        style={{ backgroundImage: `url("${event.image}")` }}
                      />
                      <div className="flex-1">
                        <p className="font-semibold text-gray-900 group-hover:text-emerald-600 transition-colors">
                          {event.title}
                        </p>
                        <p className="text-sm text-gray-600 mt-1">{event.description}</p>
                        <p className="text-sm text-emerald-600 font-medium mt-2">{event.date}</p>
                      </div>
                    </div>
                  </a>
                ))}
                <Button className="w-full h-10 rounded-lg bg-emerald-100 text-emerald-600 hover:bg-emerald-200 transition-shadow shadow-sm">
                  View All Events
                </Button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default EventsCalendarPage
