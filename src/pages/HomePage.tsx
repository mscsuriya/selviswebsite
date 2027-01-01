import { Link } from "react-router-dom";
import {
  RiArrowRightLine,
  RiAwardLine,
  RiBuilding2Line,
  RiCheckLine,
  RiRestaurantLine,
  RiShieldCheckLine,
  RiTeamLine,
  RiLineChartLine,
} from "@remixicon/react";
import { CLIENT_GROUPS, COMPANY, WHY_PILLARS } from "../data/siteData";
import CtaBanner from "../components/CtaBanner";
import PhotoCarousel from "../components/PhotoCarousel";

const PILLAR_ICONS = {
  handshake: RiTeamLine,
  shield: RiShieldCheckLine,
  trending: RiLineChartLine,
  menu: RiRestaurantLine,
};

const FEATURED_CLIENTS = [
  ...CLIENT_GROUPS[0].clients.slice(0, 4),
  ...CLIENT_GROUPS[1].clients.slice(0, 4),
  ...CLIENT_GROUPS[2].clients.slice(0, 4),
];

export default function HomePage() {
  return (
    <>
      {/* 1. Full-bleed Hero Banner (Noshly-inspired) */}
      <section className="relative flex min-h-[500px] items-center justify-center overflow-hidden bg-[var(--color-surface-dark)] py-20 md:min-h-[550px]">
        <img
          src="/images/hero-banquet.jpg"
          alt="Corporate and institutional catering buffet spread by Selvi's Catering"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/50 to-black/65"
          aria-hidden="true"
        />
        <div className="container-site relative z-10 text-center">
          <p className="mb-4 inline-block rounded-full border border-white/30 bg-white/10 px-4 py-1.5 text-[13.5px] font-semibold tracking-wide text-white backdrop-blur-xs">
            {COMPANY.legalName} · Est. {COMPANY.establishedYear}
          </p>
          <h1 className="mx-auto max-w-4xl text-[40px] font-bold leading-[1.15] tracking-tight text-white sm:text-[52px] md:text-[64px]">
            {COMPANY.tagline}
          </h1>
          <p className="mx-auto mt-5 max-w-3xl text-[17px] leading-relaxed text-white/90 md:text-[19px]">
            {COMPANY.subTagline}. Delivering safe, nutritious, high-volume meals to premier
            universities, PSUs, and industries across India.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Link to="/contact" className="btn-primary">
              Contact
            </Link>
            <Link to="/about" className="btn-outline-light">
              Learn More
            </Link>
          </div>
        </div>
      </section>

      {/* Quick Credibility Stats Strip */}
      <section className="border-b border-[var(--color-line-subtle)] bg-[var(--color-surface-cream)]">
        <div className="container-site py-8">
          <div className="grid grid-cols-2 gap-6 text-center md:grid-cols-4">
            <div>
              <p className="font-[var(--font-display)] text-[28px] font-bold text-[var(--color-accent)] md:text-[34px]">
                {COMPANY.yearsLabel}
              </p>
              <p className="mt-1 text-[13.5px] font-medium text-[var(--color-ink-muted)]">
                10 Years of Service
              </p>
            </div>
            <div>
              <p className="font-[var(--font-display)] text-[28px] font-bold text-[var(--color-accent)] md:text-[34px]">
                {COMPANY.sitesLabel}
              </p>
              <p className="mt-1 text-[13.5px] font-medium text-[var(--color-ink-muted)]">
                Active Across India
              </p>
            </div>
            <div>
              <p className="font-[var(--font-display)] text-[28px] font-bold text-[var(--color-accent)] md:text-[34px]">
                {COMPANY.clientsLabel}
              </p>
              <p className="mt-1 text-[13.5px] font-medium text-[var(--color-ink-muted)]">
                Premier Institutions &amp; PSUs
              </p>
            </div>
            <div>
              <p className="font-[var(--font-display)] text-[28px] font-bold text-[var(--color-accent)] md:text-[34px]">
                {COMPANY.revenueLabel}
              </p>
              <p className="mt-1 text-[13.5px] font-medium text-[var(--color-ink-muted)]">
                Annual Operations Scale
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. About / Intro Split (#FFFFFF) */}
      <section className="bg-[var(--color-surface-primary)] py-16 md:py-24">
        <div className="container-site grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="mb-3 text-[13.5px] font-bold uppercase tracking-[0.08em] text-[var(--color-accent)]">
              About {COMPANY.brandName}
            </p>
            <h2 className="text-[32px] font-bold leading-tight md:text-[40px]">
              Crafted with Care, Served with Consistency
            </h2>
            <p className="mt-5 text-[16.5px] leading-relaxed text-[var(--color-ink-secondary)]">
              Since {COMPANY.establishedYear}, <strong>{COMPANY.legalName}</strong> has specialized
              in delivering
              well-prepared, nutritious, and hygienic meals at competitive prices to institutions,
              research campuses, and industrial facilities across India.
            </p>
            <p className="mt-4 text-[16.5px] leading-relaxed text-[var(--color-ink-secondary)]">
              Guided by experienced leadership and empowered on-site teams, we combine warm South
              Indian hospitality with strict food safety standards — earning lasting trust from
              India&apos;s most respected organizations.
            </p>
            <ul className="mt-6 space-y-2.5">
              {[
                "ISO 22000 Food Safety Management processes",
                "Site-wise FSSAI licensing, ESI & PF statutory compliance",
                "Registered Office in Karaikudi with regional kitchens across Tamil Nadu",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-[15.5px] text-[var(--color-ink-secondary)]"
                >
                  <RiCheckLine className="mt-1 h-4 w-4 shrink-0 text-[var(--color-accent)]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <Link to="/about" className="btn-primary">
                Learn More About Us
              </Link>
            </div>
          </div>

          <div className="media-rounded shadow-md">
            <img
              src="/images/about-spread.jpg"
              alt="Fresh South Indian catering spread by Selvi's Catering"
              className="aspect-[4/5] w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* 3. Why Selvi's Catering (#F7F5F2 Warm Cream Band) */}
      <section className="bg-[var(--color-surface-cream)] py-16 md:py-24">
        <div className="container-site">
          <div className="mx-auto max-w-2xl text-center">
            <p className="mb-3 text-[13.5px] font-bold uppercase tracking-[0.08em] text-[var(--color-accent)]">
              Our Promise
            </p>
            <h2 className="text-[32px] font-bold md:text-[40px]">Why Selvi&apos;s Catering</h2>
            <p className="mt-3 text-[16.5px] text-[var(--color-ink-secondary)]">
              Four core commitments that drive every meal we prepare and every site we manage.
            </p>
          </div>

          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_PILLARS.map((pillar) => {
              const Icon = PILLAR_ICONS[pillar.icon];
              return (
                <div
                  key={pillar.number}
                  className="flex flex-col items-center rounded-[var(--radius-card)] bg-[var(--color-surface-primary)] p-7 text-center shadow-xs transition-shadow hover:shadow-md"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--color-accent)] text-white">
                    <Icon className="h-7 w-7" />
                  </div>
                  <span className="mt-4 text-[12.5px] font-bold uppercase tracking-[0.1em] text-[var(--color-accent)]">
                    {pillar.number}
                  </span>
                  <h3 className="mt-1.5 text-[20px] font-bold text-[var(--color-ink-primary)]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-[var(--color-ink-secondary)]">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Services Mirrored Split (#FFFFFF) */}
      <section className="bg-[var(--color-surface-primary)] py-16 md:py-24">
        <div className="container-site grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="media-rounded order-2 shadow-md lg:order-1">
            <img
              src="/images/services-kitchen.jpg"
              alt="Spotless commercial catering kitchen staffed by trained chefs"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>

          <div className="order-1 lg:order-2">
            <p className="mb-3 text-[13.5px] font-bold uppercase tracking-[0.08em] text-[var(--color-accent)]">
              What We Do
            </p>
            <h2 className="text-[32px] font-bold leading-tight md:text-[40px]">
              Tailored Catering Solutions for Every Campus &amp; Facility
            </h2>
            <p className="mt-5 text-[16.5px] leading-relaxed text-[var(--color-ink-secondary)]">
              From university hostel messes serving thousands of students daily to 24×7 industrial
              plant canteens, centralized kitchens, and remote project camps, our operations scale
              seamlessly to your workforce and schedule.
            </p>
            <p className="mt-4 text-[16.5px] leading-relaxed text-[var(--color-ink-secondary)]">
              Every contract combines balanced menu planning, trained uniformed staff, reliable
              supply chains, and full statutory compliance.
            </p>
            <div className="mt-8">
              <Link to="/services" className="btn-primary">
                Explore Services
                <RiArrowRightLine className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Mid-page Full-Bleed CTA Banner */}
      <CtaBanner />

      {/* 6. Prestigious Clients Preview (#FFFFFF) */}
      <section className="bg-[var(--color-surface-primary)] py-16 md:py-24">
        <div className="container-site">
          <div className="mx-auto max-w-2xl text-center">
            <p className="mb-3 text-[13.5px] font-bold uppercase tracking-[0.08em] text-[var(--color-accent)]">
              Trusted Across India
            </p>
            <h2 className="text-[32px] font-bold md:text-[40px]">Our Esteemed Clients</h2>
            <p className="mt-3 text-[16.5px] text-[var(--color-ink-secondary)]">
              Proudly serving premier educational institutes, government enterprises, and leading
              manufacturers.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {FEATURED_CLIENTS.map((client) => (
              <div
                key={client.name}
                className="flex flex-col items-center justify-center rounded-2xl border border-[var(--color-line-subtle)] bg-[var(--color-surface-cream)] px-4 py-6 text-center transition hover:border-[var(--color-line-accent)]"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--color-accent-soft)] text-[var(--color-accent)]">
                  {client.shortCode === "SR" ||
                  client.shortCode === "CMRL" ||
                  client.shortCode === "SCI" ? (
                    <RiBuilding2Line className="h-5 w-5" />
                  ) : (
                    <RiAwardLine className="h-5 w-5" />
                  )}
                </span>
                <p className="mt-3 font-[var(--font-display)] text-[15.5px] font-bold text-[var(--color-ink-primary)]">
                  {client.name}
                </p>
                <p className="mt-1 text-[12.5px] text-[var(--color-ink-muted)]">{client.detail}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link to="/clients" className="btn-outline-dark">
              View All 18 Clients
              <RiArrowRightLine className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 7. Full-width Photo Carousel */}
      <PhotoCarousel />
    </>
  );
}
