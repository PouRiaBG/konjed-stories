import Image from "next/image";

type AboutCopy = {
  body: string;
  eyebrow: string;
  imageAlt: string;
  quote: string;
  secondBody: string;
  title: string;
};

export function AboutSection({ copy }: { copy: AboutCopy }) {
  return (
    <section id="about" className="bg-card px-5 py-24 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-[0.95fr_1.05fr] lg:gap-20">
          <div className="relative">
            <div className="absolute -left-4 -top-4 h-24 w-24 border-l border-t border-clay/60" />
            <div className="photo-shell aspect-4/5 rounded-[1.25rem] shadow-xl">
              <Image
                src="/images/Konjed-images/IMG_5186.webp"
                alt={copy.imageAlt}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="photo-polish object-cover object-[52%_54%]"
              />
            </div>
          </div>
          <div>
            <p className="section-eyebrow mb-5">{copy.eyebrow}</p>
            <h2 className="mb-6 text-4xl font-bold text-foreground text-balance md:text-5xl">
              {copy.title}
            </h2>
            <p className="mb-5 text-lg leading-relaxed text-foreground/80">
              {copy.body}
            </p>
            <p className="text-base leading-relaxed text-muted-foreground">
              {copy.secondBody}
            </p>
            <div className="mt-8 border-l-2 border-accent pl-5">
              <p className="text-2xl font-semibold leading-snug text-foreground text-balance">
                {copy.quote}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
