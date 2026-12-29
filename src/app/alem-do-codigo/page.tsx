import type { Metadata } from 'next';
import './beyond.css';
import { BeyondPageClient } from '@/components/beyond/BeyondPageClient';

export const metadata: Metadata = {
  title: 'Além do Código | André Sales fora do terminal',
  description:
    'Quem é André Sales por trás do código: Luke, Anakin e Léia (in memoriam), viagens pelo México, gastronomia, games (PC, Xbox, PS5), animes, comédias românticas e uma vitrola eclética.',
};

export default function BeyondCodePage() {
  return <BeyondPageClient />;
}
