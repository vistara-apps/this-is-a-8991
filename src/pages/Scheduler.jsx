import React, { useState } from 'react'
import { Calendar, Clock, Users, Plus, Crown, Star } from 'lucide-react'
import { useUser } from '../contexts/UserContext'

const Scheduler = () => {
  const { subscriptionTier, updateSubscription } = useUser()
  const [events, setEvents] = useState([])
  const [isCreatingEvent, setIsCreatingEvent] = useState(false)
  const [newEvent, setNewEvent] = useState({
    title: '',
    game: '',
    date: '',
    time: '',
    friends: '',
    notes: ''
  })

  const isPremiumFeature = subscriptionTier === 'basic'

  const mockEvents = [
    {
      id: '1',
      title: 'Hollow Knight Co-op Session',
      game: 'Hollow Knight',
      date: '2024-01-20',
      time: '19:00',
      friends: ['Alex', 'Jordan', 'Sam'],
      status: 'confirmed'
    },
    {
      id: '2',
      title: 'Celeste Challenge Run',
      game: 'Celeste',
      date: '2024-01-22',
      time: '20:30',
      friends: ['Taylor', 'Morgan'],
      status: 'pending'
    }
  ]

  const handleCreateEvent = () => {
    if (newEvent.title && newEvent.game && newEvent.date && newEvent.time) {
      const event = {
        ...newEvent,
        id: Date.now().toString(),
        friends: newEvent.friends.split(',').map(f => f.trim()).filter(f => f),
        status: 'pending'
      }
      setEvents(prev => [...prev, event])
      setNewEvent({
        title: '',
        game: '',
        date: '',
        time: '',
        friends: '',
        notes: ''
      })
      setIsCreatingEvent(false)
    }
  }

  if (isPremiumFeature) {
    return (
      <div className="min-h-screen p-4 sm:p-6 lg:p-8">
        <div className="max-w-4xl mx-auto">
          {/* Premium Upsell */}
          <div className="bg-gradient-to-br from-surface to-bg rounded-xl p-12 text-center border border-primary/20">
            <div className="w-20 h-20 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center mx-auto mb-6">
              <Crown className="w-10 h-10 text-white" />
            </div>
            
            <h1 className="text-3xl font-bold text-text-primary mb-4">
              Game Night Scheduler
            </h1>
            <p className="text-text-secondary mb-8 max-w-2xl mx-auto">
              Coordinate gaming sessions with friends across different time zones and platforms. 
              This premium feature helps you find the perfect time for multiplayer adventures.
            </p>

            <div className="bg-primary/10 rounded-xl p-6 mb-8 border border-primary/20">
              <h3 className="text-lg font-semibold text-text-primary mb-4">Premium Features Include:</h3>
              <div className="grid sm:grid-cols-2 gap-4 text-left">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full" />
                  <span className="text-text-secondary">Cross-platform scheduling</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full" />
                  <span className="text-text-secondary">Time zone coordination</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full" />
                  <span className="text-text-secondary">Calendar integration</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full" />
                  <span className="text-text-secondary">Automated reminders</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full" />
                  <span className="text-text-secondary">Group availability finder</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full" />
                  <span className="text-text-secondary">Game compatibility checker</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => updateSubscription('premium')}
                className="bg-gradient-to-r from-primary to-accent text-white px-8 py-4 rounded-xl font-semibold hover:shadow-interactive transition-all duration-250 flex items-center justify-center gap-2"
              >
                <Star className="w-5 h-5" />
                Upgrade to Premium - $5/month
              </button>
              <button
                onClick={() => updateSubscription('pro')}
                className="bg-surface text-text-primary px-8 py-4 rounded-xl font-semibold hover:bg-surface/80 transition-colors duration-150 border border-surface/50"
              >
                Try Pro - $10/month
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center">
              <Calendar className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-text-primary">Game Night Scheduler</h1>
              <p className="text-text-secondary">
                Coordinate gaming sessions with your friends
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 text-sm">
            <Crown className="w-4 h-4 text-accent" />
            <span className="text-accent font-medium">Premium Feature Active</span>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Events List */}
          <div className="lg:col-span-2">
            <div className="bg-surface rounded-xl p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-semibold text-text-primary">Upcoming Sessions</h2>
                <button
                  onClick={() => setIsCreatingEvent(true)}
                  className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-lg hover:shadow-interactive transition-all duration-250"
                >
                  <Plus className="w-4 h-4" />
                  Schedule Session
                </button>
              </div>

              {/* Create Event Form */}
              {isCreatingEvent && (
                <div className="bg-bg/50 rounded-xl p-6 mb-6 border border-surface/50">
                  <h3 className="text-lg font-semibold text-text-primary mb-4">New Gaming Session</h3>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-text-secondary mb-2">
                        Session Title
                      </label>
                      <input
                        type="text"
                        value={newEvent.title}
                        onChange={(e) => setNewEvent(prev => ({ ...prev, title: e.target.value }))}
                        className="w-full p-3 bg-surface rounded-lg border border-surface/50 text-text-primary focus:border-primary focus:outline-none transition-colors duration-150"
                        placeholder="e.g., Hollow Knight Co-op"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-text-secondary mb-2">
                        Game
                      </label>
                      <input
                        type="text"
                        value={newEvent.game}
                        onChange={(e) => setNewEvent(prev => ({ ...prev, game: e.target.value }))}
                        className="w-full p-3 bg-surface rounded-lg border border-surface/50 text-text-primary focus:border-primary focus:outline-none transition-colors duration-150"
                        placeholder="Game title"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-text-secondary mb-2">
                        Date
                      </label>
                      <input
                        type="date"
                        value={newEvent.date}
                        onChange={(e) => setNewEvent(prev => ({ ...prev, date: e.target.value }))}
                        className="w-full p-3 bg-surface rounded-lg border border-surface/50 text-text-primary focus:border-primary focus:outline-none transition-colors duration-150"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-text-secondary mb-2">
                        Time
                      </label>
                      <input
                        type="time"
                        value={newEvent.time}
                        onChange={(e) => setNewEvent(prev => ({ ...prev, time: e.target.value }))}
                        className="w-full p-3 bg-surface rounded-lg border border-surface/50 text-text-primary focus:border-primary focus:outline-none transition-colors duration-150"
                      />
                    </div>
                  </div>

                  <div className="mt-4">
                    <label className="block text-sm font-medium text-text-secondary mb-2">
                      Friends (comma separated)
                    </label>
                    <input
                      type="text"
                      value={newEvent.friends}
                      onChange={(e) => setNewEvent(prev => ({ ...prev, friends: e.target.value }))}
                      className="w-full p-3 bg-surface rounded-lg border border-surface/50 text-text-primary focus:border-primary focus:outline-none transition-colors duration-150"
                      placeholder="Alex, Jordan, Sam"
                    />
                  </div>

                  <div className="flex gap-3 mt-6">
                    <button
                      onClick={handleCreateEvent}
                      className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-lg hover:shadow-interactive transition-all duration-250"
                    >
                      <Calendar className="w-4 h-4" />
                      Create Session
                    </button>
                    <button
                      onClick={() => setIsCreatingEvent(false)}
                      className="px-4 py-2 bg-surface border border-surface/50 text-text-primary rounded-lg hover:bg-surface/80 transition-colors duration-150"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}

              {/* Events List */}
              <div className="space-y-4">
                {[...mockEvents, ...events].map((event) => (
                  <div
                    key={event.id}
                    className="bg-bg/30 rounded-lg p-4 border border-surface/30 hover:bg-bg/50 transition-colors duration-150"
                  >
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h4 className="font-medium text-text-primary">{event.title}</h4>
                        <p className="text-text-secondary text-sm">{event.game}</p>
                      </div>
                      <span className={`
                        px-2 py-1 rounded text-xs font-medium
                        ${event.status === 'confirmed' 
                          ? 'bg-green-500/20 text-green-400' 
                          : 'bg-yellow-500/20 text-yellow-400'
                        }
                      `}>
                        {event.status}
                      </span>
                    </div>
                    
                    <div className="flex items-center gap-4 text-sm text-text-secondary mb-3">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {new Date(event.date).toLocaleDateString()}
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {event.time}
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="w-4 h-4" />
                        {event.friends.length} friends
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1">
                      {event.friends.map((friend) => (
                        <span
                          key={friend}
                          className="px-2 py-1 bg-surface/50 text-text-secondary text-xs rounded"
                        >
                          {friend}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Calendar Sidebar */}
          <div className="space-y-6">
            <div className="bg-surface rounded-xl p-6">
              <h3 className="text-lg font-semibold text-text-primary mb-4">Quick Stats</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-text-secondary">Sessions This Month</span>
                  <span className="text-text-primary font-medium">{mockEvents.length + events.length}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-text-secondary">Friends Active</span>
                  <span className="text-text-primary font-medium">8</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-text-secondary">Hours Scheduled</span>
                  <span className="text-text-primary font-medium">24h</span>
                </div>
              </div>
            </div>

            <div className="bg-surface rounded-xl p-6">
              <h3 className="text-lg font-semibold text-text-primary mb-4">Available Friends</h3>
              <div className="space-y-3">
                {['Alex', 'Jordan', 'Sam', 'Taylor', 'Morgan'].map((friend) => (
                  <div key={friend} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center">
                        <span className="text-white text-sm font-medium">
                          {friend.charAt(0)}
                        </span>
                      </div>
                      <span className="text-text-primary">{friend}</span>
                    </div>
                    <div className="w-2 h-2 bg-green-400 rounded-full" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Scheduler