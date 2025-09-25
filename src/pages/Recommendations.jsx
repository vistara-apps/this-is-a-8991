import React, { useState, useEffect } from 'react'
import { Sparkles, RefreshCw, Filter, Star, TrendingUp } from 'lucide-react'
import { useGame } from '../contexts/GameContext'
import { useUser } from '../contexts/UserContext'
import GameCard from '../components/GameCard'
import AIRecommendationEngine from '../components/AIRecommendationEngine'

const Recommendations = () => {
  const { 
    preferences, 
    recommendations, 
    generateRecommendations, 
    isLoading 
  } = useGame()
  const { subscriptionTier } = useUser()
  const [hasGeneratedToday, setHasGeneratedToday] = useState(false)
  const [showFilters, setShowFilters] = useState(false)
  const [filters, setFilters] = useState({
    genre: 'all',
    rating: 'all',
    platform: 'all'
  })

  const canGenerateRecommendations = subscriptionTier !== 'basic' || !hasGeneratedToday

  const handleGenerateRecommendations = async () => {
    if (!canGenerateRecommendations) return
    
    const userPrefs = preferences.map(p => p.genre)
    await generateRecommendations(userPrefs)
    
    if (subscriptionTier === 'basic') {
      setHasGeneratedToday(true)
    }
  }

  const filteredRecommendations = recommendations.filter(rec => {
    if (filters.genre !== 'all' && !rec.genre.includes(filters.genre)) return false
    if (filters.rating !== 'all') {
      const ratingFilter = parseFloat(filters.rating)
      if (rec.rating < ratingFilter) return false
    }
    if (filters.platform !== 'all' && !rec.platform.includes(filters.platform)) return false
    return true
  })

  return (
    <div className="min-h-screen p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-text-primary">AI Recommendations</h1>
              <p className="text-text-secondary">
                Personalized game suggestions powered by artificial intelligence
              </p>
            </div>
          </div>

          {/* Subscription Status */}
          {subscriptionTier === 'basic' && (
            <div className="bg-surface rounded-xl p-4 border border-primary/20">
              <div className="flex items-center gap-3">
                <Star className="w-5 h-5 text-primary" />
                <div>
                  <p className="text-text-primary font-medium">
                    {hasGeneratedToday 
                      ? 'Daily recommendation limit reached' 
                      : 'Free tier: 1 recommendation per day'
                    }
                  </p>
                  <p className="text-text-secondary text-sm">
                    Upgrade to Premium for unlimited AI recommendations
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {preferences.length === 0 ? (
          /* No Preferences State */
          <div className="bg-surface rounded-xl p-12 text-center">
            <Sparkles className="w-16 h-16 text-text-secondary mx-auto mb-6" />
            <h2 className="text-2xl font-semibold text-text-primary mb-4">
              Set up your gaming profile first
            </h2>
            <p className="text-text-secondary mb-6 max-w-md mx-auto">
              Tell us about games you've enjoyed so our AI can find perfect matches for your taste.
            </p>
            <a
              href="/profile"
              className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-lg hover:shadow-interactive transition-all duration-250"
            >
              <Sparkles className="w-4 h-4" />
              Create Profile
            </a>
          </div>
        ) : (
          <>
            {/* Controls */}
            <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center mb-8">
              <div className="flex gap-3">
                <button
                  onClick={handleGenerateRecommendations}
                  disabled={!canGenerateRecommendations || isLoading}
                  className={`
                    flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-all duration-250
                    ${canGenerateRecommendations && !isLoading
                      ? 'bg-gradient-to-r from-primary to-accent text-white hover:shadow-interactive'
                      : 'bg-surface text-text-secondary cursor-not-allowed'
                    }
                  `}
                >
                  {isLoading ? (
                    <RefreshCw className="w-4 h-4 animate-spin" />
                  ) : (
                    <Sparkles className="w-4 h-4" />
                  )}
                  {isLoading ? 'Generating...' : 'Get New Recommendations'}
                </button>

                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className="flex items-center gap-2 bg-surface text-text-primary px-4 py-3 rounded-lg hover:bg-surface/80 transition-colors duration-150"
                >
                  <Filter className="w-4 h-4" />
                  Filters
                </button>
              </div>

              {recommendations.length > 0 && (
                <div className="flex items-center gap-2 text-text-secondary">
                  <TrendingUp className="w-4 h-4" />
                  <span className="text-sm">
                    {filteredRecommendations.length} recommendations
                  </span>
                </div>
              )}
            </div>

            {/* Filters */}
            {showFilters && (
              <div className="bg-surface rounded-xl p-6 mb-8">
                <h3 className="text-lg font-semibold text-text-primary mb-4">Filter Recommendations</h3>
                <div className="grid sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-text-secondary mb-2">
                      Genre
                    </label>
                    <select
                      value={filters.genre}
                      onChange={(e) => setFilters(prev => ({ ...prev, genre: e.target.value }))}
                      className="w-full p-3 bg-bg rounded-lg border border-surface/50 text-text-primary focus:border-primary focus:outline-none transition-colors duration-150"
                    >
                      <option value="all">All Genres</option>
                      <option value="Action">Action</option>
                      <option value="Adventure">Adventure</option>
                      <option value="RPG">RPG</option>
                      <option value="Platformer">Platformer</option>
                      <option value="Puzzle">Puzzle</option>
                      <option value="Indie">Indie</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-text-secondary mb-2">
                      Minimum Rating
                    </label>
                    <select
                      value={filters.rating}
                      onChange={(e) => setFilters(prev => ({ ...prev, rating: e.target.value }))}
                      className="w-full p-3 bg-bg rounded-lg border border-surface/50 text-text-primary focus:border-primary focus:outline-none transition-colors duration-150"
                    >
                      <option value="all">Any Rating</option>
                      <option value="4.0">4.0+ Stars</option>
                      <option value="4.5">4.5+ Stars</option>
                      <option value="4.8">4.8+ Stars</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-text-secondary mb-2">
                      Platform
                    </label>
                    <select
                      value={filters.platform}
                      onChange={(e) => setFilters(prev => ({ ...prev, platform: e.target.value }))}
                      className="w-full p-3 bg-bg rounded-lg border border-surface/50 text-text-primary focus:border-primary focus:outline-none transition-colors duration-150"
                    >
                      <option value="all">All Platforms</option>
                      <option value="Steam">Steam</option>
                      <option value="Switch">Nintendo Switch</option>
                      <option value="PlayStation">PlayStation</option>
                      <option value="Xbox">Xbox</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            {/* AI Recommendation Engine */}
            <AIRecommendationEngine />

            {/* Recommendations Grid */}
            {isLoading ? (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="bg-surface rounded-xl p-6 animate-pulse">
                    <div className="bg-bg/50 h-48 rounded-lg mb-4" />
                    <div className="bg-bg/50 h-4 rounded mb-2" />
                    <div className="bg-bg/50 h-3 rounded w-3/4 mb-4" />
                    <div className="flex gap-2 mb-3">
                      <div className="bg-bg/50 h-6 w-16 rounded" />
                      <div className="bg-bg/50 h-6 w-20 rounded" />
                    </div>
                    <div className="bg-bg/50 h-3 rounded mb-2" />
                    <div className="bg-bg/50 h-3 rounded w-2/3" />
                  </div>
                ))}
              </div>
            ) : recommendations.length === 0 ? (
              <div className="bg-surface rounded-xl p-12 text-center">
                <Sparkles className="w-16 h-16 text-text-secondary mx-auto mb-6" />
                <h2 className="text-2xl font-semibold text-text-primary mb-4">
                  Ready for AI recommendations
                </h2>
                <p className="text-text-secondary mb-6">
                  Click the button above to generate personalized game recommendations based on your preferences.
                </p>
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredRecommendations.map((game) => (
                  <GameCard key={game.recommendationId} game={game} variant="detailed" />
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}

export default Recommendations