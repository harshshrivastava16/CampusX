import React, { useState } from 'react'
import { Button } from '../components/ui/button'
import { Textarea } from '../components/ui/textarea'

const reviews = [
  {
    id: 1,
    name: 'Event Organizer',
    time: '2 days ago',
    message:
      "Thank you for your feedback! We're glad you enjoyed the event and appreciate your suggestions for improvement.",
    avatar:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBW-N9SBYn5x4cdd6xVE8kmXG0ZiY1KqWn1aRuNqp1uptezvLfqOneO6rR9vToRUJgQ9DA731JKytyFFet76zIptlh9JiD8k-3ijr7hdIaAOujvQeD6NdTsThYCENY3zXoKmv5g_m_6woYj36wv9ZfbCCUskJ9b_4O9uZ_AVLfkaFUhdlE7BTWS2Y-tEPh0GfRFi0-6h4AmTFrpvhqRm0EeIXkpLmtIx-IcuMWIr2zZM6buHdFGwlHj02GoZYMhDIyWF95nhRBo0JU7',
  },
  {
    id: 2,
    name: 'Sarah Miller',
    time: '1 week ago',
    message:
      'The event was fantastic! The speakers were engaging, and the activities were well-organized. I especially enjoyed the networking session.',
    avatar:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCKs5xcXrLwwJF907OXz-3vwv8USre4Vtpqo2Lda_oK8Bv6rFEY4xTB4aGG5PVhXPkIMTHOQQ26dGz1QoOqXogSEm1uawrCt8rf3lSj-8FHHr7UtcGbopXl47kJBhMNK7vsToRDp8Es8CSUEGnSj2MP1XiBNC3e96kwglXmBz3Yt0reLXhYGR_9bG5r4KC4lfGS1iTlRSVXHZJAbSJeYsH0Ld4CboKFsRMCPZEaP-RUi4lMK6e9FMgg_1Z4MAKuQaQqSiyi73_Q2s5o',
    rating: 5,
    likes: 15,
    dislikes: 2,
  },
  {
    id: 3,
    name: 'David Chen',
    time: '2 weeks ago',
    message:
      'Overall, a good event. The content was relevant, but the venue was a bit crowded. Looking forward to more events like this.',
    avatar:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuApHxt2bFJ8SvVzYUDCaiQ8vLqwWT1OrGRFfCEB4vbFX3feO0y52nKwQeAi2Y-yhEzbH26tIqOS6rNpMrWZA_HSPnEnFcpsPMmbgVGMRK31l5RFV6E7TuW64Xnt_CC0DYP0POR0siQJAwVveaYrK1fCYpo1N5UB5SAFf8xLVPRqhxp2TVEbEenhGxHq4pfydXC37xk9HsUez4w84o68bCuIFcWcQtz4-ufAh8xyLH51Q0txXcD3F44P1-gxHMkKGScYXHNWY2qoqUuY',
    rating: 4,
    likes: 8,
    dislikes: 1,
  },
]

const ratingDistribution = [
  { stars: 5, percent: 40 },
  { stars: 4, percent: 30 },
  { stars: 3, percent: 15 },
  { stars: 2, percent: 10 },
  { stars: 1, percent: 5 },
]

