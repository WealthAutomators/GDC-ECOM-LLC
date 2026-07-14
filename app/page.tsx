import { HeroBanner } from "@/components/homepage/hero-banner";
import { FeaturedCollections } from "@/components/homepage/featured-collections";
import { NewArrivals } from "@/components/homepage/new-arrivals";
import { BestSellers } from "@/components/homepage/best-sellers";
import { PromotionalBanner } from "@/components/homepage/promotional-banner";
import { CategoryCarousel } from "@/components/homepage/category-carousel";
import { AboutSection } from "@/components/homepage/about-section";
import { CustomerReviews } from "@/components/homepage/customer-reviews";
import { Newsletter } from "@/components/homepage/newsletter";

export default function HomePage() {
  return (
    <>
      <HeroBanner />
      <FeaturedCollections />
      <NewArrivals />
      <BestSellers />
      <PromotionalBanner />
      <CategoryCarousel />
      <AboutSection />
      <CustomerReviews />
      <Newsletter />
    </>
  );
}
