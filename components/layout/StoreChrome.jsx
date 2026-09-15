'use client';

import { usePathname } from 'next/navigation';
import Header from './Header';
import Footer from './Footer';
import WhatsAppFloat from './WhatsAppFloat';
import ExitPopup from './ExitPopup';
import SocialProofToast from '../utils/SocialProofToast';
import CookieBanner from '../utils/CookieBanner';

export default function StoreChrome({ children }) {
  const pathname = usePathname() || '';

  // Oculta completamente o header da loja, WhatsApp flutuante e rodapé em telas de painel
  const isDashboardRoute = 
    pathname.startsWith('/admin') ||
    pathname.startsWith('/dashboard') ||
    pathname.startsWith('/partners');

  if (isDashboardRoute) {
    return <main>{children}</main>;
  }

  return (
    <>
      <Header />
      <main>{children}</main>
      <Footer />
      <WhatsAppFloat />
      <SocialProofToast />
      <CookieBanner />
      <ExitPopup />
    </>
  );
}
