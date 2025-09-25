import React, { useState } from 'react'
import { Brain, Zap, Target, TrendingUp } from 'lucide-react'

const AIRecommendationEngine = () => {
  const [isAnalyzing, setIsAnalyzing] = useState(false)

  const features = [
    {
      icon: Brain,
      title: 'Deep Learning Analysis',
      description: 'Our AI analyzes thousands of game features, user reviews, and play patterns to understand what makes games appealing.',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: Target,
      title: 'Preference Matching',
      description: 'Advanced algorithms match your gaming history and stated preferences with our comprehensive game database.',
      color: 'from-primary to-accent'
    },
    {
      icon: TrendingUp,
      title: 'Niche Discovery',
      description: 'Specialized in finding hidden gems and indie titles that mainstream recommendation systems often miss.',
      color: 'from-accent to-primary'
    },
    {
      icon: Zap,
      title: 'Real-time Updates',
      description: 'Continuously learns from your feedback and gaming community trends to improve recommendation accuracy.',
      color: 'from-yellow-500 to-orange-500'
    }
  ]

  return (
    <div className="bg-gradient-to-br from-surface to-bg rounded-xl p-8 mb-8 border border-surface/50">
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center mx-auto mb-4">
          <Brain className="w-8 h-8 text-white" />
        </div>
        <h2 className="text-2xl font-bold text-text-primary mb-2">
          How Our AI Works
        </h2>
        <p className="text-text-secondary max-w-2xl mx-auto">
          Our recommendation engine uses advanced machine learning to discover games that perfectly match your unique gaming preferences.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {features.map((feature, index) => {
          const Icon = feature.icon
          return (
            <div
              key={feature.title}
              className="bg-bg/30 rounded-xl p-6 hover:bg-bg/50 transition-all duration-250 animate-slide-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4`}>
                <Icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-text-primary mb-3">
                {feature.title}
              </h3>
              <p className="text-text-secondary text-sm">
                {feature.description}
              </p>
            </div>
          )
        })}
      </div>

      <div className="mt-8 p-6 bg-primary/10 rounded-xl border border-primary/20">
        <div className="flex items-center gap-3 mb-3">
          <Zap className="w-5 h-5 text-primary" />
          <span className="text-primary font-semibold">AI Powered Insights</span>
        </div>
        <p className="text-text-secondary text-sm">
          Our AI considers over 50+ game attributes including gameplay mechanics, narrative style, 
          visual aesthetics, difficulty curve, and community sentiment to ensure each recommendation 
          truly matches your gaming DNA.
        </p>
      </div>
    </div>
  )
}

export default AIRecommendationEngine