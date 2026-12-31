import { RiFileShield2Line, RiShieldCheckLine } from "@remixicon/react";
import { CERTIFICATIONS, COMPANY } from "../data/siteData";
import PageBanner from "../components/PageBanner";
import CtaBanner from "../components/CtaBanner";

export default function CertificationsPage() {
  return (
    <>
      <PageBanner
        title="Quality & Certifications"
        subtitle="Full statutory compliance, food safety systems, and hygiene accountability across every site we operate."
        image="/images/service-industrial.jpg"
      />

      <section className="bg-[var(--color-surface-primary)] py-16 md:py-24">
        <div className="container-site">
          {/* Legal Entity Highlight Card */}
          <div className="mx-auto max-w-4xl rounded-[var(--radius-card)] border border-[var(--color-line-accent)]/50 bg-[var(--color-surface-cream)] p-7 md:p-9">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[var(--color-accent)] text-white">
                  <RiFileShield2Line className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-[12.5px] font-bold uppercase tracking-[0.08em] text-[var(--color-accent)]">
                    Registered Legal Entity
                  </p>
                  <h2 className="mt-1 text-[24px] font-bold text-[var(--color-ink-primary)]">
                    {COMPANY.legalName}
                  </h2>
                  <p className="mt-1 text-[14.5px] text-[var(--color-ink-secondary)]">
                    Registered Office: {COMPANY.registeredOffice.lines.join(" ")}
                  </p>
                </div>
              </div>
              <div className="shrink-0 rounded-2xl bg-[var(--color-surface-primary)] px-5 py-3 text-start shadow-xs sm:text-end">
                <p className="text-[11.5px] font-bold uppercase tracking-[0.08em] text-[var(--color-ink-muted)]">
                  GSTIN / UIN
                </p>
                <p className="mt-0.5 font-[var(--font-display)] text-[17px] font-bold text-[var(--color-ink-primary)]">
                  {COMPANY.gstin}
                </p>
              </div>
            </div>
          </div>

          {/* 8 Certifications Grid */}
          <div className="mt-14">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-[30px] font-bold md:text-[38px]">
                Registrations &amp; Statutory Compliance
              </h2>
              <p className="mt-3 text-[16px] text-[var(--color-ink-secondary)]">
                We uphold rigorous documentation, worker welfare, and food safety practices to meet
                institutional and PSU tender requirements.
              </p>
            </div>

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {CERTIFICATIONS.map((cert) => (
                <div
                  key={cert.title}
                  className="flex flex-col rounded-[var(--radius-card)] border border-[var(--color-line-subtle)] bg-[var(--color-surface-cream)] p-6 transition hover:border-[var(--color-line-accent)] hover:shadow-xs"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--color-accent-soft)] text-[var(--color-accent)]">
                    <RiShieldCheckLine className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 text-[18px] font-bold leading-snug text-[var(--color-ink-primary)]">
                    {cert.title}
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-[var(--color-ink-secondary)]">
                    {cert.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaBanner
        title="Need Compliance Documents for a Tender or Audit?"
        subtitle="Reach out to our Karaikudi registered office for updated statutory copies, site-specific FSSAI licenses, and company credentials."
      />
    </>
  );
}
