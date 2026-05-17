import type { Game, SteamGameDetails } from '@/types';

// Steam's public API endpoints — no API key required
const STEAM_FEATURED_URL = 'https://store.steampowered.com/api/featuredcategories?cc=us&l=en';
const STEAM_APPDETAILS_URL = (appId: number) =>
  `https://store.steampowered.com/api/appdetails?appids=${appId}&cc=us&l=en&filters=basic,price_overview,genres,release_date`;

async function fetchAppDetails(appId: number): Promise<SteamGameDetails | null> {
  try {
    const res = await fetch(STEAM_APPDETAILS_URL(appId), {
      next: { revalidate: 3600 },
      headers: { 'User-Agent': 'Mozilla/5.0' },
    });
    if (!res.ok) return null;
    const data = await res.json();
    const appData = data?.[String(appId)];
    if (!appData?.success) return null;
    return appData.data as SteamGameDetails;
  } catch {
    return null;
  }
}

export async function fetchSteamFreeGames(): Promise<Game[]> {
  const res = await fetch(STEAM_FEATURED_URL, {
    next: { revalidate: 3600 },
    headers: { 'User-Agent': 'Mozilla/5.0' },
  });

  if (!res.ok) throw new Error(`Steam API error: ${res.status}`);

  const data = await res.json();
  const games: Game[] = [];

  // Specials = currently discounted/free
  const specials = data?.specials?.items ?? [];

  // Filter for 100% discounted (truly free) first
  const freeSpecials = specials.filter(
    (item: { discount_percent: number }) => item.discount_percent === 100
  );

  // If less than 5, include heavy discounts (90%+)
  const candidates = freeSpecials.length >= 3
    ? freeSpecials.slice(0, 10)
    : specials.filter((item: { discount_percent: number }) => item.discount_percent >= 75).slice(0, 10);

  // Fetch details for each candidate in parallel (limited)
  const detailPromises = candidates.slice(0, 12).map(async (item: {
    id: number;
    name: string;
    large_capsule_image: string;
    header_image: string;
    original_price: number;
    final_price: number;
    discount_percent: number;
  }) => {
    const details = await fetchAppDetails(item.id);

    const originalPrice = (item.original_price ?? 0) / 100;
    const discountedPrice = (item.final_price ?? 0) / 100;
    const discountPercent = item.discount_percent ?? 0;

    if (discountPercent < 75) return null;

    const game: Game = {
      id: `steam-${item.id}`,
      title: item.name || details?.name || 'Unknown',
      description: details?.short_description || '',
      thumbnail:
        details?.header_image ||
        item.large_capsule_image ||
        item.header_image ||
        `/api/placeholder/${item.id}`,
      originalPrice,
      discountedPrice,
      discountPercent,
      platform: 'steam',
      storeUrl: `https://store.steampowered.com/app/${item.id}`,
      endDate: null,
      startDate: null,
      status: discountPercent === 100 ? 'free' : 'discounted',
      publisher: details?.publishers?.[0],
      developer: details?.developers?.[0],
      genres: details?.genres?.map((g) => g.description) ?? [],
      releaseDate: details?.release_date?.date,
    };
    return game;
  });

  const results = await Promise.allSettled(detailPromises);
  for (const result of results) {
    if (result.status === 'fulfilled' && result.value) {
      games.push(result.value);
    }
  }

  // Also try free-to-play games from the featured
  const freeToPlay = data?.['8']?.items ?? []; // category 8 = free to play
  for (const item of freeToPlay.slice(0, 5)) {
    if (games.some((g) => g.id === `steam-${item.id}`)) continue;
    const details = await fetchAppDetails(item.id).catch(() => null);
    if (!details) continue;

    games.push({
      id: `steam-${item.id}`,
      title: item.name || details.name,
      description: details.short_description || '',
      thumbnail: details.header_image || item.large_capsule_image || '',
      originalPrice: 0,
      discountedPrice: 0,
      discountPercent: 100,
      platform: 'steam',
      storeUrl: `https://store.steampowered.com/app/${item.id}`,
      endDate: null,
      startDate: null,
      status: 'free',
      publisher: details.publishers?.[0],
      developer: details.developers?.[0],
      genres: details.genres?.map((g) => g.description) ?? [],
      releaseDate: details.release_date?.date,
    });
  }

  return games;
}
