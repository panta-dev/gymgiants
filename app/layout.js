import './globals.css';
import { Inter, Outfit } from 'next/font/google';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

const outfit = Outfit({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-outfit',
});

export const metadata = {
  metadataBase: new URL('https://gymgiants.com.br'),
  title: 'Gym Giants — Vista-se Como Um Gigante',
  description: 'Roupas fitness premium com estampas de anime e frases virais. A marca que nasceu para quem treina de verdade. Frete grátis acima de R$199.',
  keywords: 'roupas fitness, camiseta anime, gym, academia, streetwear, dragon ball, jujutsu kaisen, naruto',
  openGraph: {
    title: 'Gym Giants — Vista-se Como Um Gigante',
    description: 'Roupas fitness premium com estampas de anime e frases virais.',
    url: 'https://gymgiants.com.br',
    siteName: 'Gym Giants',
    locale: 'pt_BR',
    type: 'website',
  },
  icons: {
    icon: '/favicon.png',
    shortcut: '/favicon.png',
    apple: '/favicon.png',
  },
  verification: {
    google: 'JAr8ujJrB4j6D7qmx4Nl-p9slYXaQTpSBEfcxl1OD08',
  },
};

import StoreChrome from '../components/layout/StoreChrome';
import PageTransition from '../components/layout/PageTransition';
import { getOrganizationSchema, getWebSiteSchema } from '../lib/schema';
import { Providers } from './providers';
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${outfit.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(getOrganizationSchema()) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(getWebSiteSchema()) }}
        />
        <Providers>
          <StoreChrome>
            <PageTransition>
              {children}
            </PageTransition>
          </StoreChrome>
          <Analytics />
          <SpeedInsights />
        </Providers>
      </body>
    </html>
  );
}
