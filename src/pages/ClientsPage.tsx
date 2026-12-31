import { CLIENT_GROUPS } from "../data/siteData";
import PageBanner from "../components/PageBanner";
import CtaBanner from "../components/CtaBanner";

export default function ClientsPage() {
  return (
    <>
      <PageBanner
        title="Our Clients"
        subtitle="Long-standing partnerships with premier universities, national research institutions, PSUs, and industrial leaders."
        image="/images/service-campus.jpg"
      />

      <section className="bg-[var(--color-surface-primary)] py-16 md:py-24">
        <div className="container-site space-y-16">
          {CLIENT_GROUPS.map((group) => (
            <div key={group.groupTitle}>
              <div className="mb-8 border-b border-[var(--color-line-subtle)] pb-4">
                <h2 className="text-[26px] font-bold text-[var(--color-ink-primary)] md:text-[32px]">
                  {group.groupTitle}
                </h2>
                <p className="mt-1.5 text-[15.5px] text-[var(--color-ink-muted)]">
                  {group.subtitle}
                </p>
              </div>

              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {group.clients.map((client) => (
                  <div
                    key={client.name}
                    className="flex items-start gap-4 rounded-[var(--radius-card)] border border-[var(--color-line-subtle)] bg-[var(--color-surface-cream)] p-6 transition hover:border-[var(--color-line-accent)] hover:shadow-xs"
                  >
                    <div className="flex h-12 min-w-12 shrink-0 items-center justify-center rounded-2xl bg-[var(--color-accent)] px-2 font-[var(--font-display)] text-[12px] font-bold tracking-wide text-white">
                      {client.shortCode}
                    </div>
                    <div>
                      <h3 className="text-[18px] font-bold leading-snug text-[var(--color-ink-primary)]">
                        {client.name}
                      </h3>
                      <p className="mt-1 text-[14px] leading-relaxed text-[var(--color-ink-secondary)]">
                        {client.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <CtaBanner
        title="Join Our Growing Network of Institutional Partners"
        subtitle="Experience consistent quality, transparent operations, and responsive on-site catering management."
      />
    </>
  );
}
