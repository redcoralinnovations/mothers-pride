import Image from "next/image";
import prideLogo from "@/assets/branding/pride-logo.webp";

type BrandLogoProps = {
  eager?: boolean;
};

export function BrandLogo({ eager = false }: BrandLogoProps) {
  return (
    <span className="brand-logo">
      <Image
        src={prideLogo}
        alt="Mother's Pride — A genuine choice by a mother"
        sizes="(max-width: 640px) 154px, 168px"
        loading={eager ? "eager" : "lazy"}
      />
    </span>
  );
}
