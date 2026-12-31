import { Link } from "react-router-dom";
import { RiCheckLine } from "@remixicon/react";
import { SERVICES } from "../data/siteData";
import PageBanner from "../components/PageBanner";
import CtaBanner from "../components/CtaBanner";

export default function ServicesPage() {
  return (
    <>
      <PageBanner
        title="Our Services"
        subtitle="Specialized catering, mess management, and facilities services for institutions, factories, and corporate campuses."
        image="/images/services-kitchen.jpg"
      />

      <section className="bg-[var(--color-surface-primary)] py-16 md:py-24">
        <div className="container-site">
          <div className="mx-auto max-w-2xl text-center">
            <p className="mb-3 text-[13.5px] font-bold uppercase tracking-[0.08em] text-[var(--color-accent)]">
              End-to-End Capabilities
            </p>
            <h2 className="text-[32px] font-bold md:text-[40px]">
              Scalable Catering Tailored to Your Operations
            </h2>
            <p className="mt-4 text-[16.5px] leading-relaxed text-[var(--color-ink-secondary)]">
              Whether managing a multi-thousand-student hostel mess, running 24-hour industrial
              shift canteens, or mobilizing a remote project kitchen, our teams deliver safe,
              flavorful food right on schedule.
            </p>
          </div>

          <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service) => (
              <article
                key={service.id}
                className="flex flex-col overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-line-subtle)] bg-[var(--color-surface-cream)] transition hover:shadow-md"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[var(--color-surface-sand)]">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="h-full w-full object-cover transition duration-300 hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6 md:p-7">
                  <span className="text-[12.5px] font-bold uppercase tracking-[0.08em] text-[var(--color-accent)]">
                    {service.category}
                  </span>
                  <h3 className="mt-2 text-[22px] font-bold leading-snug text-[var(--color-ink-primary)]">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-[var(--color-ink-secondary)]">
                    {service.summary}
                  </p>
                  <ul className="mt-5 space-y-2 border-t border-[var(--color-line-subtle)] pt-4">
                    {service.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-[14px] text-[var(--color-ink-secondary)]"
                      >
                        <RiCheckLine className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent)]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto pt-6">
                    <Link
                      to="/contact"
                      className="text-[14.5px] font-semibold text-[var(--color-accent)] underline decoration-[var(--color-line-accent)] underline-offset-4 hover:text-[var(--color-accent-hover)]"
                    >
                      Inquire about this service
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
