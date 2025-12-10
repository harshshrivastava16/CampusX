import React from 'react'
import { Button } from '../components/ui/button'

const EventDetailsPage = () => {
  return (
    <div className="relative flex flex-col min-h-screen w-full bg-[linear-gradient(135deg,_#CBBD93_0%,_#E0D6B8_100%)] font-sans text-gray-800">
      <main className="flex-1 px-6 lg:px-12 py-8">
        <div className="max-w-7xl mx-auto space-y-12">

          {/* Event Hero */}
          <div className="relative rounded-xl overflow-hidden shadow-xl h-80 md:h-96">
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage:
                  'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCSdSE9Kg1qGkSlP1saubSiduoRhuQX1FG1wUoe6ZwyLSqNz5IyGD-7eh06jeSXvdY6UuGeR2AuEeyG1-pBwg-q8mqwupr0QF9-ctMagh7Wk0fOw6hOvSghyYP36W-zk2fKHctgB3kLXXDt_btm0oMqxXwFZ0pAMWh-4-UORyunstTIOz5BLE-JqYC0Q0Gb87PiTs7lANQum-uXkr7lFH6QXh13ktuxhwJ27BEL4fY2riCeZoCgAXtUiIxxvkTDT2eCH7Hvf3vuAM6J")',
              }}
            ></div>
            <div className="absolute inset-0 bg-gradient-to-t from-emerald-200/30 via-transparent to-transparent"></div>
            <div className="absolute bottom-6 left-6 text-gray-900">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold">Annual Tech Summit 2024</h2>
              <p className="mt-1 text-lg text-gray-700">Organized by the Tech Society</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2 space-y-10">

              {/* Event Info */}
              <div className="space-y-6 p-6 bg-white rounded-xl shadow-lg border border-gray-100">
                <h2 className="text-2xl font-bold text-gray-900">Event Info</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {[
                    { icon: 'calendar_month', title: 'October 26, 2024', subtitle: 'Saturday' },
                    { icon: 'schedule', title: '2:00 PM - 4:00 PM', subtitle: 'GMT+5:30' },
                    { icon: 'location_on', title: 'Innovation Center Auditorium', subtitle: 'Main Campus' },
                    { icon: 'groups', title: 'Tech Society', subtitle: 'Organizer' },
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-center gap-3">
                      <span className="material-symbols-outlined text-emerald-500">{item.icon}</span>
                      <div>
                        <p className="font-semibold text-gray-900">{item.title}</p>
                        <p className="text-sm text-gray-500">{item.subtitle}</p>
                      </div>
                    </div>
                  ))}

                  {/* Seats Left */}
                  <div className="flex items-center gap-3 col-span-full">
                    <span className="material-symbols-outlined text-emerald-500">event_seat</span>
                    <div className="w-full">
                      <p className="font-semibold text-gray-900">12 seats left</p>
                      <div className="w-full bg-gray-200 rounded-full h-2 mt-1">
                        <div className="bg-gradient-to-r from-emerald-400 to-emerald-300 h-2 rounded-full w-3/4"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Description */}
              <div className="p-6 bg-white rounded-xl shadow-lg border border-gray-100">
                <h2 className="text-2xl font-bold mb-4 text-gray-900">Description</h2>
                <p className="text-gray-700 leading-relaxed">
                  Join us for an insightful discussion on the role of artificial intelligence in shaping the future of education. Explore innovative tools and methodologies transforming learning experiences. This tech talk will delve into the transformative impact of AI on education, personalized learning, and student performance insights.
                </p>
              </div>

              {/* Active Poll */}
              <div className="p-6 border rounded-xl shadow-lg bg-white space-y-3">
                <h2 className="text-2xl font-bold text-gray-900">Active Poll</h2>
                <p className="text-gray-500">What AI topic are you most excited about?</p>
                {['Natural Language Processing', 'Computer Vision', 'Reinforcement Learning', 'Generative AI'].map((option, idx) => (
                  <Button
                    key={idx}
                    className={`w-full text-left p-3 rounded-lg border ${
                      option === 'Reinforcement Learning'
                        ? 'bg-gradient-to-r from-emerald-200 to-emerald-100 border-emerald-400 font-semibold'
                        : 'border-gray-200 hover:bg-gray-50'
                    } text-gray-800`}
                  >
                    {option}
                  </Button>
                ))}
              </div>

              {/* Storyboard */}
              <div className="p-6 bg-white rounded-xl shadow-lg border border-gray-100">
                <h2 className="text-2xl font-bold mb-4 text-gray-900">Event Storyboard</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {new Array(3).fill(0).map((_, i) => (
                    <div key={i} className="aspect-square rounded-lg overflow-hidden">
                      <img
                        alt="Event media"
                        className="w-full h-full object-cover"
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuBAp8IYm_5EU8c8VMbhjfpKGYuH5eGo0GFUDmhFbxMV6C58jeMHzox62thSxOneP4KykluD_r70f6OQmh0L8gpEwzvFGNubS_MX2BWgdABadVtOa-Ej2eeR_Nc7Jy8k_Updm09kbCba5_K4jgK1kfArrzEtTAb6uQgF1wFKwVqWkFbWMVoQL1shMriEHsjvJKhp3o5xgQ3XNY8zyHtAPF_KAu-CqbLD7zyfoWayBgiBRFTdANdPovxCmeqV-S5LC9GjoZ8vw_40DZhG"
                      />
                    </div>
                  ))}
                  <div className="aspect-square rounded-lg bg-gray-100 flex items-center justify-center text-gray-500 font-bold">
                    +5 more
                  </div>
                </div>
              </div>

              {/* Event Feedback */}
              <div className="p-6 border rounded-xl bg-white shadow-lg text-center">
                <h2 className="text-2xl font-bold mb-2 text-gray-900">Event Feedback</h2>
                <p className="text-gray-500 mb-4">This form is only available after the event concludes.</p>
                <Button className="w-full h-12 bg-gray-200 text-gray-500 cursor-not-allowed" disabled>
                  Submit Feedback
                </Button>
              </div>
            </div>

            {/* Sidebar / QR & Share */}
            <div className="lg:col-span-1">
              <div className="sticky top-8 p-6 space-y-6 bg-white border rounded-xl shadow-lg text-center">
                <p className="text-gray-500">You're registered!</p>
                <img
                  alt="QR Code"
                  className="mx-auto rounded-lg"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuC2NPakrlKk74GbBJ4hvxE0sGBi0mJvpeVjLo5emb6dcyN6UzwBaHTqw1FbIb6zQA8gF-BcDzKXdYwanZP2D1H6-XApmFyMiIC-2DLHovVDva7cTPT9rElM-K0q6MXLnCOataSERf2g-frKn8-2nQY-t899d7F77l9uxGFdCIAr8P3bpW7owNJCKlUgYJhvgQYuUyQpoAU9JFxqNj54vA4ZHBYa7z99LfLSyNkV6UNP3Ts8wbAs7uOCOShjhvg3HvuJXZOEpspTzG14"
                />
                <p className="text-xs text-gray-400 mt-2">Scan at the venue</p>

                <h3 className="text-lg font-bold mt-6 mb-2 text-gray-900">Share this event</h3>
                <div className="flex justify-center gap-4">
                  {['twitter', 'facebook', 'link'].map((icon, idx) => (
                    <Button
                      key={idx}
                      className="w-10 h-10 flex items-center justify-center rounded-full bg-emerald-100 hover:bg-emerald-200 text-emerald-600"
                    >
                      {icon === 'link' ? (
                        <span className="material-symbols-outlined">link</span>
                      ) : (
                        <svg fill="currentColor" height="20" width="20">
                          <path d="" />
                        </svg>
                      )}
                    </Button>
                  ))}
                </div>
              </div>
            </div>

          </div>
        </div>
      </main>
    </div>
  )
}

export default EventDetailsPage
