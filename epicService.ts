import type { Game, EpicGame } from '@/types';

const EPIC_API_URL =
  'https://store-site-backend-static-ipv4.ak.epicgames.com/freeGamesPromotions?locale=en-US&country=US&allowCountries=US';

function getEpicThumbnail(keyImages: EpicGame['keyImages']): string {
  const priority = ['OfferImageWide', 'DieselGameBoxWide', 'DieselStoreFrontWide', 'ThumbnailOffer', 'OfferImageTall'];
  for (const type of priority) {
    const img = keyImages.find((k) => k.type === type);
    if (img?.url) return img.url;
  }
  return keyImages[0]?.url ?? '/placeholder-game.jpg';
}

function getEpicSlug(game: EpicGame): string {
  const mappings = game.catalogNs?.mappings || game.offerMappings || [];
  const productSlug = mappings.find((m) => m.pageType === 'productHome')?.pageSlug;
  return productSlug || game.id;
}

export async function fetchEpicFreeGames(): Promise<Game[]> {
  const res = await fetch(EPIC_API_URL, {
    next: { revalidate: 3600 },
    headers: {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
    },
  });

  if (!res.ok) {
    throw new Error(`Epic Games API error: ${res.status}`);
  }

  const json = await res.json();
  const elements: EpicGame[] = json?.data?.Catalog?.searchStore?.elements ?? [];

  const games: Game[] = [];

  for (const game of elements) {
    const currentOffers = game.promotions?.promotionalOffers?.[0]?.promotionalOffers ?? [];
    const upcomingOffers = game.promotions?.upcomingPromotionalOffers?.[0]?.promotionalOffers ?? [];

    const isFreeNow = currentOffers.some(
      (o) => o.discountSetting.discountPercentage === 0 || o.discountSetting.discountType === 'PERCENTAGE'
    );
    const isUpcoming = !isFreeNow && upcomingOffers.length > 0;

    if (!isFreeNow && !isUpcoming) continue;

    const offer = isFreeNow ? currentOffers[0] : upcomingOffers[0];
    const originalPrice = (game.price?.totalPrice?.originalPrice ?? 0) / 100;
    const discountPercent = isFreeNow ? 100 : offer?.discountSetting?.discountPercentage ?? 100;
    const discountedPrice = isFreeNow ? 0 : originalPrice * (1 - discountPercent / 100);
    const slug = getEpicSlug(game);

    games.push({
      id: `epic-${game.id}`,
      title: game.title,
      description: game.description || '',
      thumbnail: getEpicThumbnail(game.keyImages),
      originalPrice,
      discountedPrice,
      discountPercent,
      platform: 'epic',
      storeUrl: `https://store.epicgames.com/en-US/p/${slug}`,
      endDate: isFreeNow ? offer?.endDate ?? null : null,
      startDate: isUpcoming ? offer?.startDate ?? null : null,
      status: isFreeNow ? 'free' : 'upcoming',
      publisher: game.seller?.name,
    });
  }

  return games;
}
