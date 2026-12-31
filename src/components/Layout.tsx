import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import {
  RiCloseLine,
  RiMailLine,
  RiMapPinLine,
  RiMenuLine,
  RiPhoneLine,
  RiWhatsappLine,
} from "@remixicon/react";
import { COMPANY } from "../data/siteData";

const NAV_ITEMS = [
  { label: "About", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Clients", to: "/clients" },
  { label: "Certifications", to: "/certifications" },
  { label: "Contact", to: "/contact" },
];

export default function Layout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    setMenuOpen(false);
  }, [pathname]);

  return (
    <div className="flex min-h-screen flex-col bg-[var(--color-surface-primary)]">
      {/* Sticky Warm Cream Header (Noshly-inspired) */}
      <header className="sticky top-0 z-50 border-b border-[var(--color-line-subtle)] bg-[var(--color-surface-cream)]/95 backdrop-blur-sm">
        <div className="container-site flex h-[76px] items-center justify-between gap-4">
          <Link
            to="/"
            className="flex shrink-0 items-center gap-3 rounded-xl px-1 py-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:ring-offset-2"
            aria-label="Selvi's Catering Private Limited Home"
          >
            <img
              src="/images/selvis-logo.png"
              alt="Selvi's Catering"
              className="h-12 w-auto object-contain"
            />
            <span className="hidden flex-col leading-tight sm:flex">
              <span className="font-[var(--font-display)] text-[15px] font-bold tracking-tight text-[var(--color-ink-primary)]">
                Selvi&apos;s Catering
              </span>
              <span className="text-[11px] font-medium uppercase tracking-[0.06em] text-[var(--color-ink-muted)]">
                Private Limited
              </span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary navigation">
            {NAV_ITEMS.filter((item) => item.to !== "/contact").map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `relative text-[15.5px] font-medium transition-colors ${
                    isActive
                      ? "text-[var(--color-accent)] after:absolute after:-bottom-1.5 after:left-0 after:right-0 after:h-[2px] after:rounded-full after:bg-[var(--color-accent)]"
                      : "text-[var(--color-ink-primary)] hover:text-[var(--color-accent)]"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <Link to="/contact" className="btn-primary !px-6 !py-2.5 !text-[15px]">
              Contact
            </Link>
          </nav>

          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--color-line-subtle)] bg-[var(--color-surface-primary)] text-[var(--color-ink-primary)] lg:hidden"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <RiCloseLine className="h-5 w-5" /> : <RiMenuLine className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile drawer */}
        {menuOpen && (
          <nav
            className="border-t border-[var(--color-line-subtle)] bg-[var(--color-surface-cream)] px-5 py-4 lg:hidden"
            aria-label="Mobile navigation"
          >
            <div className="flex flex-col gap-1">
              <NavLink
                to="/"
                end
                className={({ isActive }) =>
                  `rounded-xl px-3 py-2.5 text-[15.5px] font-medium ${
                    isActive
                      ? "bg-[var(--color-accent-soft)] text-[var(--color-accent)]"
                      : "text-[var(--color-ink-primary)] hover:bg-[var(--color-surface-sand)]/50"
                  }`
                }
              >
                Home
              </NavLink>
              {NAV_ITEMS.filter((item) => item.to !== "/contact").map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `rounded-xl px-3 py-2.5 text-[15.5px] font-medium ${
                      isActive
                        ? "bg-[var(--color-accent-soft)] text-[var(--color-accent)]"
                        : "text-[var(--color-ink-primary)] hover:bg-[var(--color-surface-sand)]/50"
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <div className="mt-3 flex flex-col gap-2 pt-2 border-t border-[var(--color-line-subtle)]">
                <Link to="/contact" className="btn-primary w-full !py-3">
                  Contact
                </Link>
                <a
                  href={COMPANY.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-outline-dark w-full !py-2.5"
                >
                  <RiWhatsappLine className="h-4 w-4" />
                  WhatsApp Us
                </a>
              </div>
            </div>
          </nav>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* 4-Column Warm Cream Footer (Noshly-inspired) */}
      <footer className="border-t border-[var(--color-line-subtle)] bg-[var(--color-surface-cream)]">
        <div className="container-site py-14 md:py-16">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {/* Navigation */}
            <div>
              <h3 className="mb-4 text-[17px] font-bold text-[var(--color-ink-primary)]">
                Navigation
              </h3>
              <ul className="space-y-2.5 text-[15px]">
                <li>
                  <Link
                    to="/"
                    className="text-[var(--color-ink-secondary)] underline decoration-[var(--color-line-subtle)] underline-offset-4 transition-colors hover:text-[var(--color-accent)] hover:decoration-[var(--color-accent)]"
                  >
                    Home
                  </Link>
                </li>
                {NAV_ITEMS.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="text-[var(--color-ink-secondary)] underline decoration-[var(--color-line-subtle)] underline-offset-4 transition-colors hover:text-[var(--color-accent)] hover:decoration-[var(--color-accent)]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contacts */}
            <div>
              <h3 className="mb-4 text-[17px] font-bold text-[var(--color-ink-primary)]">
                Contacts
              </h3>
              <ul className="space-y-3 text-[15px] text-[var(--color-ink-secondary)]">
                <li>
                  <a
                    href={COMPANY.phoneHref}
                    className="inline-flex items-center gap-2 transition-colors hover:text-[var(--color-accent)]"
                  >
                    <RiPhoneLine className="h-4 w-4 shrink-0 text-[var(--color-accent)]" />
                    {COMPANY.phoneDisplay}
                  </a>
                </li>
                <li>
                  <a
                    href={COMPANY.emailHref}
                    className="inline-flex items-center gap-2 break-all transition-colors hover:text-[var(--color-accent)]"
                  >
                    <RiMailLine className="h-4 w-4 shrink-0 text-[var(--color-accent)]" />
                    {COMPANY.email}
                  </a>
                </li>
                <li>
                  <a
                    href={COMPANY.whatsappHref}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 transition-colors hover:text-[var(--color-accent)]"
                  >
                    <RiWhatsappLine className="h-4 w-4 shrink-0 text-[var(--color-accent)]" />
                    Chat on WhatsApp
                  </a>
                </li>
              </ul>
            </div>

            {/* Registered Address */}
            <div>
              <h3 className="mb-4 text-[17px] font-bold text-[var(--color-ink-primary)]">
                Registered Office
              </h3>
              <div className="flex items-start gap-2 text-[14.5px] leading-relaxed text-[var(--color-ink-secondary)]">
                <RiMapPinLine className="mt-1 h-4 w-4 shrink-0 text-[var(--color-accent)]" />
                <div>
                  <p className="font-semibold text-[var(--color-ink-primary)]">
                    {COMPANY.legalName}
                  </p>
                  {COMPANY.registeredOffice.lines.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                  <p className="mt-2 text-[13.5px] font-medium text-[var(--color-ink-muted)]">
                    GSTIN: {COMPANY.gstin}
                  </p>
                </div>
              </div>
            </div>

            {/* Brand Summary */}
            <div className="flex flex-col items-start gap-4">
              <img
                src="/images/selvis-logo.png"
                alt="Selvi's Catering"
                className="h-14 w-auto object-contain"
              />
              <p className="text-[14.5px] leading-relaxed text-[var(--color-ink-secondary)]">
                {COMPANY.tagline}. Trusted by premier institutions, PSUs, and industries across
                India since {COMPANY.establishedYear}.
              </p>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-[var(--color-line-subtle)] pt-6 text-[13.5px] text-[var(--color-ink-muted)] sm:flex-row sm:items-center">
            <p>
              © {new Date().getFullYear()} {COMPANY.legalName}. All rights reserved.
            </p>
            <p>{COMPANY.domain}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
