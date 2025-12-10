import React, { useState } from 'react'

const NotificationItem = ({ title, time, iconColor = 'teal-500', iconBg = 'teal-100' }) => (
  <div className="flex items-start gap-4 p-4 rounded-lg bg-white hover:bg-teal-50 transition-colors shadow-sm border border-gray-100">
    <div className={`flex items-center justify-center rounded-full shrink-0 w-12 h-12 bg-${iconBg} text-${iconColor}`}>
      <svg fill="currentColor" height="24px" viewBox="0 0 256 256" width="24px" xmlns="http://www.w3.org/2000/svg">
        <path d="M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM72,48v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24V80H48V48ZM208,208H48V96H208V208Z"></path>
      </svg>
    </div>
    <div className="flex flex-col">
      <p className="text-gray-800 font-semibold">{title}</p>
      <p className="text-gray-500 text-sm">{time}</p>
    </div>
  </div>
)

const ToggleSwitch = ({ label, checked = false, onChange }) => (
  <div className="flex items-center justify-between p-4 rounded-lg hover:bg-gray-50 transition-colors">
    <p className="text-gray-700 font-medium">{label}</p>
    <label className="relative flex h-6 w-11 cursor-pointer items-center rounded-full bg-gray-200 p-0.5 transition-colors">
      <input type="checkbox" checked={checked} onChange={onChange} className="invisible absolute" />
      <div className={`h-5 w-5 rounded-full bg-white transition-transform transform ${checked ? 'translate-x-5' : 'translate-x-0'}`}></div>
    </label>
  </div>
)

const NotificationsSettingsPage = () => {
  const [darkMode, setDarkMode] = useState(false)
  const [eventReminders, setEventReminders] = useState(true)
  const [leaderboardUpdates, setLeaderboardUpdates] = useState(true)

  const notifications = [
    { title: 'Tech Society Workshop', time: 'Tomorrow, 7 PM' },
    { title: 'Debate Club Meeting', time: 'In 2 days' },
    { title: 'Photography Exhibition', time: 'In 3 days' },
    { title: "Leaderboard Update", time: "You've moved up to 3rd place! 🎉", iconColor: 'amber-500', iconBg: 'amber-100' },
  ]

  return (
    <div className="flex flex-col min-h-screen bg-sand-fade text-gray-800">
      {/* Main */}
      <main className="flex-1 px-4 sm:px-6 lg:px-8 py-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl font-bold text-gray-900 mb-8">
            Notifications & Settings
          </h1>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Notifications */}
            <div className="lg:col-span-2 bg-white rounded-xl shadow-md border border-gray-100 p-6">
              <h2 className="text-xl font-bold text-gray-800 mb-6">Notification Center</h2>
              <div className="space-y-4">
                {notifications.map((n, idx) => (
                  <NotificationItem key={idx} {...n} />
                ))}
              </div>
            </div>

            {/* Settings */}
            <div className="bg-white rounded-xl shadow-md border border-gray-100 p-6">
              <h2 className="text-xl font-bold text-gray-800 mb-6">Settings</h2>
              <div className="space-y-2">
                <ToggleSwitch label="Dark Mode" checked={darkMode} onChange={() => setDarkMode(!darkMode)} />
                <ToggleSwitch label="Event Reminders" checked={eventReminders} onChange={() => setEventReminders(!eventReminders)} />
                <ToggleSwitch label="Leaderboard Updates" checked={leaderboardUpdates} onChange={() => setLeaderboardUpdates(!leaderboardUpdates)} />
                <button className="w-full flex items-center justify-between p-4 rounded-lg hover:bg-gray-50 transition-colors text-left border border-gray-100">
                  <p className="text-gray-700 font-medium">Change Password</p>
                  <img src="/images/arrow-right-icon.png" alt="Arrow Right" className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default NotificationsSettingsPage
