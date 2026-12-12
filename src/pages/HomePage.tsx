import { SITE_CONFIG } from '../data/site';
import { PageMeta } from '../components/ui/PageMeta';
import { Hero } from '../components/sections/Hero';
import { FlooringTicker } from '../components/sections/FlooringTicker';
import { BrandIntroduction } from '../components/sections/BrandIntroduction';
import { ProductCategories } from '../components/sections/ProductCategories';
import { FeaturedProducts } from '../components/sections/FeaturedProducts';
import { WhyChooseUs } from '../components/sections/WhyChooseUs';
import { CompanyTimeline } from '../components/sections/CompanyTimeline';
import { Applications } from '../components/sections/Applications';
import { BlogPreview } from '../components/sections/BlogPreview';
import { FinalCTA } from '../components/sections/FinalCTA';

export function HomePage() {
  return (
    <>
      <PageMeta
        title={SITE_CONFIG.seo.defaultTitle}
        description={SITE_CONFIG.seo.defaultDescription}
      />
      <Hero />
      <FlooringTicker />
      <BrandIntroduction />
      <ProductCategories />
      <FeaturedProducts />
      <WhyChooseUs />
      <CompanyTimeline variant="compact" />
      <Applications />
      <BlogPreview />
      <FinalCTA />
    </>
  );
}
