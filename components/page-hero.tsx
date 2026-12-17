import { MotionBackdrop } from "@/components/motion-backdrop";

export function PageHero({
  label,
  title,
  intro,
  image,
  imagePosition = "center",
}: {
  label: string;
  title: string;
  intro: string;
  image?: string;
  imagePosition?: string;
}) {
  if (!image) {
    return (
      <header className="border-b border-[var(--line)] bg-white py-14 sm:py-20">
        <div className="wrap">
          <p className="eyebrow text-[var(--brand-dark)]">{label}</p>
          <h1 className="mt-5 max-w-5xl text-5xl font-black tracking-[-.055em] sm:text-7xl">{title}</h1>
          <p className="mt-7 max-w-3xl text-xl leading-relaxed text-[var(--muted)]">{intro}</p>
        </div>
      </header>
    );
  }

  return (
    <header className="relative overflow-hidden border-b border-black bg-[var(--ink)] py-16 text-white sm:py-24">
      <MotionBackdrop src={image} position={imagePosition} strength={16} />
      <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/75 to-black/50" aria-hidden="true" />
      <div className="technical-grid absolute inset-0 opacity-20" aria-hidden="true" />
      <div className="wrap relative z-10">
        <p className="eyebrow text-[var(--brand)]">{label}</p>
        <h1 className="mt-5 max-w-5xl text-5xl font-black tracking-[-.055em] sm:text-7xl">{title}</h1>
        <p className="mt-7 max-w-3xl text-xl leading-relaxed text-white/75">{intro}</p>
      </div>
    </header>
  );
}
