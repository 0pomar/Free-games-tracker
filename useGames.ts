'use client';

import { useEffect, useCallback, useRef } from 'react';
import { useGamesStore } from '@/store/gamesStore';
import toast from 'react-hot-toast';
import type { Game } from '@/types';

const ITEMS_PER_PAGE = 12;

export function useGames() {
  const store = useGamesStore();
  const fetchedRef = useRef(false);

  const fetchGames = useCallback(async (showToast = false) => {
    store.setLoading(true);
    store.setError(null);

    try {
      const [epicRes, steamRes] = await Promise.allSettled([
        fetch('/api/epic'),
        fetch('/api/steam'),
      ]);

      const games: Game[] = [];

      if (epicRes.status === 'fulfilled' && epicRes.value.ok) {
        const epicData = await epicRes.value.json();
        if (epicData.success && Array.isArray(epicData.data)) {
          games.push(...epicData.data);
        }
      } else {
        console.warn('Epic Games fetch failed');
      }

      if (steamRes.status === 'fulfilled' && steamRes.value.ok) {
        const steamData = await steamRes.value.json();
        if (steamData.success && Array.isArray(steamData.data)) {
          games.push(...steamData.data);
        }
      } else {
        console.warn('Steam fetch failed');
      }

      if (games.length === 0) {
        store.setError('No free games found. Please try again later.');
      } else {
        store.setGames(games);
        store.setLastUpdated(new Date().toISOString());
        if (showToast) {
          toast.success(`Found ${games.length} free games!`, {
            icon: '🎮',
            duration: 3000,
          });
        }
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to fetch games';
      store.setError(message);
      toast.error('Failed to load games. Please try again.');
    } finally {
      store.setLoading(false);
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!fetchedRef.current) {
      fetchedRef.current = true;
      fetchGames();
    }

    // Auto-refresh every hour
    const interval = setInterval(() => fetchGames(), 60 * 60 * 1000);
    return () => clearInterval(interval);
  }, [fetchGames]);

  const filteredGames = store.games.filter((game) => {
    const matchesPlatform = store.filter === 'all' || game.platform === store.filter;
    const matchesSearch =
      !store.searchQuery ||
      game.title.toLowerCase().includes(store.searchQuery.toLowerCase()) ||
      game.description.toLowerCase().includes(store.searchQuery.toLowerCase());
    return matchesPlatform && matchesSearch;
  });

  const freeNow = filteredGames.filter((g) => g.status === 'free');
  const upcoming = filteredGames.filter((g) => g.status === 'upcoming');
  const discounted = filteredGames.filter((g) => g.status === 'discounted');

  const paginatedFreeNow = freeNow.slice(0, store.page * ITEMS_PER_PAGE);
  const hasMore = paginatedFreeNow.length < freeNow.length;

  const loadMore = () => {
    if (hasMore) store.setPage(store.page + 1);
  };

  return {
    games: filteredGames,
    freeNow: paginatedFreeNow,
    upcoming,
    discounted,
    loading: store.loading,
    error: store.error,
    filter: store.filter,
    searchQuery: store.searchQuery,
    lastUpdated: store.lastUpdated,
    hasMore,
    loadMore,
    setFilter: store.setFilter,
    setSearchQuery: store.setSearchQuery,
    refresh: () => fetchGames(true),
  };
}
