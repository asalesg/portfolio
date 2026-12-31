import type { Metadata } from 'next';
import './beyond.css';
import { SHARE_IMAGE } from '@/data/profile';
import { BeyondPageClient } from '@/components/beyond/BeyondPageClient';

const TITLE = 'Além do Código | André Sales fora do terminal';
const DESCRIPTION =
  'Quem é André Sales por trás do código: Luke, Anakin e Léia, viagens pelo México, gastronomia, games (PC, Xbox, PS5), animes, comédias românticas e uma vitrola eclética.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/alem-do-codigo' },
  openGraph: {
    type: 'website',
    url: '/alem-do-codigo',
    siteName: 'André Sales',
    locale: 'pt_BR',
    title: TITLE,
    description: DESCRIPTION,
    images: [SHARE_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: [SHARE_IMAGE],
  },
};

export default function BeyondCodePage() {
  return <BeyondPageClient />;
}
