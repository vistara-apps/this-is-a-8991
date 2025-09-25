import React from 'react'
import { Star, ExternalLink, Heart, Bookmark } from 'lucide-react'

const GameCard = ({ game, variant = 'compact' }) => {
  const isCompact = variant === 'compact'

  return (
    <div className={`
      bg-surface rounded-xl overflow-hidden hover:shadow-card transition-all duration-250 group
      ${isCompact ? 'h-auto' : 'h-full'}
    `}>
      {/* Game Image */}
      <div className="relative overflow-hidden">
        <img
          src={game.image}
          alt={game.title}
          className={`
            w-full object-cover transition-transform duration-250 group-hover:scale-105
            ${isCompact ? 'h-48' : 'h-56'}
          `}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-250" />
        
        {/* Action Buttons */}
        <div className="absolute top-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-250">
          <button className="p-2 bg-black/50 rounded-lg hover:bg-black/70 transition-colors duration-150">
            <Heart className="w-4 h-4 text-white" />
          </button>
          <button className="p-2 bg-black/50 rounded-lg hover:bg-black/70 transition-colors duration-150">
            <Bookmark className="w-4 h-4 text-white" />
          </button>
        </div>

        {/* Rating Badge */}
        <div className="absolute bottom-3 left-3 flex items-center gap-1 bg-black/70 px-2 py-1 rounded-lg">
          <Star className="w-3 h-3 text-yellow-400 fill-current" />
          <span className="text-white text-sm font-medium">{game.rating}</span>
        </div>
      </div>

      {/* Game Info */}
      <div className={`p-${isCompact ? '4' : '6'}`}>
        <h3 className={`font-semibold text-text-primary mb-2 ${isCompact ? 'text-lg' : 'text-xl'}`}>
          {game.title}
        </h3>
        
        {/* Genre Tags */}
        <div className="flex flex-wrap gap-2 mb-3">
          {game.genre.slice(0, isCompact ? 2 : 3).map((genre) => (
            <span
              key={genre}
              className="px-2 py-1 bg-primary/20 text-primary text-xs font-medium rounded-md"
            >
              {genre}
            </span>
          ))}
        </div>

        {/* Description */}
        <p className={`text-text-secondary mb-4 ${isCompact ? 'text-sm line-clamp-2' : 'text-base line-clamp-3'}`}>
          {game.description}
        </p>

        {/* Platform and Action */}
        <div className="flex items-center justify-between">
          <div className="flex flex-wrap gap-1">
            {game.platform.slice(0, 2).map((platform) => (
              <span
                key={platform}
                className="px-2 py-1 bg-surface/50 text-text-secondary text-xs rounded"
              >
                {platform}
              </span>
            ))}
          </div>
          
          <button className="flex items-center gap-1 text-accent hover:text-accent/80 transition-colors duration-150 text-sm font-medium">
            View
            <ExternalLink className="w-3 h-3" />
          </button>
        </div>

        {/* Recommendation Reasoning (for detailed variant) */}
        {!isCompact && game.reasoning && (
          <div className="mt-4 p-3 bg-bg/50 rounded-lg border border-surface/50">
            <h4 className="text-sm font-medium text-text-primary mb-1">Why we recommend this:</h4>
            <p className="text-xs text-text-secondary">{game.reasoning}</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default GameCard