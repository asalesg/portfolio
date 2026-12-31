import type { Metadata, Viewport } from 'next';
import { Cinzel, IBM_Plex_Mono, Inter, Space_Grotesk, Syne } from 'next/font/google';
import { SHARE_IMAGE, SITE_URL } from '@/data/profile';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-ibm-plex-mono',
});

const syne = Syne({
  subsets: ['latin'],
  variable: '--font-syne',
});

const cinzel = Cinzel({
  subsets: ['latin'],
  variable: '--font-cinzel',
});

const SITE_TITLE = 'André Sales | Software Engineer Full Stack e IA';
const SITE_DESCRIPTION =
  'Portfólio de André Sales, Software Engineer Full Stack e Especialista em Agentes de IA, MCP e Arquitetura (WeVets e XP Inc.).';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  authors: [{ name: 'André Sales', url: SITE_URL }],
  creator: 'André Sales',
  // Comprova ao Google Search Console que o site é do André. Precisa ficar aqui para sempre.
  verification: { google: '-bkMVSsDSfsZ3LZAhhOjRqIMrHt4ulsL3rfcazBS53w' },
  openGraph: {
    type: 'profile',
    url: '/',
    siteName: 'André Sales',
    locale: 'pt_BR',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    firstName: 'André',
    lastName: 'Sales',
    images: [SHARE_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [SHARE_IMAGE],
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  // O tema é escolhido no site (claro por padrão), não pelo sistema operacional.
  themeColor: '#F5F3EE',
};

const themeInitScript = `
(function() {
  try {
    var saved = localStorage.getItem('portfolio-theme');
    if (saved === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
      var meta = document.querySelector('meta[name="theme-color"]');
      if (meta) meta.setAttribute('content', '#111314');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      suppressHydrationWarning
      className={`${inter.variable} ${spaceGrotesk.variable} ${ibmPlexMono.variable} ${syne.variable} ${cinzel.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
