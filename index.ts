export type Platform = 'epic' | 'steam' | 'all';

export type GameStatus = 'free' | 'upcoming' | 'discounted';

export interface Game {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  originalPrice: number;
  discountedPrice: number;
  discountPercent: number;
  platform: Exclude<Platform, 'all'>;
  storeUrl: string;
  endDate: string | null;
  startDate: string | null;
  status: GameStatus;
  publisher?: string;
  developer?: string;
  genres?: string[];
  rating?: number;
  releaseDate?: string;
}

export interface GamesState {
  games: Game[];
  loading: boolean;
  error: string | null;
  filter: Platform;
  searchQuery: string;
  lastUpdated: string | null;
  page: number;
  hasMore: boolean;
  setFilter: (filter: Platform) => void;
  setSearchQuery: (query: string) => void;
  setGames: (games: Game[]) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  setLastUpdated: (date: string) => void;
  setPage: (page: number) => void;
  setHasMore: (hasMore: boolean) => void;
  reset: () => void;
}

export interface ApiResponse<T> {
  data: T;
  success: boolean;
  error?: string;
  cachedAt?: string;
}

export interface EpicGame {
  id: string;
  namespace: string;
  title: string;
  description: string;
  longDescription?: string;
  keyImages: Array<{
    type: string;
    url: string;
  }>;
  seller?: {
    name: string;
  };
  price?: {
    totalPrice: {
      originalPrice: number;
      discountPrice: number;
      discount: number;
    };
  };
  promotions?: {
    promotionalOffers: Array<{
      promotionalOffers: Array<{
        startDate: string;
        endDate: string;
        discountSetting: {
          discountType: string;
          discountPercentage: number;
        };
      }>;
    }>;
    upcomingPromotionalOffers: Array<{
      promotionalOffers: Array<{
        startDate: string;
        endDate: string;
        discountSetting: {
          discountType: string;
          discountPercentage: number;
        };
      }>;
    }>;
  };
  catalogNs?: {
    mappings?: Array<{ pageSlug: string; pageType: string }>;
  };
  offerMappings?: Array<{ pageSlug: string; pageType: string }>;
}

export interface SteamApp {
  appid: number;
  name: string;
}

export interface SteamGameDetails {
  type: string;
  name: string;
  steam_appid: number;
  short_description: string;
  header_image: string;
  publishers?: string[];
  developers?: string[];
  genres?: Array<{ id: string; description: string }>;
  release_date?: { coming_soon: boolean; date: string };
  price_overview?: {
    currency: string;
    initial: number;
    final: number;
    discount_percent: number;
    initial_formatted: string;
    final_formatted: string;
  };
  is_free: boolean;
}
