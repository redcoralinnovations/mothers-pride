import { ArrowRightIcon, CartIcon } from "@/components/icons";

export function FinalCta() {
  return (
    <section className="final-cta" aria-labelledby="final-cta-title">
      <div className="container final-cta-inner">
        <h2 className="final-cta-title" id="final-cta-title">
          Bring Home
          <br />
          Natural Goodness
        </h2>
        <p>
          Explore traditional food and personal-care products thoughtfully
          selected for everyday family routines.
        </p>
        <div className="final-cta-actions">
          <a className="button" href="#products">
            Explore Products
            <ArrowRightIcon />
          </a>
          <span className="button final-order-control" aria-disabled="true">
            <CartIcon />
            Order Now
          </span>
        </div>
      </div>
    </section>
  );
}
