import React, { useState } from 'react'
import { Compass, TrendingUp, Clock, Star, Filter } from 'lucide-react'
import { useGame } from '../contexts/GameContext'
import GameCard from '../components/GameCard'

const Discovery = () => {
  const { mockGames } = useGame()
  const [activeCategory, setActiveCategory] = useState('trending')
  const [sortBy, setSortBy] = useState('rating')

  const categories = [
    { id: 'trending', name: 'Trending Now', icon: TrendingUp },
    { id: 'new', name: 'New Releases', icon: Clock },
    { id: 'top', name: 'Top Rated', icon: Star },
    { id: 'hidden', name: 'Hidden Gems', icon: Compass }
  ]

  const curatedCollections = [
    {
      title: 'Atmospheric Indie Adventures',
      description: 'Games that create immersive worlds through stunning visuals and sound design',
      games: mockGames.slice(0, 2),
      color: 'from-purple-500 to-pink-500'
    },
    {
      title: 'Challenging Platformers',
      description: 'Test your skills with these precision-demanding platforming experiences',
      games: mockGames.slice(1, 3),
      color: 'from-primary to-accent'
    },
    {
      title: 'Cozy Gaming Experience',
      description: 'Relaxing games perfect for unwinding after a long day',
      games: mockGames.slice(2, 4),
      color: 'from-green-500 to-teal-500'
    }
  ]

  const sortedGames = [...mockGames].sort((a, b) => {
    switch (sortBy) {
      case 'rating':
        return b.rating - a.rating
      case 'title':
        return a.title.localeCompare(b.title)
      case 'genre':
        return a.genre[0].localeCompare(b.genre[0])
      default:
        return 0
    }
  })

  return (
    <div className="min-h-screen p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-gradient-to-br from-accent to-primary rounded-xl flex items-center justify-center">
              <Compass className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-text-primary">Game Discovery</h1>
              <p className="text-text-secondary">
                Explore curated collections and trending indie games
              </p>
            </div>
          </div>
        </div>

        {/* Categories */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-2 mb-6">
            {categories.map((category) => {
              const Icon = category.icon
              return (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`
                    flex items-center gap-2 px-4 py-3 rounded-lg font-medium transition-all duration-250
                    ${activeCategory === category.id
                      ? 'bg-primary text-white shadow-interactive'
                      : 'bg-surface text-text-secondary hover:text-text-primary hover:bg-surface/80'
                    }
                  `}
                >
                  <Icon className="w-4 h-4" />
                  {category.name}
                </button>
              )
            })}
          </div>

          {/* Sort Controls */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-text-secondary" />
              <span className="text-sm text-text-secondary">Sort by:</span>
            </div>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-surface text-text-primary px-3 py-2 rounded-lg border border-surface/50 focus:border-primary focus:outline-none transition-colors duration-150"
            >
              <option value="rating">Rating</option>
              <option value="title">Title</option>
              <option value="genre">Genre</option>
            </select>
          </div>
        </div>

        {/* Curated Collections */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-text-primary mb-6">Curated Collections</h2>
          <div className="space-y-8">
            {curatedCollections.map((collection, index) => (
              <div
                key={collection.title}
                className="bg-surface rounded-xl p-6 hover:shadow-card transition-all duration-250 animate-slide-up"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-semibold text-text-primary mb-2">
                      {collection.title}
                    </h3>
                    <p className="text-text-secondary max-w-2xl">
                      {collection.description}
                    </p>
                  </div>
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${collection.color} flex items-center justify-center`}>
                    <Compass className="w-6 h-6 text-white" />
                  </div>
                </div>
                
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                  {collection.games.map((game) => (
                    <GameCard key={game.id} game={game} variant="compact" />
                  ))}
                  <div className="flex items-center justify-center bg-bg/30 rounded-xl border-2 border-dashed border-surface/50 hover:border-primary/50 transition-colors duration-250 min-h-[200px]">
                    <div className="text-center">
                      <div className="w-12 h-12 bg-surface rounded-xl flex items-center justify-center mx-auto mb-3">
                        <TrendingUp className="w-6 h-6 text-text-secondary" />
                      </div>
                      <p className="text-text-secondary text-sm font-medium">View All</p>
                      <p className="text-text-secondary text-xs">12 more games</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* All Games Grid */}
        <div>
          <h2 className="text-2xl font-bold text-text-primary mb-6">
            {categories.find(cat => cat.id === activeCategory)?.name} Games
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {sortedGames.map((game, index) => (
              <div
                key={game.id}
                className="animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <GameCard game={game} variant="compact" />
              </div>
            ))}
          </div>
        </div>

        {/* Load More */}
        <div className="text-center mt-12">
          <button className="bg-surface text-text-primary px-8 py-4 rounded-xl font-medium hover:bg-surface/80 transition-colors duration-150 border border-surface/50">
            Load More Games
          </button>
        </div>
      </div>
    </div>
  )
}

export default Discovery