import Image from "next/image";
import botanical from "@/assets/botanical/olive-leaf-stems.webp";
import whyChooseMillets from "@/assets/lifestyle/why-choose-millets.webp";
import {
  BowlIcon,
  GrainIcon,
  MineralIcon,
  SproutIcon,
} from "@/components/icons";

const milletThemes = [
  { label: "Dietary Fibre", icon: GrainIcon },
  { label: "Plant Protein", icon: SproutIcon },
  { label: "Essential Minerals", icon: MineralIcon },
  { label: "Versatile Recipes", icon: BowlIcon },
] as const;

export function WhyMilletsSection() {
  return (
    <section
      className="why-millets-section"
      id="why-millets"
      aria-labelledby="why-millets-title"
    >
      <Image
        className="why-millets-botanical"
        src={botanical}
        alt=""
        aria-hidden="true"
        sizes="128px"
      />
      <div className="container why-millets-layout">
        <div className="lower-section-image">
          <Image
            src={whyChooseMillets}
            alt="Bowl of millet porridge with banana and almonds beside millet grains"
            loading="lazy"
            sizes="(max-width: 920px) 100vw, 48vw"
          />
        </div>
        <div className="why-millets-copy">
          <h2 className="lower-section-title" id="why-millets-title">
            Why Choose <span>Millets?</span>
          </h2>
          <p className="lower-section-intro">
            Millets bring traditional goodness and natural nutrition to
            everyday meals. These versatile grains offer dietary fibre, plant
            protein and minerals, making them a valuable addition to a varied,
            balanced diet.
          </p>
          <ul className="millet-themes" aria-label="General characteristics of millets">
            {milletThemes.map(({ label, icon: Icon }) => (
              <li key={label}>
                <span className="millet-theme-icon">
                  <Icon />
                </span>
                <span>{label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
