import { Link } from "react-router-dom";
import { RiCheckLine, RiCompass3Line, RiEyeLine } from "@remixicon/react";
import { COMPANY, LEADERSHIP_PILLARS } from "../data/siteData";
import PageBanner from "../components/PageBanner";
import PhotoCarousel from "../components/PhotoCarousel";
import CtaBanner from "../components/CtaBanner";

export default function AboutPage() {
  return (
    <>
      <PageBanner
        title="About Us"
        subtitle="Three decades of dependable institutional, industrial, and corporate catering excellence."
        image="/images/hero-banquet.jpg"
      />

      {/* Heritage & Overview Split */}
      <section className="bg-[var(--color-surface-primary)] py-16 md:py-24">
        <div className="container-site grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="mb-3 text-[13.5px] font-bold uppercase tracking-[0.08em] text-[var(--color-accent)]">
              Our Story
            </p>
            <h2 className="text-[32px] font-bold leading-tight md:text-[40px]">
              Serving Institutions &amp; Industries Since {COMPANY.establishedYear}
            </h2>
            <p className="mt-5 text-[16.5px] leading-relaxed text-[var(--color-ink-secondary)]">
              <strong>{COMPANY.legalName}</strong> brings together decades of institutional food
              service experience, culinary consistency, and operational discipline. Headquartered in
              Karaikudi, Tamil Nadu, we support universities, research centers, PSUs, and industrial
              enterprises across India.
            </p>

            <ul className="mt-6 space-y-3">
              {COMPANY.aboutHighlights.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-3 text-[15.5px] leading-relaxed text-[var(--color-ink-secondary)]"
                >
                  <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--color-accent-soft)] text-[var(--color-accent)]">
                    <RiCheckLine className="h-3.5 w-3.5" />
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/services" className="btn-primary">
                Explore Services
              </Link>
              <Link to="/certifications" className="btn-outline-dark">
                View Certifications
              </Link>
            </div>
          </div>

          <div className="media-rounded shadow-md">
            <img
              src="/images/about-spread.jpg"
              alt="Nutritious catering meals prepared by Selvi's Catering"
              className="aspect-[4/5] w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Vision & Mission Band */}
      <section className="bg-[var(--color-surface-cream)] py-16 md:py-24">
        <div className="container-site">
          <div className="grid gap-8 md:grid-cols-2">
            <div className="rounded-[var(--radius-card)] bg-[var(--color-surface-primary)] p-8 shadow-xs md:p-10">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--color-accent)] text-white">
                <RiEyeLine className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-[26px] font-bold text-[var(--color-ink-primary)]">
                Our Vision
              </h3>
              <p className="mt-3 text-[16.5px] leading-relaxed text-[var(--color-ink-secondary)]">
                {COMPANY.vision}
              </p>
            </div>

            <div className="rounded-[var(--radius-card)] bg-[var(--color-surface-primary)] p-8 shadow-xs md:p-10">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--color-accent)] text-white">
                <RiCompass3Line className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-[26px] font-bold text-[var(--color-ink-primary)]">
                Our Mission
              </h3>
              <ul className="mt-3 space-y-2.5 text-[16.5px] leading-relaxed text-[var(--color-ink-secondary)]">
                {COMPANY.mission.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <RiCheckLine className="mt-1.5 h-4 w-4 shrink-0 text-[var(--color-accent)]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Why Selvi's Catering Operational Model (Brochure p.7) */}
      <section className="bg-[var(--color-surface-primary)] py-16 md:py-24">
        <div className="container-site">
          <div className="mx-auto max-w-2xl text-center">
            <p className="mb-3 text-[13.5px] font-bold uppercase tracking-[0.08em] text-[var(--color-accent)]">
              Operational Strength
            </p>
            <h2 className="text-[32px] font-bold md:text-[40px]">
              Built for Responsive, Large-Scale Delivery
            </h2>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {LEADERSHIP_PILLARS.map((pillar, idx) => (
              <div
                key={pillar.title}
                className="rounded-[var(--radius-card)] border border-[var(--color-line-subtle)] bg-[var(--color-surface-cream)] p-8"
              >
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[var(--color-accent)] font-[var(--font-display)] text-[14px] font-bold text-white">
                  0{idx + 1}
                </span>
                <h3 className="mt-4 text-[22px] font-bold text-[var(--color-ink-primary)]">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-[15.5px] leading-relaxed text-[var(--color-ink-secondary)]">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <PhotoCarousel />
      <CtaBanner />
    </>
  );
}
