import React, { useState } from 'react'
import { Button } from '../components/ui/button'
import { Input } from '../components/ui/input'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs'
import { Plus } from 'lucide-react'
import { motion } from 'framer-motion'

const ResourceCard = ({ resource }) => (
  <div className="bg-white p-4 rounded-xl shadow-sm flex items-center gap-4">
    <div
      className="w-24 h-24 bg-center bg-no-repeat bg-cover rounded-lg flex-shrink-0"
      style={{ backgroundImage: `url("${resource.image}")` }}
    />
    <div className="flex-1">
      <p className="text-base font-bold text-gray-900">{resource.name}</p>
      {resource.capacity && <p className="text-sm text-gray-600 mt-1">Capacity: {resource.capacity}</p>}
      <p className="text-sm text-primary font-semibold mt-1">Available: {resource.availabilityDate}</p>
      <Button className="mt-2 text-sm px-3 py-1 bg-primary text-white hover:bg-primary/90 rounded-lg">Book Now</Button>
    </div>
  </div>
)

const ResourceBookingPage = () => {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedDate, setSelectedDate] = useState(new Date())

  const resources = [
    { id: 1, name: 'Lecture Hall A', capacity: 150, availabilityDate: '2024-10-05', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB1GW2ligeH_M6JRYvrEnRUS6Vz3G4ElbbdjNsb77vhMq_2VgIvsjCsUNsAWCYfXz7tCvybuTOu4xCk0gL9ADxmJI3ZTlU5E3S0I_fQb2V6WokL_8Tqt3-rQn0zw60qccnQF_1QQkMwQXFGRjl6IjNAKNcT65OdAzSiOaotn5VD7go9bvmR8Z-_Q4Y3V5816-qz43ormkbcz8GGYHgJ6IANGtD5rcT8sl68yW5xenaY8E5MHXqJsNaRZIRMN2OQRMJk4CzedYIwzP7t' },
    { id: 2, name: 'Projector 1', capacity: null, availabilityDate: '2024-10-05', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCYMTPCiAg8i2eZ86E9v7hY8ycRR8WD6u4x7sOV0Dcff_ozTpgdeDKd7IULtgKNaqWyNbUX9821gFrITI9m8NVHJHPraKQBKvqvmSREY8H4y2jKPSAIwnxSdu1ORyPuVOYBc7iCqDblw3PX-EeLq-9-dN8wLSeMh8Qd4n_ZrY_XnimEIYwK0_qzWng4enrzGsy4T5Vj1rm3cEWVHlwKemtSsXVN6J5Ca6BF_ZPtddml5jwALx7oJagm19jVxTsad8zP7IP-cwd4Ns4r' },
    { id: 3, name: 'Microphone Set 1', capacity: null, availabilityDate: '2024-11-12', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAf7eu4nae1YcFpcxUJjn9ppvDayS5BRhesCKUzokH2BmcJzRHULmp0Njplv4OfqMpEcZQd2iHFz0Qv0dUPi1hsv1bUubRflmY-U2P7xvWCA9dyr9omRz3AoOhgKncCDdXZI3axVFnxJA7lCmhg2FuZSuvKjbuZZV8d3BLvgyeuhuZwXPhTxp15Bcv6cWxFZmvzfwj-EpaHl-LSf2Jz8bC3N3C1wxjsZzfJ1Ou7qcTmtvNIHFls9J1xE4gLqveRPcVS76-w_JJD-wgy' },
    { id: 4, name: 'AV Support', capacity: null, availabilityDate: '2024-11-12', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDp_r1aDf9IwzYuaSUIbdyiFxPEfyI0D8s9zFO82PSxq_rGSxmFHUGC972FGdZ0NkpfnRTVLG4jM7t_zLqeX0_Za8kt_o0raePC7fSddlCdTeR7yEmR_IiR_bm3e9OgC1kcvVdc0Kw6C5vnNRVKQ7S6mMsIgr3pjPFXjXEEXUD6j_bEX1RFlC3JAmz65ZC79Ricwl9nQTTexsO' },
  ]

  const filteredResources = resources.filter(
    resource =>
      resource.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
      resource.availabilityDate === selectedDate.toISOString().slice(0, 10)
  )

  const renderCalendar = () => {
    const daysInMonth = new Date(selectedDate.getFullYear(), selectedDate.getMonth() + 1, 0).getDate()
    const firstDayIndex = new Date(selectedDate.getFullYear(), selectedDate.getMonth(), 1).getDay()
    const calendarDays = []

    for (let i = 0; i < firstDayIndex; i++) calendarDays.push(<div key={`empty-${i}`} />)

    for (let day = 1; day <= daysInMonth; day++) {
      const dateObj = new Date(selectedDate.getFullYear(), selectedDate.getMonth(), day)
      const isSelected =
        dateObj.toISOString().slice(0, 10) === selectedDate.toISOString().slice(0, 10)
      calendarDays.push(
        <button
          key={day}
          className={`h-10 w-10 flex items-center justify-center rounded-full ${
            isSelected ? 'bg-primary text-white' : 'text-gray-900 hover:bg-primary/10'
          }`}
          onClick={() => setSelectedDate(dateObj)}
        >
          {day}
        </button>
      )
    }

    return calendarDays
  }

  return (
    <div className="flex flex-1 bg-sand-fade">
      <main className="flex-1 p-6">
        <div className="flex flex-col gap-6">
          {/* 📅 Hero Section */}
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
                  Resource Booking
                </motion.h1>
                <p className="mt-3 text-lg text-gray-700 font-medium">
                  Book campus resources for your events 📅
                </p>
              </div>
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-end gap-4">
            <Button className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-primary/90">
              <Plus className="h-5 w-5" />
              <span>Book Resource</span>
            </Button>
          </div>

          <Tabs defaultValue="browse" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="browse">Browse</TabsTrigger>
              <TabsTrigger value="my-bookings">My Bookings</TabsTrigger>
              <TabsTrigger value="admin">Admin</TabsTrigger>
            </TabsList>

            <TabsContent value="browse" className="mt-6">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                <div className="lg:col-span-2">
                  <h3 className="text-2xl font-bold text-gray-900">Browse Resources</h3>
                  <div className="mt-4">
                    <Input
                      placeholder="Search resources"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="form-input w-full max-w-sm rounded-lg border border-amber-200 bg-white py-2 pl-10 pr-4 text-sm text-gray-900 placeholder-gray-400 focus:border-primary focus:ring-primary"
                    />
                  </div>
                  <div className="mt-8 space-y-6">
                    {filteredResources.length > 0 ? (
                      filteredResources.map(resource => <ResourceCard key={resource.id} resource={resource} />)
                    ) : (
                      <p className="text-gray-500">No resources available for this date.</p>
                    )}
                  </div>
                </div>

                <div className="lg:col-span-1">
                  <h3 className="text-2xl font-bold text-gray-900">Calendar</h3>
                  <p className="text-gray-500 mt-2">Select a date to filter resources.</p>
                  <div className="grid grid-cols-7 mt-4 gap-2">{renderCalendar()}</div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="my-bookings">
              <div className="text-center py-12">
                <p className="text-gray-500">My Bookings content goes here.</p>
              </div>
            </TabsContent>

            <TabsContent value="admin">
              <div className="text-center py-12">
                <p className="text-gray-500">Admin content goes here.</p>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  )
}

export default ResourceBookingPage
