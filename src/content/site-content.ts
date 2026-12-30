import type { StaticImageData } from "next/image";
import avarampooTea from "@/assets/products/avarampoo-tea-powder.webp";
import bananaPowder from "@/assets/products/dried-banana-powder.webp";
import healthMix from "@/assets/products/health-mix.webp";
import herbsBathPowder from "@/assets/products/herbs-bath-powder.webp";
import sproutedRagi from "@/assets/products/sprouted-ragi-powder.webp";

export const navigation = [
  { label: "Home", href: "#top", available: true },
  { label: "Products", href: "#products", available: true },
  { label: "About Us", href: null, available: false },
  { label: "Health & Benefits", href: null, available: false },
  { label: "Testimonials", href: null, available: false },
  { label: "Contact", href: null, available: false },
] as const;

export type ProductSummary = {
  id: string;
  name: string;
  image: StaticImageData;
  imageAlt: string;
};

export const products: ProductSummary[] = [
  {
    id: "health-mix",
    name: "Health Mix",
    image: healthMix,
    imageAlt: "Blue and yellow Health Mix carton",
  },
  {
    id: "sprouted-ragi-powder",
    name: "Sprouted Ragi Powder",
    image: sproutedRagi,
    imageAlt: "Sprouted Ragi Powder pouch",
  },
  {
    id: "banana-powder",
    name: "Banana Powder",
    image: bananaPowder,
    imageAlt: "Banana Powder pouch",
  },
  {
    id: "herbs-bath-powder",
    name: "25 Herbs Bath Powder",
    image: herbsBathPowder,
    imageAlt: "Pale green Herbs Bath Powder jar",
  },
  {
    id: "avarampoo-tea-powder",
    name: "Avarampoo Tea Powder",
    image: avarampooTea,
    imageAlt: "Green-label Avarampoo Tea Powder jar",
  },
];
