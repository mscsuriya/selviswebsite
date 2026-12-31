import { useState } from "react";
import { RiArrowLeftSLine, RiArrowRightSLine } from "@remixicon/react";
import { GALLERY_SLIDES } from "../data/siteData";

export default function PhotoCarousel() {
  const [index, setIndex] = useState(0);
  const total = GALLERY_SLIDES.length;

  const prev = () => setIndex((i) => (i - 1 + total) % total);
  const next = () => setIndex((i) => (i + 1) % total);

  const current = GALLERY_SLIDES[index];

  return (
    <section className="bg-[var(--color-surface-primary)] py-14 md:py-20" aria-label="Catering photo gallery">
      <div className="container-site">
        <div className="relative overflow-hidden rounded-[var(--radius-media)] bg-[var(--color-surface-dark)] shadow-sm">
          <div className="aspect-[16/9] w-full md:aspect-[21/9]">
            <img
              src={current.src}
              alt={current.caption}
              className="h-full w-full object-cover transition-opacity duration-300"
            />
          </div>
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/25 to-transparent px-6 pb-5 pt-12">
            <p className="text-[14.5px] font-medium text-white md:text-[16px]">
              {current.caption}
            </p>
          </div>

          <button
            type="button"
            onClick={prev}
            aria-label="Previous photo"
            className="absolute start-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[var(--color-ink-primary)] shadow transition hover:bg-white md:start-5 md:h-11 md:w-11"
          >
            <RiArrowLeftSLine className="h-6 w-6" />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next photo"
            className="absolute end-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[var(--color-ink-primary)] shadow transition hover:bg-white md:end-5 md:h-11 md:w-11"
          >
            <RiArrowRightSLine className="h-6 w-6" />
          </button>
        </div>

        <div className="mt-5 flex items-center justify-center gap-2.5" role="tablist" aria-label="Slide selector">
          {GALLERY_SLIDES.map((slide, slideIdx) => (
            <button
              key={slide.src}
              type="button"
              role="tab"
              aria-selected={slideIdx === index}
              aria-label={`View slide ${slideIdx + 1}: ${slide.caption}`}
              onClick={() => setIndex(slideIdx)}
              className={`h-2.5 rounded-full transition-all ${
                slideIdx === index
                  ? "w-7 bg-[var(--color-accent)]"
                  : "w-2.5 bg-[var(--color-ink-primary)]/25 hover:bg-[var(--color-ink-primary)]/45"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
