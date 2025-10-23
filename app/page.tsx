'use client'

import { useState } from 'react'
import { Star, Smile, Frown, Meh, TrendingUp, TrendingDown, Minus } from 'lucide-react'

interface Review {
  id: string
  guestName: string
  rating: number
  platform: 'google' | 'makemytrip' | 'booking' | 'tripadvisor'
  snippet: string
  fullText: string
  sentiment: 'positive' | 'negative' | 'neutral'
  date: string
  aiAnalysis: {
    sentiment: string
    keyTopics: string[]
    urgency: 'high' | 'medium' | 'low'
    suggestedResponse: string
  }
}

const mockReviews: Review[] = [
  {
    id: '1',
    guestName: 'Priya S.',
    rating: 5,
    platform: 'google',
    snippet: 'Absolutely wonderful stay! The staff was incredibly helpful...',
    fullText: 'Absolutely wonderful stay! The staff was incredibly helpful and the room was spotless. The location is perfect for exploring the city. Breakfast spread was amazing with great variety of South Indian and Continental options. Will definitely recommend to friends and family!',
    sentiment: 'positive',
    date: '2 hours ago',
    aiAnalysis: {
      sentiment: 'Highly Positive - Guest had exceptional experience',
      keyTopics: ['Staff Service', 'Cleanliness', 'Location', 'Breakfast Quality'],
      urgency: 'low',
      suggestedResponse: 'Thank Priya for the wonderful review, mention specific appreciation for staff and breakfast team, invite for return visit.'
    }
  },
  {
    id: '2',
    guestName: 'Rajesh Kumar',
    rating: 2,
    platform: 'makemytrip',
    snippet: 'Very disappointed with the AC not working properly...',
    fullText: 'Very disappointed with the AC not working properly during our stay. We informed the front desk but it took them over 3 hours to send someone. The room was uncomfortably warm. This ruined our first night. Rest of the facilities were okay but this was a major issue.',
    sentiment: 'negative',
    date: '5 hours ago',
    aiAnalysis: {
      sentiment: 'Negative - Maintenance issue caused significant discomfort',
      keyTopics: ['AC Malfunction', 'Slow Response Time', 'Guest Discomfort'],
      urgency: 'high',
      suggestedResponse: 'Immediate apology needed. Acknowledge AC issue and slow response. Offer compensation (discount/upgrade on next visit). Mention steps taken to prevent recurrence.'
    }
  },
  {
    id: '3',
    guestName: 'Anjali Mehta',
    rating: 4,
    platform: 'booking',
    snippet: 'Good experience overall. Room was clean and comfortable...',
    fullText: 'Good experience overall. Room was clean and comfortable. Staff was polite. Only issue was the WiFi speed was quite slow in our room. Otherwise everything was up to the mark. Good value for money.',
    sentiment: 'positive',
    date: '1 day ago',
    aiAnalysis: {
      sentiment: 'Mostly Positive - Minor connectivity issue noted',
      keyTopics: ['Cleanliness', 'Staff Behavior', 'WiFi Speed', 'Value'],
      urgency: 'medium',
      suggestedResponse: 'Thank Anjali for positive feedback. Address WiFi concern - mention recent upgrades or plans. Appreciate their stay.'
    }
  },
  {
    id: '4',
    guestName: 'Vikram Sharma',
    rating: 5,
    platform: 'tripadvisor',
    snippet: 'Exceptional service! The manager personally checked on us...',
    fullText: 'Exceptional service! The manager personally checked on us twice during our 3-day stay. The rooftop restaurant has stunning views. Room service was prompt. Loved the attention to detail everywhere. This is now our go-to hotel in the city!',
    sentiment: 'positive',
    date: '1 day ago',
    aiAnalysis: {
      sentiment: 'Extremely Positive - Guest became loyal customer',
      keyTopics: ['Management Attention', 'Restaurant Experience', 'Room Service', 'Overall Quality'],
      urgency: 'low',
      suggestedResponse: 'Express gratitude for becoming their preferred choice. Acknowledge manager and restaurant team. Offer loyalty benefits for future stays.'
    }
  },
  {
    id: '5',
    guestName: 'Neha Patel',
    rating: 3,
    platform: 'google',
    snippet: 'Average experience. Nothing special but not bad either...',
    fullText: 'Average experience. Nothing special but not bad either. The room was standard, cleanliness was okay. Staff was doing their job but lacked warmth. Felt like just another guest. Food quality was decent but menu options were limited.',
    sentiment: 'neutral',
    date: '2 days ago',
    aiAnalysis: {
      sentiment: 'Neutral - Expectations met but not exceeded',
      keyTopics: ['Standard Service', 'Staff Engagement', 'Food Variety', 'Guest Experience'],
      urgency: 'medium',
      suggestedResponse: 'Thank for honest feedback. Address staff warmth concern - mention training initiatives. Highlight recent menu additions. Invite for improved experience.'
    }
  },
  {
    id: '6',
    guestName: 'Arjun Reddy',
    rating: 1,
    platform: 'booking',
    snippet: 'Terrible experience! Found insects in the bathroom...',
    fullText: 'Terrible experience! Found insects in the bathroom and the bed sheets had stains. We immediately complained and they changed the room, but the damage was done. For the price we paid, this is absolutely unacceptable. Very unhappy and will not return.',
    sentiment: 'negative',
    date: '2 days ago',
    aiAnalysis: {
      sentiment: 'Highly Negative - Severe hygiene issues reported',
      keyTopics: ['Hygiene Failure', 'Pest Control', 'Quality Standards', 'Price vs Quality'],
      urgency: 'high',
      suggestedResponse: 'URGENT: Sincere apology required. Acknowledge unacceptable situation. Offer full refund or significant compensation. Explain corrective measures (pest control, housekeeping audit).'
    }
  },
  {
    id: '7',
    guestName: 'Meera Iyer',
    rating: 4,
    platform: 'tripadvisor',
    snippet: 'Lovely heritage property with great ambiance...',
    fullText: 'Lovely heritage property with great ambiance. The architecture is beautiful and well maintained. Staff were helpful in arranging local tours. Only downside was the parking space was quite limited. Overall a memorable stay!',
    sentiment: 'positive',
    date: '3 days ago',
    aiAnalysis: {
      sentiment: 'Positive - Appreciated unique property features',
      keyTopics: ['Heritage Value', 'Architecture', 'Tour Assistance', 'Parking Limitations'],
      urgency: 'low',
      suggestedResponse: 'Thank for appreciating heritage value. Acknowledge parking concern and mention valet service or nearby alternatives. Appreciate their visit.'
    }
  }
]

