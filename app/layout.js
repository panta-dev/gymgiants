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
};

import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import WhatsAppFloat from '../components/layout/WhatsAppFloat';
import ExitPopup from '../components/layout/ExitPopup';
import PageTransition from '../components/layout/PageTransition';
import SocialProofToast from '../components/utils/SocialProofToast';
import CookieBanner from '../components/utils/CookieBanner';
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
          <Header />
          <PageTransition>
            <main>{children}</main>
          </PageTransition>
          <Footer />
          <WhatsAppFloat />
          <SocialProofToast />
          <CookieBanner />
          <ExitPopup />
          <Analytics />
          <SpeedInsights />
        </Providers>
      </body>
    </html>
  );
}