const EventFeedbackPage = () => {
  const [userRating, setUserRating] = useState(0)
  const [feedbackText, setFeedbackText] = useState('')

  return (
    <div className="flex flex-col lg:flex-row min-h-screen bg-sand-fade text-gray-800 font-sans">
      {/* Sidebar */}
      <aside className="w-full lg:w-64 bg-white p-6 flex-shrink-0 border-b lg:border-b-0 lg:border-r border-gray-100 flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-2 mb-10">
            <div className="w-8 h-8 bg-emerald-400 rounded-lg flex items-center justify-center text-white font-bold text-xl shadow">
              C
            </div>
            <h1 className="text-xl font-bold text-gray-900">CampusConnect</h1>
          </div>
          <nav className="flex flex-col gap-2">
            {['Home', 'Events', 'Societies', 'Calendar', 'Profile'].map((item, idx) => (
              <a
                key={idx}
                className={`flex items-center gap-3 px-4 py-2 rounded-lg transition ${
                  item === 'Events'
                    ? 'bg-emerald-100 text-emerald-600 font-semibold shadow-sm'
                    : 'text-gray-600 hover:text-emerald-600 hover:bg-emerald-50'
                }`}
                href="#"
              >
                <span className="material-symbols-outlined lowercase">{item === 'Events' ? 'event' : item.toLowerCase()}</span>
                <span>{item}</span>
              </a>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-3 p-2 rounded-lg bg-gray-50 mt-6 shadow-inner">
          <img
            alt="User Avatar"
            className="w-10 h-10 rounded-full"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCKs5xcXrLwwJF907OXz-3vwv8USre4Vtpqo2Lda_oK8Bv6rFEY4xTB4aGG5PVhXPkIMTHOQQ26dGz1QoOqXogSEm1uawrCt8rf3lSj-8FHHr7UtcGbopXl47kJBhMNK7vsToRDp8Es8CSUEGnSj2MP1XiBNC3e96kwglXmBz3Yt0reLXhYGR_9bG5r4KC4lfGS1iTlRSVXHZJAbSJeYsH0Ld4CboKFsRMCPZEaP-RUi4lMK6e9FMgg_1Z4MAKuQaQqSiyi73_Q2s5o"
          />
          <div>
            <p className="font-semibold text-sm text-gray-900">John Doe</p>
            <p className="text-xs text-gray-500">john.doe@college.edu</p>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 lg:p-10">
        <div className="max-w-4xl mx-auto space-y-10">
          {/* Header */}
          <div>
            <p className="text-sm text-gray-500 mb-2">
              <a className="hover:text-emerald-500 transition" href="#">
                Events
              </a>{' '}
              / <span className="text-gray-700">Event Feedback</span>
            </p>
            <h1 className="text-3xl font-bold text-gray-900">Annual Tech Symposium Feedback</h1>
            <p className="text-gray-500 mt-1">
              Share your thoughts and help us improve future events.
            </p>
          </div>

          {/* Ratings Summary */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-xl border border-gray-100 flex flex-col items-center justify-center text-center shadow-lg">
              <p className="text-6xl font-bold text-emerald-500">4.5</p>
              <div className="flex items-center my-2">
                {[...Array(4)].map((_, i) => (
                  <span key={i} className="material-symbols-outlined text-amber-400">
                    star
                  </span>
                ))}
                <span className="material-symbols-outlined text-amber-400">star_half</span>
              </div>
              <p className="text-gray-500 text-sm">Based on 120 reviews</p>
            </div>

            <div className="bg-white p-6 rounded-xl border border-gray-100 space-y-2 shadow-lg">
              {ratingDistribution.map((r) => (
                <div key={r.stars} className="flex items-center gap-4">
                  <span className="text-sm text-gray-600 w-4">{r.stars}</span>
                  <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-emerald-400 to-emerald-300 h-2 rounded-full transition-all duration-700"
                      style={{ width: `${r.percent}%` }}
                    ></div>
                  </div>
                  <span className="text-sm font-semibold w-8 text-right">{r.percent}%</span>
                </div>
              ))}
            </div>
          </div>

          {/* Feedback Form */}
          <div className="bg-white p-6 rounded-xl border border-gray-100 space-y-6 shadow-lg">
            <h2 className="text-xl font-bold text-gray-900">Your Feedback</h2>

            <div>
              <label className="block text-sm font-medium mb-2 text-gray-700">Rate your experience</label>
              <div className="flex items-center gap-2 text-3xl">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    onClick={() => setUserRating(star)}
                    className={`transition-colors ${star <= userRating ? 'text-amber-400' : 'text-gray-300'}`}
                    aria-label={`Rate ${star} stars`}
                  >
                    <span className="material-symbols-outlined">{star <= userRating ? 'star' : 'star_outline'}</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1 text-gray-700">Detailed Feedback</label>
              <Textarea
                className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-emerald-300 focus:border-emerald-400 transition"
                rows={4}
                placeholder="Tell us what you liked or what could be improved..."
                value={feedbackText}
                onChange={(e) => setFeedbackText(e.target.value)}
              />
            </div>

            <div className="flex justify-end">
              <Button className="bg-emerald-500 text-white font-bold py-2 px-6 rounded-lg hover:bg-emerald-600 transition-colors shadow-sm">
                Submit Feedback
              </Button>
            </div>
          </div>

          {/* Reviews */}
          <div>
            <h2 className="text-xl font-bold mb-4 text-gray-900">All Reviews</h2>
            <div className="space-y-6">
              {reviews.map((review) => (
                <div
                  key={review.id}
                  className="bg-white p-4 rounded-xl border border-gray-100 shadow-lg hover:shadow-xl transition-shadow"
                >
                  <div className="flex items-start gap-4">
                    <img alt={`${review.name} Avatar`} className="w-10 h-10 rounded-full" src={review.avatar} />
                    <div className="flex-1">
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="font-semibold text-gray-900">{review.name}</p>
                          <p className="text-xs text-gray-500">{review.time}</p>
                        </div>
                        {review.rating && (
                          <div className="flex items-center text-amber-400">
                            {[...Array(review.rating)].map((_, i) => (
                              <span key={i} className="material-symbols-outlined text-base">
                                star
                              </span>
                            ))}
                            {[...Array(5 - review.rating)].map((_, i) => (
                              <span key={i} className="material-symbols-outlined text-base text-gray-200">
                                star_outline
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                      <p className="mt-2 text-sm text-gray-700">{review.message}</p>
                      {review.likes !== undefined && (
                        <div className="flex items-center gap-4 mt-3 text-gray-500">
                          <button className="flex items-center gap-1 text-sm hover:text-emerald-500">
                            <span className="material-symbols-outlined text-base">thumb_up</span> {review.likes}
                          </button>
                          <button className="flex items-center gap-1 text-sm hover:text-emerald-500">
                            <span className="material-symbols-outlined text-base">thumb_down</span> {review.dislikes}
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default EventFeedbackPage
