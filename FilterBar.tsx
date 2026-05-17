'use client';

import { motion } from 'framer-motion';
import { RefreshCw, SlidersHorizontal } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { Platform } from '@/types';

interface FilterBarProps {
  filter: Platform;
  onFilterChange: (f: Platform) => void;
  onRefresh: () => void;
  loading: boolean;
  lastUpdated: string | null;
}

const FILTERS: { value: Platform; label: string; emoji: string }[] = [
  { value: 'all', label: 'All Platforms', emoji: '🎮' },
  { value: 'epic', label: 'Epic Games', emoji: '⚡' },
  { value: 'steam', label: 'Steam', emoji: '🔵' },
];

export default function FilterBar({
  filter,
  onFilterChange,
  onRefresh,
  loading,
  lastUpdated,
}: FilterBarProps) {
  const lastUpdateText = lastUpdated
    ? new Date(lastUpdated).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
    : null;

  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
      {/* Filter buttons */}
      <div className="flex items-center gap-1 p-1 bg-bg-card border border-border-subtle rounded-xl">
        <SlidersHorizontal className="w-4 h-4 text-text-muted ml-2 mr-1 flex-shrink-0" />
        {FILTERS.map((f) => (
          <button
            key={f.value}
            onClick={() => onFilterChange(f.value)}
            className={cn(
              'relative px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300',
              filter === f.value
                ? 'text-text-primary'
                : 'text-text-secondary hover:text-text-primary'
            )}
          >
            {filter === f.value && (
              <motion.div
                layoutId="filter-pill"
                className="absolute inset-0 bg-accent-cyan/15 border border-accent-cyan/30 rounded-lg"
                transition={{ type: 'spring', bounce: 0.2, duration: 0.4 }}
              />
            )}
            <span className="relative flex items-center gap-1.5">
              <span>{f.emoji}</span>
              <span className="hidden sm:inline">{f.label}</span>
              <span className="sm:hidden">{f.value === 'all' ? 'All' : f.label.split(' ')[0]}</span>
            </span>
          </button>
        ))}
      </div>

      {/* Refresh */}
      <div className="flex items-center gap-3">
        {lastUpdateText && (
          <span className="text-text-muted text-xs font-mono hidden sm:block">
            Updated {lastUpdateText}
          </span>
        )}
        <button
          onClick={onRefresh}
          disabled={loading}
          className={cn(
            'flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300',
            'bg-bg-card border border-border hover:border-accent-cyan/50 text-text-secondary hover:text-accent-cyan',
            loading && 'opacity-50 cursor-not-allowed'
          )}
        >
          <RefreshCw className={cn('w-4 h-4', loading && 'animate-spin')} />
          <span className="hidden sm:inline">Refresh</span>
        </button>
      </div>
    </div>
  );
}
