import Image from "next/image";
import Link from "next/link";
import fssaiLicensedIcon from "@/assets/icons/fssai-licensed.svg";
import { BrandLogo } from "@/components/brand-logo";

const footerLinks = [
  { label: "Home", href: "#top" },
  { label: "Products", href: "#products" },
  { label: "Why Millets", href: "#why-millets" },
  { label: "Our Story", href: "#our-story" },
] as const;

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <Link href="#top" aria-label="Mother's Pride home">
            <BrandLogo />
          </Link>
          <p>
            Traditional food and personal-care products thoughtfully brought
            together for family routines.
          </p>
        </div>
        <nav aria-label="Footer navigation">
          <h2 className="footer-title">Quick Links</h2>
          <div className="footer-links">
            {footerLinks.map((item) => (
              <Link key={item.label} href={item.href}>
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
        <div className="footer-status">
          <h2 className="footer-title">Our Focus</h2>
          <p>
            Traditional recipes, thoughtful preparation and products for
            everyday family use.
          </p>
        </div>
        <div className="footer-license">
          <Image
            src={fssaiLicensedIcon}
            alt=""
            aria-hidden="true"
            width={46}
            height={46}
            unoptimized
          />
          <span>
            FSSAI
            <br />
            Licensed
          </span>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container">
          © {new Date().getFullYear()} Mother&apos;s Pride
        </div>
      </div>
    </footer>
  );
}
