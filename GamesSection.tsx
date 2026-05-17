'use client';

import { useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Gift, Clock, Zap, Frown } from 'lucide-react';
import GameCard from '@/components/game/GameCard';
import { GameSkeletonGrid } from '@/components/ui/Skeleton';
import SectionHeader from '@/components/ui/SectionHeader';
import FilterBar from '@/components/ui/FilterBar';
import SearchBar from '@/components/ui/SearchBar';
import ErrorState from '@/components/ui/ErrorState';
import { useGames } from '@/hooks/useGames';

export default function GamesSection() {
  const {
    freeNow,
    upcoming,
    discounted,
    loading,
    error,
    filter,
    searchQuery,
    lastUpdated,
    hasMore,
    loadMore,
    setFilter,
    setSearchQuery,
    refresh,
  } = useGames();

  const loaderRef = useRef<HTMLDivElement>(null);

  const handleObserver = useCallback(
    (entries: IntersectionObserverEntry[]) => {
      if (entries[0].isIntersecting && hasMore && !loading) {
        loadMore();
      }
    },
    [hasMore, loading, loadMore]
  );

  const refCallback = useCallback(
    (node: HTMLDivElement | null) => {
      if (!node) return;
      const observer = new IntersectionObserver(handleObserver, { threshold: 0.1 });
      observer.observe(node);
    },
    [handleObserver]
  );

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
      {/* Search */}
      <SearchBar value={searchQuery} onChange={setSearchQuery} />

      {/* Filter */}
      <FilterBar
        filter={filter}
        onFilterChange={setFilter}
        onRefresh={refresh}
        loading={loading}
        lastUpdated={lastUpdated}
      />

      {error && <ErrorState message={error} onRetry={refresh} />}

      {/* Free Now */}
      {(loading || freeNow.length > 0) && (
        <div className="mb-16" id="free-now">
          <SectionHeader
            title="Free Now"
            subtitle="Claim these games for free — limited time only"
            count={freeNow.length}
            icon={Gift}
            iconColor="text-accent-green"
            id="free-now"
          />
          {loading ? (
            <GameSkeletonGrid count={8} />
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                {freeNow.map((game, i) => (
                  <GameCard key={game.id} game={game} index={i} />
                ))}
              </div>
              {/* Infinite scroll trigger */}
              {hasMore && <div ref={refCallback} className="h-4 mt-8" />}
              {!hasMore && freeNow.length > 0 && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center text-text-muted text-sm mt-8 py-4 border-t border-border-subtle"
                >
                  ✓ All {freeNow.length} free games loaded
                </motion.p>
              )}
            </>
          )}
        </div>
      )}

      {/* Upcoming Free */}
      {(loading || upcoming.length > 0) && (
        <div className="mb-16" id="upcoming">
          <SectionHeader
            title="Upcoming Free Games"
            subtitle="Mark your calendar — these games will be free soon"
            count={upcoming.length}
            icon={Clock}
            iconColor="text-accent-cyan"
            id="upcoming"
          />
          {loading ? (
            <GameSkeletonGrid count={4} />
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {upcoming.map((game, i) => (
                <GameCard key={game.id} game={game} index={i} />
              ))}
            </div>
          )}
        </div>
      )}

      {/* Heavy Discounts */}
      {!loading && discounted.length > 0 && (
        <div className="mb-16">
          <SectionHeader
            title="Heavy Discounts"
            subtitle="Not 100% free but deeply discounted right now"
            count={discounted.length}
            icon={Zap}
            iconColor="text-accent-orange"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {discounted.map((game, i) => (
              <GameCard key={game.id} game={game} index={i} />
            ))}
          </div>
        </div>
      )}

      {/* Empty state */}
      {!loading && !error && freeNow.length === 0 && upcoming.length === 0 && discounted.length === 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-center justify-center py-24 text-center"
        >
          <div className="w-16 h-16 rounded-2xl bg-bg-card border border-border-subtle flex items-center justify-center mb-4">
            <Frown className="w-8 h-8 text-text-muted" />
          </div>
          <h3 className="text-text-primary font-display font-bold text-xl mb-2">No games found</h3>
          <p className="text-text-secondary text-sm max-w-xs">
            {searchQuery
              ? `No games match "${searchQuery}". Try a different search.`
              : 'No free games available right now. Check back soon!'}
          </p>
        </motion.div>
      )}
    </section>
  );
}
