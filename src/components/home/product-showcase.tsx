import Image from "next/image";
import botanical from "@/assets/botanical/olive-leaf-stems.webp";
import { ArrowRightIcon } from "@/components/icons";
import { products } from "@/content/site-content";

export function ProductShowcase() {
  return (
    <section
      className="section products-section"
      id="products"
      aria-labelledby="products-title"
    >
      <Image
        className="product-botanical product-botanical-left"
        src={botanical}
        alt=""
        aria-hidden="true"
        sizes="120px"
      />
      <Image
        className="product-botanical product-botanical-right"
        src={botanical}
        alt=""
        aria-hidden="true"
        sizes="140px"
      />
      <div className="container">
        <div className="section-heading">
          <h2 className="section-title" id="products-title">
            Our <span>Product Range</span>
          </h2>
          <p className="section-description">
            Explore our current range of traditional food and personal-care
            products.
          </p>
        </div>
        <div className="product-grid">
          {products.map((product) => (
            <article className="product-card" key={product.id}>
              <div className="product-image-wrap">
                <Image
                  src={product.image}
                  alt={product.imageAlt}
                  fill
                  sizes="(max-width: 370px) 90vw, (max-width: 640px) 46vw, (max-width: 1180px) 30vw, 18vw"
                />
              </div>
              <h3 className="product-name">{product.name}</h3>
              <span
                className="product-status"
                aria-disabled="true"
                aria-label={`View ${product.name}`}
              >
                View Product
                <ArrowRightIcon width="16" height="16" />
              </span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
