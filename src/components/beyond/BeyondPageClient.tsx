'use client';

import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import type { AtmosphereId } from '@/data/beyondCode';
import { BeyondNavbar } from '@/components/beyond/BeyondNavbar';
import { BeyondHero } from '@/components/beyond/BeyondHero';
import { CatSanctuary } from '@/components/beyond/CatSanctuary';
import { BeyondFooterBridge } from '@/components/beyond/BeyondFooterBridge';

const LeiaMemorial = dynamic(() =>
  import('@/components/beyond/LeiaMemorial').then((m) => m.LeiaMemorial)
);
const TravelFoodDeck = dynamic(() =>
  import('@/components/beyond/TravelFoodDeck').then((m) => m.TravelFoodDeck)
);
const GamerVault = dynamic(() =>
  import('@/components/beyond/GamerVault').then((m) => m.GamerVault)
);
const MyGameShowcase = dynamic(() =>
  import('@/components/beyond/MyGameShowcase').then((m) => m.MyGameShowcase)
);
const StreamingShelf = dynamic(() =>
  import('@/components/beyond/StreamingShelf').then((m) => m.StreamingShelf)
);
const VinylTurntable = dynamic(() =>
  import('@/components/beyond/VinylTurntable').then((m) => m.VinylTurntable)
);

const STORAGE_KEY = 'beyond-code-atmosphere';

export function BeyondPageClient() {
  const [atmosphere, setAtmosphere] = useState<AtmosphereId>('sanctuary');

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY) as AtmosphereId | null;
      if (saved === 'sanctuary' || saved === 'gamer' || saved === 'festival') {
        setAtmosphere(saved);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const handleAtmosphereChange = (next: AtmosphereId) => {
    setAtmosphere(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // ignore storage errors
    }
  };

  return (
    <div
      className="beyond-page min-h-screen antialiased"
      data-atmosphere={atmosphere}
    >
      <a
        href="#conteudo-pessoal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-[var(--beyond-accent)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-black"
      >
        Pular para o conteúdo
      </a>

      <BeyondNavbar
        atmosphere={atmosphere}
        onAtmosphereChange={handleAtmosphereChange}
      />

      <main id="conteudo-pessoal" tabIndex={-1} className="relative overflow-x-clip">
        <BeyondHero />
        <CatSanctuary />
        <LeiaMemorial />
        <TravelFoodDeck />
        <GamerVault />
        <MyGameShowcase />
        <StreamingShelf />
        <VinylTurntable />
        <BeyondFooterBridge />
      </main>
    </div>
  );
}
