import React from 'react'
import { Link } from 'react-router-dom'
import { Sparkles, Users, TrendingUp, Crown, ArrowRight } from 'lucide-react'
import { useUser } from '../contexts/UserContext'
import GameCard from '../components/GameCard'
import { useGame } from '../contexts/GameContext'

const Home = () => {
  const { user, subscriptionTier } = useUser()
  const { mockGames } = useGame()

  const features = [
    {
      icon: Sparkles,
      title: 'AI-Powered Recommendations',
      description: 'Discover niche games perfectly tailored to your unique gaming preferences',
      color: 'from-primary to-accent'
    },
    {
      icon: Users,
      title: 'Community Discovery',
      description: 'Connect with like-minded gamers and share gaming experiences',
      color: 'from-accent to-primary'
    },
    {
      icon: TrendingUp,
      title: 'Trending Indies',
      description: 'Stay updated on the latest indie gems before they go mainstream',
      color: 'from-purple-500 to-pink-500'
    }
  ]

  const subscriptionTiers = [
    {
      name: 'Basic',
      price: 'Free',
      features: ['Limited recommendations', 'Basic game discovery', 'Community access'],
      current: subscriptionTier === 'basic'
    },
    {
      name: 'Premium',
      price: '$5/month',
      features: ['Unlimited AI recommendations', 'Advanced filters', 'Priority support'],
      current: subscriptionTier === 'premium',
      popular: true
    },
    {
      name: 'Pro',
      price: '$10/month',
      features: ['Game night scheduling', 'Collaborative journal', 'Early access features'],
      current: subscriptionTier === 'pro'
    }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-bg via-surface to-bg">
        <div className="max-w-7xl mx-auto text-center">
          <div className="animate-fade-in">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-text-primary mb-6">
              Find Your Next
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent"> Favorite Game</span>
            </h1>
            <p className="text-xl text-text-secondary mb-8 max-w-3xl mx-auto">
              Discover niche and indie games perfectly matched to your gaming preferences with our AI-powered recommendation engine.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/recommendations"
                className="bg-gradient-to-r from-primary to-accent text-white px-8 py-4 rounded-xl font-semibold hover:shadow-interactive transition-all duration-250 flex items-center justify-center gap-2"
              >
                Get Recommendations
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/profile"
                className="bg-surface text-text-primary px-8 py-4 rounded-xl font-semibold hover:bg-surface/80 transition-all duration-250 border border-surface/50"
              >
                Set Up Profile
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-text-primary text-center mb-12">
            Why GameMatch AI?
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <div
                  key={feature.title}
                  className="bg-surface rounded-xl p-8 hover:shadow-card transition-all duration-250 animate-slide-up"
                  style={{ animationDelay: `${index * 150}ms` }}
                >
                  <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${feature.color} flex items-center justify-center mb-6`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-text-primary mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-text-secondary">
                    {feature.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Featured Games */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-surface/30">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-text-primary text-center mb-12">
            Featured Indie Gems
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {mockGames.slice(0, 4).map((game) => (
              <GameCard key={game.id} game={game} variant="compact" />
            ))}
          </div>
          <div className="text-center mt-8">
            <Link
              to="/discovery"
              className="text-primary hover:text-accent transition-colors duration-150 font-medium flex items-center gap-2 justify-center"
            >
              Explore More Games
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Subscription Plans */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-text-primary text-center mb-4">
            Choose Your Plan
          </h2>
          <p className="text-text-secondary text-center mb-12 max-w-2xl mx-auto">
            Start with our free plan and upgrade anytime to unlock advanced AI features and premium tools.
          </p>
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {subscriptionTiers.map((tier) => (
              <div
                key={tier.name}
                className={`
                  relative bg-surface rounded-xl p-8 transition-all duration-250
                  ${tier.current 
                    ? 'ring-2 ring-primary shadow-interactive' 
                    : 'hover:shadow-card'
                  }
                  ${tier.popular ? 'scale-105' : ''}
                `}
              >
                {tier.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <div className="bg-gradient-to-r from-primary to-accent text-white px-4 py-1 rounded-full text-sm font-medium flex items-center gap-1">
                      <Crown className="w-3 h-3" />
                      Most Popular
                    </div>
                  </div>
                )}
                <h3 className="text-xl font-semibold text-text-primary mb-2">
                  {tier.name}
                </h3>
                <div className="text-3xl font-bold text-text-primary mb-6">
                  {tier.price}
                </div>
                <ul className="space-y-3 mb-8">
                  {tier.features.map((feature) => (
                    <li key={feature} className="text-text-secondary flex items-center gap-3">
                      <div className="w-2 h-2 bg-accent rounded-full" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <button
                  className={`
                    w-full py-3 px-4 rounded-lg font-medium transition-all duration-250
                    ${tier.current
                      ? 'bg-surface/50 text-text-secondary cursor-not-allowed'
                      : tier.popular
                      ? 'bg-gradient-to-r from-primary to-accent text-white hover:shadow-interactive'
                      : 'bg-surface border border-surface/50 text-text-primary hover:bg-surface/80'
                    }
                  `}
                  disabled={tier.current}
                >
                  {tier.current ? 'Current Plan' : 'Upgrade'}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home