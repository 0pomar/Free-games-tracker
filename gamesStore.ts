import { create } from 'zustand';
import type { GamesState, Platform, Game } from '@/types';

export const useGamesStore = create<GamesState>((set) => ({
  games: [],
  loading: false,
  error: null,
  filter: 'all',
  searchQuery: '',
  lastUpdated: null,
  page: 1,
  hasMore: true,

  setFilter: (filter: Platform) => set({ filter, page: 1 }),
  setSearchQuery: (searchQuery: string) => set({ searchQuery, page: 1 }),
  setGames: (games: Game[]) => set({ games }),
  setLoading: (loading: boolean) => set({ loading }),
  setError: (error: string | null) => set({ error }),
  setLastUpdated: (lastUpdated: string) => set({ lastUpdated }),
  setPage: (page: number) => set({ page }),
  setHasMore: (hasMore: boolean) => set({ hasMore }),
  reset: () =>
    set({
      games: [],
      loading: false,
      error: null,
      filter: 'all',
      searchQuery: '',
      lastUpdated: null,
      page: 1,
      hasMore: true,
    }),
}));
