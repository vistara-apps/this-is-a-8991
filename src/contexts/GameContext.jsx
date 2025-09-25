import React, { createContext, useContext, useState } from 'react'

const GameContext = createContext()

export const useGame = () => {
  const context = useContext(GameContext)
  if (!context) {
    throw new Error('useGame must be used within a GameProvider')
  }
  return context
}

export const GameProvider = ({ children }) => {
  const [preferences, setPreferences] = useState([])
  const [recommendations, setRecommendations] = useState([])
  const [gameLibrary, setGameLibrary] = useState([])
  const [isLoading, setIsLoading] = useState(false)

  // Mock game data
  const mockGames = [
    {
      id: '1',
      title: 'Hollow Knight',
      genre: ['Metroidvania', 'Platformer'],
      description: 'A challenging 2D adventure through a vast, interconnected underground kingdom.',
      rating: 4.8,
      platform: ['Steam', 'Switch'],
      tags: ['Indie', 'Dark', 'Challenging'],
      image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=400&h=300&fit=crop'
    },
    {
      id: '2',
      title: 'Celeste',
      genre: ['Platformer', 'Indie'],
      description: 'A narrative-driven platformer about climbing a mountain and overcoming anxiety.',
      rating: 4.9,
      platform: ['Steam', 'Switch', 'PlayStation'],
      tags: ['Story-Rich', 'Difficult', 'Emotional'],
      image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=400&h=300&fit=crop'
    },
    {
      id: '3',
      title: 'A Short Hike',
      genre: ['Adventure', 'Relaxing'],
      description: 'A peaceful exploration game about hiking to the top of a mountain.',
      rating: 4.7,
      platform: ['Steam', 'Switch'],
      tags: ['Relaxing', 'Short', 'Beautiful'],
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop'
    },
    {
      id: '4',
      title: 'Inscryption',
      genre: ['Card Game', 'Horror', 'Puzzle'],
      description: 'A mind-bending card-based horror game with multiple layers of mystery.',
      rating: 4.6,
      platform: ['Steam'],
      tags: ['Horror', 'Card Game', 'Meta', 'Puzzle'],
      image: 'https://images.unsplash.com/photo-1606092195730-5d7b9af1efc5?w=400&h=300&fit=crop'
    }
  ]

  const addPreference = (preference) => {
    setPreferences(prev => [...prev, { ...preference, id: Date.now().toString() }])
  }

  const updatePreference = (id, updates) => {
    setPreferences(prev => prev.map(pref => 
      pref.id === id ? { ...pref, ...updates } : pref
    ))
  }

  const removePreference = (id) => {
    setPreferences(prev => prev.filter(pref => pref.id !== id))
  }

  const generateRecommendations = async (userPreferences) => {
    setIsLoading(true)
    try {
      // Simulate AI processing delay
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      // Mock AI recommendations based on preferences
      const aiRecommendations = mockGames.map(game => ({
        ...game,
        recommendationId: `rec_${game.id}_${Date.now()}`,
        reasoning: `Based on your love for ${userPreferences.join(', ')}, this ${game.genre.join('/')} game offers ${game.tags.join(', ')} gameplay that matches your preferences.`,
        score: Math.random() * 0.3 + 0.7, // 0.7-1.0 range
        generatedAt: new Date().toISOString()
      }))
      
      setRecommendations(aiRecommendations)
      return aiRecommendations
    } catch (error) {
      console.error('Error generating recommendations:', error)
      return []
    } finally {
      setIsLoading(false)
    }
  }

  const value = {
    preferences,
    recommendations,
    gameLibrary,
    mockGames,
    isLoading,
    addPreference,
    updatePreference,
    removePreference,
    generateRecommendations,
  }

  return (
    <GameContext.Provider value={value}>
      {children}
    </GameContext.Provider>
  )
}