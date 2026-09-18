import { HeroBanner } from "@/components/homepage/hero-banner";
import { CategoryCarousel } from "@/components/homepage/category-carousel";
import { FeaturedCollection } from "@/components/homepage/featured-collection";
import { EditorialShowcase } from "@/components/homepage/editorial-showcase";
import { NewArrivals } from "@/components/homepage/new-arrivals";
import { HomeLivingFeature } from "@/components/homepage/home-living-feature";
import { BestSellers } from "@/components/homepage/best-sellers";
import { SeasonalEditorial } from "@/components/homepage/seasonal-editorial";
import { SecondaryCollection } from "@/components/homepage/secondary-collection";
import { PromotionalBanner } from "@/components/homepage/promotional-banner";
import { AboutSection } from "@/components/homepage/about-section";
import { Newsletter } from "@/components/homepage/newsletter";
import { FeaturesRow } from "@/components/homepage/features-row";

export default function HomePage() {
  return (
    <>
      <HeroBanner />
      <FeaturesRow />
      <CategoryCarousel />
      <FeaturedCollection />
      <EditorialShowcase />
      <NewArrivals />
      <HomeLivingFeature />
      <BestSellers />
      <SeasonalEditorial />
      <SecondaryCollection />
      <PromotionalBanner />
      <AboutSection />
      <Newsletter />
    </>
  );
}
