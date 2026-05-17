'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { ExternalLink, Clock, Tag, Zap } from 'lucide-react';
import { formatPrice, timeUntil, truncate, cn } from '@/lib/utils';
import type { Game } from '@/types';

interface GameCardProps {
  game: Game;
  index?: number;
}

const PLATFORM_CONFIG = {
  epic: {
    label: 'Epic Games',
    bg: 'from-violet-900/40 to-bg-card',
    badge: 'bg-violet-500/20 text-violet-300 border-violet-500/30',
    accent: '#7B2FBE',
    glow: 'hover:shadow-[0_8px_40px_rgba(123,47,190,0.25)]',
  },
  steam: {
    label: 'Steam',
    bg: 'from-blue-900/40 to-bg-card',
    badge: 'bg-blue-500/20 text-blue-300 border-blue-500/30',
    accent: '#1B5EA6',
    glow: 'hover:shadow-[0_8px_40px_rgba(27,94,166,0.25)]',
  },
};

export default function GameCard({ game, index = 0 }: GameCardProps) {
  const platform = PLATFORM_CONFIG[game.platform];
  const timeLeft = timeUntil(game.endDate);
  const isUrgent = game.endDate
    ? new Date(game.endDate).getTime() - Date.now() < 48 * 60 * 60 * 1000
    : false;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        'group relative rounded-2xl overflow-hidden border border-border-subtle bg-bg-card',
        'transition-all duration-500',
        platform.glow,
        'hover:border-border hover:-translate-y-1'
      )}
    >
      {/* Card shine */}
      <div className="absolute inset-0 bg-card-shine opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-10" />

      {/* Thumbnail */}
      <div className="relative aspect-[16/9] overflow-hidden">
        <div className={`absolute inset-0 bg-gradient-to-br ${platform.bg} z-0`} />
        {game.thumbnail ? (
          <Image
            src={game.thumbnail}
            alt={game.title}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = 'none';
            }}
          />
        ) : null}

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-bg-card/80 via-transparent to-transparent z-10" />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex gap-2 z-20">
          <span
            className={cn(
              'px-2.5 py-1 rounded-full text-xs font-semibold border',
              platform.badge
            )}
          >
            {platform.label}
          </span>
          {game.status === 'free' && (
            <span className="px-2.5 py-1 rounded-full text-xs font-bold border bg-accent-green/20 text-accent-green border-accent-green/30 flex items-center gap-1">
              <Zap className="w-2.5 h-2.5" />
              FREE
            </span>
          )}
          {game.status === 'upcoming' && (
            <span className="px-2.5 py-1 rounded-full text-xs font-bold border bg-accent-cyan/20 text-accent-cyan border-accent-cyan/30">
              SOON
            </span>
          )}
          {game.status === 'discounted' && game.discountPercent > 0 && (
            <span className="px-2.5 py-1 rounded-full text-xs font-bold border bg-accent-orange/20 text-accent-orange border-accent-orange/30">
              -{game.discountPercent}%
            </span>
          )}
        </div>

        {/* Urgent timer */}
        {timeLeft && isUrgent && (
          <div className="absolute top-3 right-3 z-20 flex items-center gap-1.5 px-2.5 py-1 bg-accent-red/20 border border-accent-red/30 rounded-full text-accent-red text-xs font-mono">
            <Clock className="w-3 h-3 animate-pulse" />
            {timeLeft}
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        <Link href={`/game/${encodeURIComponent(game.id)}`} className="block group/title">
          <h3 className="font-display font-bold text-text-primary text-lg leading-tight mb-2 group-hover/title:text-accent-cyan transition-colors line-clamp-1">
            {game.title}
          </h3>
        </Link>

        {game.description && (
          <p className="text-text-secondary text-sm leading-relaxed mb-4 line-clamp-2">
            {truncate(game.description, 120)}
          </p>
        )}

        {/* Genres */}
        {game.genres && game.genres.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-4">
            {game.genres.slice(0, 3).map((genre) => (
              <span
                key={genre}
                className="flex items-center gap-1 px-2 py-0.5 text-[11px] text-text-muted bg-bg-elevated rounded-full border border-border-subtle"
              >
                <Tag className="w-2.5 h-2.5" />
                {genre}
              </span>
            ))}
          </div>
        )}

        {/* Price & CTA */}
        <div className="flex items-center justify-between mt-auto pt-3 border-t border-border-subtle">
          <div className="flex items-center gap-3">
            {game.originalPrice > 0 && game.discountPercent > 0 ? (
              <>
                <span className="text-text-muted text-sm line-through">
                  {formatPrice(game.originalPrice)}
                </span>
                <span className="font-display font-black text-accent-green text-lg">
                  {formatPrice(game.discountedPrice)}
                </span>
              </>
            ) : (
              <span className="font-display font-black text-accent-green text-lg">FREE</span>
            )}
          </div>

          <a
            href={game.storeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              'flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold transition-all duration-300',
              'bg-accent-cyan/10 text-accent-cyan border border-accent-cyan/20',
              'hover:bg-accent-cyan hover:text-bg-primary hover:shadow-glow-cyan'
            )}
          >
            Claim
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>

        {/* Expiry */}
        {timeLeft && !isUrgent && (
          <div className="flex items-center gap-1.5 mt-3 text-text-muted text-xs">
            <Clock className="w-3 h-3" />
            <span>{timeLeft}</span>
          </div>
        )}
        {game.status === 'upcoming' && game.startDate && (
          <div className="flex items-center gap-1.5 mt-3 text-accent-cyan text-xs">
            <Clock className="w-3 h-3" />
            <span>Starts: {new Date(game.startDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
          </div>
        )}
      </div>
    </motion.div>
  );
}
