import Image from "next/image";

type HeroCopy = {
  aboutCta: string;
  body: string;
  eyebrow: string;
  galleryCta: string;
  imageAlt: string;
  noteEyebrow: string;
  noteText: string;
  quickFacts: { label: string; value: string }[];
  subtitle: string;
  title: string;
};

function QuickFactsList({
  className = "",
  facts,
  tone = "default",
}: {
  className?: string;
  facts: HeroCopy["quickFacts"];
  tone?: "default" | "light";
}) {
  return (
    <dl
      className={`grid max-w-xl grid-cols-1 gap-3 sm:grid-cols-3 ${className}`}
    >
      {facts.map((fact) => (
        <div
          key={fact.label}
          className={`rounded-lg border p-4 shadow-sm sm:border-l sm:bg-transparent sm:shadow-none ${
            tone === "light"
              ? "border-white/25 bg-white/10 text-white"
              : "border-border bg-card/60 text-foreground"
          }`}
        >
          <dt
            className={`text-xs font-semibold uppercase tracking-[0.14em] ${
              tone === "light" ? "text-white/70" : "text-muted-foreground"
            }`}
          >
            {fact.label}
          </dt>
          <dd
            className={`mt-1 text-sm font-semibold ${
              tone === "light" ? "text-white" : "text-foreground"
            }`}
          >
            {fact.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function HeroSection({ copy }: { copy: HeroCopy }) {
  return (
    <section
      id="home"
      className="relative isolate flex min-h-[92svh] items-center overflow-hidden px-5 pb-16 pt-28 text-white sm:px-6"
    >
      <Image
        src="/images/Konjed-images/IMG_5171.webp"
        alt={copy.imageAlt}
        fill
        fetchPriority="high"
        loading="eager"
        sizes="100vw"
        className="absolute inset-0 -z-20 object-cover object-[74%_18%] md:object-[58%_18%]"
      />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(18,27,24,0.84)_0%,rgba(18,27,24,0.62)_46%,rgba(18,27,24,0.2)_100%)]" />
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-end gap-10 lg:grid-cols-[0.95fr_0.55fr]">
        <div className="max-w-2xl">
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.18em] text-white/75">
            {copy.eyebrow}
          </p>
          <h1 className="mb-6 text-5xl font-bold leading-tight text-balance md:text-7xl">
            {copy.title}
          </h1>
          <p className="mb-6 text-xl leading-relaxed text-white/88 text-balance md:text-2xl">
            {copy.body}
          </p>
          <p className="max-w-xl text-base leading-relaxed text-white/72 md:text-lg">
            {copy.subtitle}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#gallery"
              className="inline-flex min-h-11 items-center justify-center rounded-lg bg-white px-5 text-sm font-bold text-foreground shadow-sm transition hover:bg-accent-soft"
            >
              {copy.galleryCta}
            </a>
            <a
              href="#about"
              className="inline-flex min-h-11 items-center justify-center rounded-lg border border-white/30 bg-white/10 px-5 text-sm font-bold text-white shadow-sm backdrop-blur transition hover:border-white/70"
            >
              {copy.aboutCta}
            </a>
          </div>
          <QuickFactsList
            facts={copy.quickFacts}
            className="mt-10 hidden md:grid"
            tone="light"
          />
        </div>
        <div className="rounded-lg border border-white/20 bg-white/10 p-5 backdrop-blur-md">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-white/70">
            {copy.noteEyebrow}
          </p>
          <p className="mt-2 text-base font-semibold leading-7 text-white">
            {copy.noteText}
          </p>
        </div>
        <QuickFactsList
          facts={copy.quickFacts}
          className="-mt-4 md:hidden"
          tone="light"
        />
      </div>
    </section>
  );
}
