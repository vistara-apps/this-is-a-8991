import React, { createContext, useContext, useState, useEffect } from 'react'

const UserContext = createContext()

export const useUser = () => {
  const context = useContext(UserContext)
  if (!context) {
    throw new Error('useUser must be used within a UserProvider')
  }
  return context
}

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [subscriptionTier, setSubscriptionTier] = useState('basic')

  // Mock user data for demo
  useEffect(() => {
    const mockUser = {
      userId: '1',
      username: 'GamerPro',
      email: 'gamer@example.com',
      subscriptionTier: 'basic',
      createdAt: new Date().toISOString(),
    }
    setUser(mockUser)
    setIsAuthenticated(true)
    setSubscriptionTier(mockUser.subscriptionTier)
  }, [])

  const login = (userData) => {
    setUser(userData)
    setIsAuthenticated(true)
    setSubscriptionTier(userData.subscriptionTier || 'basic')
  }

  const logout = () => {
    setUser(null)
    setIsAuthenticated(false)
    setSubscriptionTier('basic')
  }

  const updateSubscription = (tier) => {
    setSubscriptionTier(tier)
    if (user) {
      setUser({ ...user, subscriptionTier: tier })
    }
  }

  const value = {
    user,
    isAuthenticated,
    subscriptionTier,
    login,
    logout,
    updateSubscription,
  }

  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  )
}