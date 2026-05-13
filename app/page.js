import HeroBanner from '../components/home/HeroBanner';
import TrustBar from '../components/home/TrustBar';
import ProductCarousel from '../components/home/ProductCarousel';
import CollectionGrid from '../components/home/CollectionGrid';
import PromoBanner from '../components/home/PromoBanner';
import InstaFeed from '../components/home/InstaFeed';
import ReviewsCarousel from '../components/home/ReviewsCarousel';
import NewsletterSection from '../components/home/NewsletterSection';
import ScrollReveal from '../components/utils/ScrollReveal';

// Mock data fetching, this is SSG so it runs at build time
import data from '../data/products.json';

export default function Home() {
  const { products } = data;
  
  // Get new products
  const newProducts = products.filter(p => p.isNew).slice(0, 8);
  
  // Get bestsellers
  const bestsellers = products.filter(p => p.isBestseller).slice(0, 8);

  return (
    <>
      <HeroBanner />
      
      <ScrollReveal>
        <TrustBar />
      </ScrollReveal>
      
      {newProducts.length > 0 && (
        <ScrollReveal>
          <ProductCarousel title="Lançamentos" products={newProducts} />
        </ScrollReveal>
      )}
      
      <ScrollReveal>
        <CollectionGrid />
      </ScrollReveal>
      
      {bestsellers.length > 0 && (
        <ScrollReveal>
          <ProductCarousel title="Mais Vendidos" products={bestsellers} />
        </ScrollReveal>
      )}
      
      <ScrollReveal>
        <PromoBanner />
      </ScrollReveal>
      
      <ScrollReveal>
        <InstaFeed />
      </ScrollReveal>
      
      <ScrollReveal>
        <ReviewsCarousel />
      </ScrollReveal>
      
      <ScrollReveal>
        <NewsletterSection />
      </ScrollReveal>
    </>
  );
}
