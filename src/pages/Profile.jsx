import React, { useState } from 'react'
import { Plus, X, Save, User, GamepadIcon, Heart, Clock } from 'lucide-react'
import { useGame } from '../contexts/GameContext'
import { useUser } from '../contexts/UserContext'

const Profile = () => {
  const { preferences, addPreference, removePreference } = useGame()
  const { user } = useUser()
  const [isAddingPreference, setIsAddingPreference] = useState(false)
  const [newPreference, setNewPreference] = useState({
    gameTitle: '',
    genre: '',
    rating: 5,
    notes: '',
    mood: '',
    mechanics: ''
  })

  const genres = [
    'Action', 'Adventure', 'RPG', 'Strategy', 'Puzzle', 'Platformer', 
    'Horror', 'Simulation', 'Racing', 'Sports', 'Indie', 'Metroidvania',
    'Roguelike', 'Card Game', 'Visual Novel', 'Fighting'
  ]

  const moods = [
    'Relaxing', 'Challenging', 'Atmospheric', 'Fast-paced', 'Story-rich',
    'Competitive', 'Cooperative', 'Meditative', 'Intense', 'Casual'
  ]

  const mechanics = [
    'Turn-based', 'Real-time', 'Open world', 'Linear', 'Crafting',
    'Base building', 'Exploration', 'Combat', 'Stealth', 'Puzzle-solving'
  ]

  const handleAddPreference = () => {
    if (newPreference.gameTitle && newPreference.genre) {
      addPreference(newPreference)
      setNewPreference({
        gameTitle: '',
        genre: '',
        rating: 5,
        notes: '',
        mood: '',
        mechanics: ''
      })
      setIsAddingPreference(false)
    }
  }

  const StatCard = ({ icon: Icon, label, value, color }) => (
    <div className="bg-surface rounded-xl p-6 hover:shadow-card transition-all duration-250">
      <div className="flex items-center gap-3 mb-2">
        <div className={`p-2 rounded-lg ${color}`}>
          <Icon className="w-5 h-5 text-white" />
        </div>
        <span className="text-text-secondary text-sm font-medium">{label}</span>
      </div>
      <div className="text-2xl font-bold text-text-primary">{value}</div>
    </div>
  )

  return (
    <div className="min-h-screen p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-text-primary mb-2">Gaming Profile</h1>
          <p className="text-text-secondary">
            Tell us about your gaming preferences to get better recommendations
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Profile Stats */}
          <div className="lg:col-span-1">
            <div className="bg-surface rounded-xl p-6 mb-6">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center">
                  <User className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h2 className="text-xl font-semibold text-text-primary">{user?.username}</h2>
                  <p className="text-text-secondary">Gaming Enthusiast</p>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <StatCard
                  icon={GamepadIcon}
                  label="Games Rated"
                  value={preferences.length}
                  color="bg-primary"
                />
                <StatCard
                  icon={Heart}
                  label="Avg Rating"
                  value={preferences.length > 0 
                    ? (preferences.reduce((sum, p) => sum + p.rating, 0) / preferences.length).toFixed(1)
                    : '0.0'
                  }
                  color="bg-accent"
                />
              </div>
            </div>

            {/* Quick Stats */}
            <div className="bg-surface rounded-xl p-6">
              <h3 className="text-lg font-semibold text-text-primary mb-4">Favorite Genres</h3>
              <div className="space-y-3">
                {Object.entries(
                  preferences.reduce((acc, pref) => {
                    acc[pref.genre] = (acc[pref.genre] || 0) + 1
                    return acc
                  }, {})
                ).slice(0, 5).map(([genre, count]) => (
                  <div key={genre} className="flex justify-between items-center">
                    <span className="text-text-secondary">{genre}</span>
                    <span className="text-text-primary font-medium">{count}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Preferences List */}
          <div className="lg:col-span-2">
            <div className="bg-surface rounded-xl p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-semibold text-text-primary">Game Preferences</h2>
                <button
                  onClick={() => setIsAddingPreference(true)}
                  className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-lg hover:shadow-interactive transition-all duration-250"
                >
                  <Plus className="w-4 h-4" />
                  Add Game
                </button>
              </div>

              {/* Add New Preference Form */}
              {isAddingPreference && (
                <div className="bg-bg/50 rounded-xl p-6 mb-6 border border-surface/50">
                  <h3 className="text-lg font-semibold text-text-primary mb-4">Add Game Preference</h3>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-text-secondary mb-2">
                        Game Title
                      </label>
                      <input
                        type="text"
                        value={newPreference.gameTitle}
                        onChange={(e) => setNewPreference(prev => ({ ...prev, gameTitle: e.target.value }))}
                        className="w-full p-3 bg-surface rounded-lg border border-surface/50 text-text-primary focus:border-primary focus:outline-none transition-colors duration-150"
                        placeholder="e.g., Hollow Knight"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-text-secondary mb-2">
                        Genre
                      </label>
                      <select
                        value={newPreference.genre}
                        onChange={(e) => setNewPreference(prev => ({ ...prev, genre: e.target.value }))}
                        className="w-full p-3 bg-surface rounded-lg border border-surface/50 text-text-primary focus:border-primary focus:outline-none transition-colors duration-150"
                      >
                        <option value="">Select Genre</option>
                        {genres.map(genre => (
                          <option key={genre} value={genre}>{genre}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-text-secondary mb-2">
                        Preferred Mood
                      </label>
                      <select
                        value={newPreference.mood}
                        onChange={(e) => setNewPreference(prev => ({ ...prev, mood: e.target.value }))}
                        className="w-full p-3 bg-surface rounded-lg border border-surface/50 text-text-primary focus:border-primary focus:outline-none transition-colors duration-150"
                      >
                        <option value="">Select Mood</option>
                        {moods.map(mood => (
                          <option key={mood} value={mood}>{mood}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-text-secondary mb-2">
                        Rating (1-5)
                      </label>
                      <input
                        type="range"
                        min="1"
                        max="5"
                        value={newPreference.rating}
                        onChange={(e) => setNewPreference(prev => ({ ...prev, rating: parseInt(e.target.value) }))}
                        className="w-full accent-primary"
                      />
                      <div className="flex justify-between text-xs text-text-secondary mt-1">
                        <span>1</span>
                        <span className="text-text-primary font-medium">{newPreference.rating}</span>
                        <span>5</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4">
                    <label className="block text-sm font-medium text-text-secondary mb-2">
                      Notes (Optional)
                    </label>
                    <textarea
                      value={newPreference.notes}
                      onChange={(e) => setNewPreference(prev => ({ ...prev, notes: e.target.value }))}
                      className="w-full p-3 bg-surface rounded-lg border border-surface/50 text-text-primary focus:border-primary focus:outline-none transition-colors duration-150 resize-none"
                      rows="3"
                      placeholder="What did you love about this game?"
                    />
                  </div>

                  <div className="flex gap-3 mt-6">
                    <button
                      onClick={handleAddPreference}
                      className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-lg hover:shadow-interactive transition-all duration-250"
                    >
                      <Save className="w-4 h-4" />
                      Save Preference
                    </button>
                    <button
                      onClick={() => setIsAddingPreference(false)}
                      className="px-4 py-2 bg-surface border border-surface/50 text-text-primary rounded-lg hover:bg-surface/80 transition-colors duration-150"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}

              {/* Preferences List */}
              <div className="space-y-4">
                {preferences.length === 0 ? (
                  <div className="text-center py-12">
                    <GamepadIcon className="w-12 h-12 text-text-secondary mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-text-primary mb-2">No preferences yet</h3>
                    <p className="text-text-secondary mb-4">
                      Add some games you've enjoyed to get personalized recommendations
                    </p>
                    <button
                      onClick={() => setIsAddingPreference(true)}
                      className="bg-primary text-white px-6 py-3 rounded-lg hover:shadow-interactive transition-all duration-250"
                    >
                      Add Your First Game
                    </button>
                  </div>
                ) : (
                  preferences.map((preference) => (
                    <div
                      key={preference.id}
                      className="bg-bg/30 rounded-lg p-4 border border-surface/30 hover:bg-bg/50 transition-colors duration-150"
                    >
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <h4 className="font-medium text-text-primary">{preference.gameTitle}</h4>
                          <div className="flex items-center gap-2 mt-1">
                            <span className="px-2 py-1 bg-primary/20 text-primary text-xs font-medium rounded">
                              {preference.genre}
                            </span>
                            {preference.mood && (
                              <span className="px-2 py-1 bg-accent/20 text-accent text-xs font-medium rounded">
                                {preference.mood}
                              </span>
                            )}
                            <div className="flex items-center gap-1">
                              {[...Array(preference.rating)].map((_, i) => (
                                <Heart key={i} className="w-3 h-3 text-red-400 fill-current" />
                              ))}
                            </div>
                          </div>
                        </div>
                        <button
                          onClick={() => removePreference(preference.id)}
                          className="p-1 text-text-secondary hover:text-red-400 transition-colors duration-150"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                      {preference.notes && (
                        <p className="text-sm text-text-secondary">{preference.notes}</p>
                      )}
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Profile