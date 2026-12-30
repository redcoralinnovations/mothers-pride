import Image from "next/image";
import botanical from "@/assets/botanical/olive-leaf-stems.webp";
import heroImage from "@/assets/hero/health-mix-hero.webp";
import {
  ArrowRightIcon,
  CartIcon,
  WhatsAppIcon,
} from "@/components/icons";

export function HeroSection() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <Image
        className="botanical"
        src={botanical}
        alt=""
        aria-hidden="true"
        sizes="(max-width: 920px) 144px, 12vw"
      />
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">Traditional goodness</p>
          <h1 className="hero-title" id="hero-title">
            <span>Wholesome</span>
            <span>Nutrition for</span>
            <span className="hero-title-accent">Your Family</span>
          </h1>
          <p className="hero-description">
            Millet-based foods and traditional products, thoughtfully brought
            together for family routines.
          </p>
        </div>
        <div className="hero-media">
          <Image
            src={heroImage}
            alt="Mother's Millets Health Mix carton with grains in a warm kitchen setting"
            fill
            loading="eager"
            fetchPriority="high"
            sizes="(max-width: 920px) 100vw, 76vw"
          />
        </div>
        <div className="hero-actions">
          <a className="button button-primary" href="#products">
            <CartIcon />
            Explore Products
            <ArrowRightIcon />
          </a>
          <button
            className="button button-outline deferred-control"
            type="button"
            disabled
          >
            <WhatsAppIcon />
            Order on WhatsApp
          </button>
        </div>
      </div>
    </section>
  );
}
