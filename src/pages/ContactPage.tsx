import { useState, type FormEvent } from "react";
import {
  RiGlobalLine,
  RiMailLine,
  RiMapPinLine,
  RiPhoneLine,
  RiWhatsappLine,
} from "@remixicon/react";
import { COMPANY, LOCATIONS } from "../data/siteData";
import PageBanner from "../components/PageBanner";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [organization, setOrganization] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState("Institutional & Campus Mess Catering");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const lines = [
      `Hello Selvi's Catering,`,
      `Name: ${name}`,
      organization ? `Organization: ${organization}` : "",
      `Phone: ${phone}`,
      `Email: ${email}`,
      `Service: ${service}`,
      `Details: ${message}`,
    ].filter(Boolean);

    const whatsappUrl = `https://wa.me/919790853377?text=${encodeURIComponent(lines.join("\n"))}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    setSubmitted(true);
  };

  return (
    <>
      <PageBanner
        title="Contact Us"
        subtitle="Get in touch with Selvi's Catering Private Limited for corporate proposals, institutional tenders, and catering inquiries."
        image="/images/cta-spread.jpg"
      />

      {/* Inquiry Form Section (Noshly-inspired centered form) */}
      <section className="bg-[var(--color-surface-primary)] py-16 md:py-24">
        <div className="container-site">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Left: Form */}
            <div className="lg:col-span-7">
              <p className="mb-2 text-[13.5px] font-bold uppercase tracking-[0.08em] text-[var(--color-accent)]">
                Send an Inquiry
              </p>
              <h2 className="text-[30px] font-bold md:text-[38px]">Contact Our Team</h2>
              <p className="mt-3 text-[15.5px] leading-relaxed text-[var(--color-ink-secondary)]">
                Fill out the form below and we&apos;ll open a pre-filled WhatsApp message directly
                to our team for a quick response — or call us anytime at{" "}
                <a
                  href={COMPANY.phoneHref}
                  className="font-semibold text-[var(--color-accent)] hover:underline"
                >
                  {COMPANY.phoneDisplay}
                </a>
                .
              </p>

              <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block text-[14px] font-semibold text-[var(--color-ink-primary)]"
                    >
                      Your name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Full name"
                      className="form-input"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-org"
                      className="mb-1.5 block text-[14px] font-semibold text-[var(--color-ink-primary)]"
                    >
                      Institution / Company
                    </label>
                    <input
                      id="contact-org"
                      type="text"
                      value={organization}
                      onChange={(e) => setOrganization(e.target.value)}
                      placeholder="Organization name"
                      className="form-input"
                    />
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block text-[14px] font-semibold text-[var(--color-ink-primary)]"
                    >
                      Email address *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="form-input"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="mb-1.5 block text-[14px] font-semibold text-[var(--color-ink-primary)]"
                    >
                      Phone number *
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98XXXXXXXX"
                      className="form-input"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-service"
                    className="mb-1.5 block text-[14px] font-semibold text-[var(--color-ink-primary)]"
                  >
                    Service required
                  </label>
                  <select
                    id="contact-service"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="form-input"
                  >
                    <option>Institutional &amp; Campus Mess Catering</option>
                    <option>Industrial &amp; Factory Canteens</option>
                    <option>Corporate Catering &amp; Facilities</option>
                    <option>Centralized Kitchens &amp; Bulk Dispatch</option>
                    <option>Healthcare, Retail &amp; Food Courts</option>
                    <option>Remote Site &amp; Project Kitchens</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block text-[14px] font-semibold text-[var(--color-ink-primary)]"
                  >
                    Requirements / Message *
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your location, approximate headcount, meal sessions, or preferred start date..."
                    className="form-input resize-y"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <button type="submit" className="btn-primary">
                    <RiWhatsappLine className="h-5 w-5" />
                    Send Inquiry via WhatsApp
                  </button>
                  <a href={COMPANY.emailHref} className="btn-outline-dark">
                    <RiMailLine className="h-4 w-4" />
                    Email Directly
                  </a>
                </div>

                {submitted && (
                  <p className="rounded-xl bg-[var(--color-accent-soft)] px-4 py-3 text-[14.5px] font-medium text-[var(--color-accent-hover)]">
                    WhatsApp opened with your inquiry details. You can also reach us directly at{" "}
                    {COMPANY.phoneDisplay} or {COMPANY.email}.
                  </p>
                )}
              </form>
            </div>

            {/* Right: Direct Contact Card */}
            <div className="lg:col-span-5">
              <div className="rounded-[var(--radius-card)] bg-[var(--color-surface-cream)] p-8">
                <h3 className="text-[22px] font-bold text-[var(--color-ink-primary)]">
                  Direct Contact
                </h3>
                <p className="mt-2 text-[15px] text-[var(--color-ink-secondary)]">
                  Official details for {COMPANY.legalName}.
                </p>

                <div className="mt-6 space-y-5">
                  <div className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--color-accent)] text-white">
                      <RiPhoneLine className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-[12.5px] font-bold uppercase tracking-[0.06em] text-[var(--color-ink-muted)]">
                        Phone &amp; WhatsApp
                      </p>
                      <a
                        href={COMPANY.phoneHref}
                        className="mt-0.5 block font-[var(--font-display)] text-[18px] font-bold text-[var(--color-ink-primary)] hover:text-[var(--color-accent)]"
                      >
                        {COMPANY.phoneDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--color-accent)] text-white">
                      <RiMailLine className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-[12.5px] font-bold uppercase tracking-[0.06em] text-[var(--color-ink-muted)]">
                        Email
                      </p>
                      <a
                        href={COMPANY.emailHref}
                        className="mt-0.5 block break-all text-[15.5px] font-semibold text-[var(--color-ink-primary)] hover:text-[var(--color-accent)]"
                      >
                        {COMPANY.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--color-accent)] text-white">
                      <RiGlobalLine className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-[12.5px] font-bold uppercase tracking-[0.06em] text-[var(--color-ink-muted)]">
                        Website
                      </p>
                      <a
                        href={`https://${COMPANY.domain}`}
                        className="mt-0.5 block text-[15.5px] font-semibold text-[var(--color-ink-primary)] hover:text-[var(--color-accent)]"
                      >
                        {COMPANY.domain}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--color-accent)] text-white">
                      <RiMapPinLine className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-[12.5px] font-bold uppercase tracking-[0.06em] text-[var(--color-ink-muted)]">
                        Registered Office
                      </p>
                      <p className="mt-0.5 text-[15px] leading-relaxed text-[var(--color-ink-secondary)]">
                        {COMPANY.registeredOffice.lines.join(" ")}
                      </p>
                      <p className="mt-2 text-[13.5px] font-semibold text-[var(--color-ink-primary)]">
                        GSTIN/UIN: {COMPANY.gstin}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Offices & Centralized Kitchens Band */}
      <section className="bg-[var(--color-surface-cream)] py-16 md:py-24">
        <div className="container-site">
          <div className="mx-auto max-w-2xl text-center">
            <p className="mb-3 text-[13.5px] font-bold uppercase tracking-[0.08em] text-[var(--color-accent)]">
              Where We Serve
            </p>
            <h2 className="text-[30px] font-bold md:text-[38px]">
              Offices &amp; Centralized Kitchens
            </h2>
            <p className="mt-3 text-[16px] text-[var(--color-ink-secondary)]">
              Operating 20+ active sites across India from our headquarters in Karaikudi and
              regional hubs in Chennai, Sriperumbudur, and Hosur.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {LOCATIONS.map((loc) => (
              <div
                key={loc.title}
                className="flex flex-col rounded-[var(--radius-card)] bg-[var(--color-surface-primary)] p-7 shadow-xs"
              >
                <span className="inline-block w-fit rounded-full bg-[var(--color-accent-soft)] px-3 py-1 text-[12px] font-bold uppercase tracking-[0.06em] text-[var(--color-accent)]">
                  {loc.badge}
                </span>
                <h3 className="mt-4 text-[19px] font-bold text-[var(--color-ink-primary)]">
                  {loc.title}
                </h3>
                <div className="mt-3 space-y-0.5 text-[14.5px] leading-relaxed text-[var(--color-ink-secondary)]">
                  {loc.addressLines.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </div>
                {loc.phone && (
                  <p className="mt-4 pt-3 text-[14px] font-semibold text-[var(--color-accent)] border-t border-[var(--color-line-subtle)]">
                    <a href={COMPANY.phoneHref}>{loc.phone}</a>
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
