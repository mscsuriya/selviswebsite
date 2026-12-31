interface PageBannerProps {
  title: string;
  subtitle?: string;
  image: string;
}

export default function PageBanner({ title, subtitle, image }: PageBannerProps) {
  return (
    <section className="relative flex min-h-[260px] items-center justify-center overflow-hidden bg-[var(--color-surface-dark)] py-16 md:min-h-[320px]">
      <img
        src={image}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-black/55" aria-hidden="true" />
      <div className="container-site relative z-10 text-center">
        <h1 className="text-[38px] font-bold tracking-tight text-white md:text-[50px]">
          {title}
        </h1>
        {subtitle && (
          <p className="mx-auto mt-4 max-w-2xl text-[16px] leading-relaxed text-white/90 md:text-[18px]">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