const platformColors = {
  google: 'bg-red-50 text-red-700 border-red-200',
  makemytrip: 'bg-blue-50 text-blue-700 border-blue-200',
  booking: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  tripadvisor: 'bg-green-50 text-green-700 border-green-200'
}

const platformNames = {
  google: 'Google',
  makemytrip: 'MakeMyTrip',
  booking: 'Booking.com',
  tripadvisor: 'TripAdvisor'
}

export default function Dashboard() {
  const [selectedReview, setSelectedReview] = useState<Review>(mockReviews[0])
  const [filter, setFilter] = useState<'all' | 'positive' | 'negative' | 'neutral'>('all')

  const filteredReviews = mockReviews.filter(review =>
    filter === 'all' ? true : review.sentiment === filter
  )

  const getSentimentIcon = (sentiment: string) => {
    switch(sentiment) {
      case 'positive': return <Smile className="w-4 h-4 text-green-600" />
      case 'negative': return <Frown className="w-4 h-4 text-red-600" />
      default: return <Meh className="w-4 h-4 text-gray-500" />
    }
  }

  const getSentimentColor = (sentiment: string) => {
    switch(sentiment) {
      case 'positive': return 'bg-green-100 border-green-300'
      case 'negative': return 'bg-red-100 border-red-300'
      default: return 'bg-gray-100 border-gray-300'
    }
  }

  const getUrgencyBadge = (urgency: string) => {
    const styles = {
      high: 'bg-red-100 text-red-800 border-red-300',
      medium: 'bg-yellow-100 text-yellow-800 border-yellow-300',
      low: 'bg-green-100 text-green-800 border-green-300'
    }
    return (
      <span className={`px-2 py-1 rounded-full text-xs font-semibold border ${styles[urgency as keyof typeof styles]}`}>
        {urgency.toUpperCase()}
      </span>
    )
  }

  const stats = {
    total: mockReviews.length,
    positive: mockReviews.filter(r => r.sentiment === 'positive').length,
    negative: mockReviews.filter(r => r.sentiment === 'negative').length,
    avgRating: (mockReviews.reduce((acc, r) => acc + r.rating, 0) / mockReviews.length).toFixed(1)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 shadow-sm sticky top-0 z-10">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Ritam Reviews Dashboard</h1>
              <p className="text-sm text-gray-600 mt-1">Unified review management across all platforms</p>
            </div>
            <div className="flex gap-4">
              <div className="bg-gradient-to-br from-indigo-500 to-purple-600 text-white px-6 py-3 rounded-lg shadow-md">
                <div className="text-xs opacity-90">Average Rating</div>
                <div className="text-2xl font-bold flex items-center gap-1">
                  <Star className="w-5 h-5 fill-yellow-300 text-yellow-300" />
                  {stats.avgRating}
                </div>
              </div>
              <div className="bg-white border border-gray-200 px-6 py-3 rounded-lg shadow-sm">
                <div className="text-xs text-gray-600">Total Reviews</div>
                <div className="text-2xl font-bold text-gray-900">{stats.total}</div>
              </div>
            </div>
          </div>

          {/* Stats Bar */}
          <div className="mt-4 flex gap-3">
            <button
              onClick={() => setFilter('all')}
              className={`flex-1 px-4 py-2 rounded-lg border transition-all ${
                filter === 'all'
                  ? 'bg-indigo-100 border-indigo-300 text-indigo-800'
                  : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'
              }`}
            >
              <div className="text-xs font-medium">All Reviews</div>
              <div className="text-lg font-bold">{stats.total}</div>
            </button>
            <button
              onClick={() => setFilter('positive')}
              className={`flex-1 px-4 py-2 rounded-lg border transition-all ${
                filter === 'positive'
                  ? 'bg-green-100 border-green-300 text-green-800'
                  : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'
              }`}
            >
              <div className="text-xs font-medium flex items-center gap-1 justify-center">
                <TrendingUp className="w-3 h-3" /> Positive
              </div>
              <div className="text-lg font-bold">{stats.positive}</div>
            </button>
            <button
              onClick={() => setFilter('negative')}
              className={`flex-1 px-4 py-2 rounded-lg border transition-all ${
                filter === 'negative'
                  ? 'bg-red-100 border-red-300 text-red-800'
                  : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'
              }`}
            >
              <div className="text-xs font-medium flex items-center gap-1 justify-center">
                <TrendingDown className="w-3 h-3" /> Negative
              </div>
              <div className="text-lg font-bold">{stats.negative}</div>
            </button>
            <button
              onClick={() => setFilter('neutral')}
              className={`flex-1 px-4 py-2 rounded-lg border transition-all ${
                filter === 'neutral'
                  ? 'bg-gray-100 border-gray-300 text-gray-800'
                  : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'
              }`}
            >
              <div className="text-xs font-medium flex items-center gap-1 justify-center">
                <Minus className="w-3 h-3" /> Neutral
              </div>
              <div className="text-lg font-bold">{mockReviews.filter(r => r.sentiment === 'neutral').length}</div>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex h-[calc(100vh-200px)]">
        {/* Left Column - Review Feed */}
        <div className="w-2/5 border-r border-gray-200 bg-white overflow-y-auto">
          <div className="p-4">
            <h2 className="text-lg font-semibold text-gray-900 mb-3 flex items-center gap-2">
              Recent Reviews
              <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                {filteredReviews.length}
              </span>
            </h2>
            <div className="space-y-3">
              {filteredReviews.map((review) => (
                <div
                  key={review.id}
                  onClick={() => setSelectedReview(review)}
                  className={`p-4 rounded-xl border-2 cursor-pointer transition-all hover:shadow-md ${
                    selectedReview.id === review.id
                      ? 'border-indigo-400 bg-indigo-50 shadow-md'
                      : 'border-gray-200 bg-white hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <div className={`w-2 h-2 rounded-full ${
                        review.sentiment === 'positive' ? 'bg-green-500' :
                        review.sentiment === 'negative' ? 'bg-red-500' : 'bg-gray-400'
                      }`} />
                      <span className="font-semibold text-gray-900">{review.guestName}</span>
                    </div>
                    <span className={`px-2 py-1 rounded-md text-xs font-medium border ${platformColors[review.platform]}`}>
                      {platformNames[review.platform]}
                    </span>
                  </div>

                  <div className="flex items-center gap-1 mb-2">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < review.rating
                            ? 'fill-yellow-400 text-yellow-400'
                            : 'fill-gray-200 text-gray-200'
                        }`}
                      />
                    ))}
                    <span className="text-xs text-gray-500 ml-2">{review.date}</span>
                  </div>

                  <p className="text-sm text-gray-700 line-clamp-2">{review.snippet}</p>

                  <div className="flex items-center gap-2 mt-3">
                    {getSentimentIcon(review.sentiment)}
                    <span className="text-xs text-gray-600 font-medium capitalize">
                      {review.sentiment}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column - Details & Actions */}
        <div className="flex-1 overflow-y-auto bg-gray-50 p-6">
          {selectedReview && (
            <div className="max-w-4xl mx-auto space-y-6">
              {/* Review Header */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">{selectedReview.guestName}</h2>
                    <div className="flex items-center gap-3 mt-2">
                      <div className="flex items-center gap-1">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-5 h-5 ${
                              i < selectedReview.rating
                                ? 'fill-yellow-400 text-yellow-400'
                                : 'fill-gray-200 text-gray-200'
                            }`}
                          />
                        ))}
                      </div>
                      <span className={`px-3 py-1 rounded-full text-sm font-medium border ${platformColors[selectedReview.platform]}`}>
                        {platformNames[selectedReview.platform]}
                      </span>
                      <span className="text-sm text-gray-500">{selectedReview.date}</span>
                    </div>
                  </div>
                  <div className={`px-4 py-2 rounded-lg border-2 flex items-center gap-2 ${getSentimentColor(selectedReview.sentiment)}`}>
                    {getSentimentIcon(selectedReview.sentiment)}
                    <span className="font-semibold capitalize">{selectedReview.sentiment}</span>
                  </div>
                </div>

                {/* Full Review Text */}
                <div className="mt-4">
                  <h3 className="text-sm font-semibold text-gray-700 mb-2">Review</h3>
                  <p className="text-gray-800 leading-relaxed bg-gray-50 p-4 rounded-lg border border-gray-200">
                    {selectedReview.fullText}
                  </p>
                </div>
              </div>

              {/* AI Sentiment Analysis */}
              <div className="bg-gradient-to-br from-purple-50 to-indigo-50 rounded-xl shadow-sm border-2 border-indigo-200 p-6">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900">AI Sentiment Analysis</h3>
                  {getUrgencyBadge(selectedReview.aiAnalysis.urgency)}
                </div>

                <div className="space-y-4">
                  <div>
                    <h4 className="text-sm font-semibold text-gray-700 mb-2">Overall Sentiment</h4>
                    <p className="text-gray-800 bg-white p-3 rounded-lg border border-indigo-200">
                      {selectedReview.aiAnalysis.sentiment}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-sm font-semibold text-gray-700 mb-2">Key Topics Mentioned</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedReview.aiAnalysis.keyTopics.map((topic, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 bg-white text-indigo-700 rounded-full text-sm font-medium border border-indigo-200"
                        >
                          {topic}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-sm font-semibold text-gray-700 mb-2">Suggested Response Strategy</h4>
                    <p className="text-gray-800 bg-white p-3 rounded-lg border border-indigo-200 leading-relaxed">
                      {selectedReview.aiAnalysis.suggestedResponse}
                    </p>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
                <div className="grid grid-cols-2 gap-3">
                  <button className="px-6 py-3 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 transition-colors shadow-md">
                    Draft Response
                  </button>
                  <button className="px-6 py-3 bg-white text-gray-700 border-2 border-gray-300 rounded-lg font-medium hover:bg-gray-50 transition-colors">
                    Mark as Handled
                  </button>
                  <button className="px-6 py-3 bg-white text-gray-700 border-2 border-gray-300 rounded-lg font-medium hover:bg-gray-50 transition-colors">
                    Assign to Team
                  </button>
                  <button className="px-6 py-3 bg-white text-gray-700 border-2 border-gray-300 rounded-lg font-medium hover:bg-gray-50 transition-colors">
                    View Guest History
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
