import './globals.css';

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
import PageTransition from '../components/layout/PageTransition';
import { Providers } from './providers';
import { SpeedInsights } from '@vercel/speed-insights/next';

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>
        <Providers>
          <Header />
          <PageTransition>
            <main>{children}</main>
          </PageTransition>
          <Footer />
          <WhatsAppFloat />
        </Providers>
        <SpeedInsights />
      </body>
    </html>
  );
}
