import Image from "next/image";
import ourStory from "@/assets/lifestyle/our-story.webp";
import { ArrowRightIcon } from "@/components/icons";

export function OurStorySection() {
  return (
    <section
      className="our-story-section"
      id="our-story"
      aria-labelledby="our-story-title"
    >
      <div className="container our-story-layout">
        <div className="our-story-copy">
          <p className="lower-section-kicker">Our Story</p>
          <h2
            className="lower-section-title story-title"
            id="our-story-title"
          >
            <span className="story-title-primary">Rooted in Tradition.</span>
            <span className="story-title-secondary">
              Made for Today&apos;s Families.
            </span>
          </h2>
          <p>
            At Mother&apos;s Pride, we bring the goodness of traditional foods
            into modern homes. With thoughtfully selected ingredients and
            time-honoured recipes, our collection celebrates the food
            traditions that have nourished families for generations.
          </p>
          <p>
            Our approach is simple — make traditional goodness a part of
            everyday family life.
          </p>
          <span className="button story-cta" aria-disabled="true">
            About Mother&apos;s Pride
            <ArrowRightIcon />
          </span>
        </div>
        <div className="lower-section-image story-image">
          <Image
            src={ourStory}
            alt="Hands pouring millet grains into a large traditional brass bowl"
            loading="lazy"
            sizes="(max-width: 920px) 100vw, 46vw"
          />
        </div>
      </div>
    </section>
  );
}
