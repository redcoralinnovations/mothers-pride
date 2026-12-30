import { FinalCta } from "@/components/home/final-cta";
import { HeroSection } from "@/components/home/hero-section";
import { OurStorySection } from "@/components/home/our-story-section";
import { ProductShowcase } from "@/components/home/product-showcase";
import { TrustStrip } from "@/components/home/trust-strip";
import { WhyMilletsSection } from "@/components/home/why-millets-section";

export default function Home() {
  return (
    <main id="main-content">
      <HeroSection />
      <TrustStrip />
      <ProductShowcase />
      <WhyMilletsSection />
      <OurStorySection />
      <FinalCta />
    </main>
  );
}
