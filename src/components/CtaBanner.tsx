import { Link } from "react-router-dom";
import { RiWhatsappLine } from "@remixicon/react";
import { COMPANY } from "../data/siteData";

interface CtaBannerProps {
  title?: string;
  subtitle?: string;
}

export default function CtaBanner({
  title = "Ready to Cater Your Institution or Workplace?",
  subtitle = "Speak with our operations team to design a safe, nutritious, and cost-effective catering program tailored to your campus or facility.",
}: CtaBannerProps) {
  return (
    <section className="relative overflow-hidden bg-[var(--color-surface-dark)] py-20 md:py-24">
      <img
        src="/images/cta-spread.jpg"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-black/60" aria-hidden="true" />
      <div className="container-site relative z-10 text-center">
        <h2 className="mx-auto max-w-3xl text-[32px] font-bold leading-tight text-white md:text-[46px]">
          {title}
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-[16px] leading-relaxed text-white/90 md:text-[18px]">
          {subtitle}
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link to="/contact" className="btn-primary">
            Request a Proposal
          </Link>
          <a
            href={COMPANY.whatsappHref}
            target="_blank"
            rel="noreferrer"
            className="btn-outline-light"
          >
            <RiWhatsappLine className="h-5 w-5" />
            WhatsApp Us
          </a>
        </div>
      </div>
    </section>
  );
}
