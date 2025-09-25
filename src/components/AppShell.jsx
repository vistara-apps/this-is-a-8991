import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { 
  Home, 
  User, 
  Sparkles, 
  Compass, 
  Calendar,
  Menu,
  X,
  Crown
} from 'lucide-react'
import { useUser } from '../contexts/UserContext'

const AppShell = ({ children }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const location = useLocation()
  const { user, subscriptionTier } = useUser()

  const navigation = [
    { name: 'Home', href: '/', icon: Home },
    { name: 'Profile', href: '/profile', icon: User },
    { name: 'Recommendations', href: '/recommendations', icon: Sparkles },
    { name: 'Discovery', href: '/discovery', icon: Compass },
    { name: 'Scheduler', href: '/scheduler', icon: Calendar, premium: true },
  ]

  const isActive = (href) => location.pathname === href

  const isPremiumFeature = (item) => item.premium && subscriptionTier === 'basic'

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-surface border-b border-surface/50 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-text-primary">GameMatch AI</span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-1">
              {navigation.map((item) => {
                const Icon = item.icon
                return (
                  <Link
                    key={item.name}
                    to={item.href}
                    className={`
                      flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-all duration-150
                      ${isActive(item.href)
                        ? 'bg-primary text-white shadow-interactive'
                        : isPremiumFeature(item)
                        ? 'text-text-secondary hover:text-text-primary hover:bg-surface/50 opacity-60'
                        : 'text-text-secondary hover:text-text-primary hover:bg-surface/50'
                      }
                    `}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{item.name}</span>
                    {isPremiumFeature(item) && (
                      <Crown className="w-3 h-3 text-accent" />
                    )}
                  </Link>
                )
              })}
            </nav>

            {/* Subscription Badge */}
            <div className="hidden md:flex items-center space-x-4">
              <div className={`
                px-3 py-1 rounded-full text-xs font-medium
                ${subscriptionTier === 'basic' 
                  ? 'bg-surface text-text-secondary' 
                  : subscriptionTier === 'premium'
                  ? 'bg-primary/20 text-primary'
                  : 'bg-accent/20 text-accent'
                }
              `}>
                {subscriptionTier.charAt(0).toUpperCase() + subscriptionTier.slice(1)}
              </div>
              {user && (
                <div className="text-sm text-text-secondary">
                  {user.username}
                </div>
              )}
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 text-text-secondary hover:text-text-primary"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-surface border-t border-surface/50">
            <div className="px-4 py-3 space-y-1">
              {navigation.map((item) => {
                const Icon = item.icon
                return (
                  <Link
                    key={item.name}
                    to={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`
                      flex items-center space-x-3 px-3 py-3 rounded-md text-base font-medium transition-all duration-150
                      ${isActive(item.href)
                        ? 'bg-primary text-white'
                        : isPremiumFeature(item)
                        ? 'text-text-secondary opacity-60'
                        : 'text-text-secondary hover:text-text-primary hover:bg-surface/50'
                      }
                    `}
                  >
                    <Icon className="w-5 h-5" />
                    <span>{item.name}</span>
                    {isPremiumFeature(item) && (
                      <Crown className="w-4 h-4 text-accent ml-auto" />
                    )}
                  </Link>
                )
              })}
              <div className="pt-3 border-t border-surface/50 mt-3">
                <div className="flex items-center justify-between px-3">
                  <span className="text-sm text-text-secondary">Subscription</span>
                  <div className={`
                    px-2 py-1 rounded-full text-xs font-medium
                    ${subscriptionTier === 'basic' 
                      ? 'bg-surface text-text-secondary' 
                      : subscriptionTier === 'premium'
                      ? 'bg-primary/20 text-primary'
                      : 'bg-accent/20 text-accent'
                    }
                  `}>
                    {subscriptionTier.charAt(0).toUpperCase() + subscriptionTier.slice(1)}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>
    </div>
  )
}

export default AppShell