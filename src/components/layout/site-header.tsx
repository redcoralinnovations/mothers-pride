import Link from "next/link";
import { BrandLogo } from "@/components/brand-logo";
import { CartIcon, WhatsAppIcon } from "@/components/icons";
import { navigation } from "@/content/site-content";
import { MobileNavigation } from "./mobile-navigation";

export function SiteHeader() {
  return (
    <header className="site-header" id="top">
      <div className="container header-inner">
        <Link href="#top" aria-label="Mother's Pride home">
          <BrandLogo eager />
        </Link>
        <nav className="desktop-nav" aria-label="Primary navigation">
          {navigation.map((item, index) => (
            item.available ? (
              <Link
                key={item.label}
                className="nav-link"
                href={item.href}
                aria-current={index === 0 ? "page" : undefined}
              >
                {item.label}
              </Link>
            ) : (
              <span
                key={item.label}
                className="nav-link nav-link-disabled"
                aria-disabled="true"
              >
                {item.label}
              </span>
            )
          ))}
        </nav>
        <div className="header-actions">
          <button
            className="icon-button"
            type="button"
            disabled
            title="Order on WhatsApp"
            aria-label="Order on WhatsApp"
          >
            <WhatsAppIcon />
          </button>
          <button
            className="icon-button"
            type="button"
            disabled
            title="Order basket"
            aria-label="Order basket"
          >
            <CartIcon />
          </button>
          <button
            className="button button-primary header-order deferred-control"
            type="button"
            disabled
          >
            Order Now
          </button>
        </div>
        <div className="mobile-actions">
          <button
            className="icon-button"
            type="button"
            disabled
            title="Order basket"
            aria-label="Order basket"
          >
            <CartIcon />
          </button>
          <MobileNavigation />
        </div>
      </div>
    </header>
  );
}
