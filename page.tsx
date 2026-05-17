import HeroSection from '@/components/layout/HeroSection';
import GamesSection from '@/components/game/GamesSection';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Free Games Tracker — Claim Free Games from Epic & Steam',
  description:
    'Track 100% free and heavily discounted games from Epic Games Store and Steam. Updated every hour. Never miss a free game again.',
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <GamesSection />
    </>
  );
}
