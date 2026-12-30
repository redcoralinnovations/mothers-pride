import Image from "next/image";
import fssaiLicensedIcon from "@/assets/icons/fssai-licensed.svg";
import naturalIngredientsIcon from "@/assets/icons/natural-ingredients.svg";
import traditionalRecipesIcon from "@/assets/icons/traditional-recipes.svg";
import wholesomeNutritionIcon from "@/assets/icons/wholesome-nutrition.svg";

const trustItems = [
  { label: ["Natural", "Ingredients"], icon: naturalIngredientsIcon },
  { label: ["Traditional", "Recipes"], icon: traditionalRecipesIcon },
  { label: ["Wholesome", "Nutrition"], icon: wholesomeNutritionIcon },
  { label: ["FSSAI", "Licensed"], icon: fssaiLicensedIcon },
] as const;

export function TrustStrip() {
  return (
    <section className="trust-strip" aria-label="Brand benefits">
      <ul className="container trust-list">
        {trustItems.map(({ label, icon }) => (
          <li className="trust-item" key={label.join("-")}>
            <Image
              className="trust-icon"
              src={icon}
              alt=""
              aria-hidden="true"
              width={48}
              height={48}
              unoptimized
            />
            <span className="trust-label">
              {label[0]}
              <br />
              {label[1]}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
