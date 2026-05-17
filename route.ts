import { NextResponse } from 'next/server';
import { fetchSteamFreeGames } from '@/services/steamService';

export const revalidate = 3600;

export async function GET() {
  try {
    const games = await fetchSteamFreeGames();
    return NextResponse.json(
      { success: true, data: games, cachedAt: new Date().toISOString() },
      {
        headers: {
          'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
        },
      }
    );
  } catch (error) {
    console.error('[Steam API]', error);
    return NextResponse.json(
      {
        success: false,
        data: [],
        error: error instanceof Error ? error.message : 'Failed to fetch Steam games',
      },
      { status: 500 }
    );
  }
}
