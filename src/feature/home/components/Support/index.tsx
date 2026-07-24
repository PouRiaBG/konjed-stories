import Link from "next/link";
import { supportConfig } from "../../../../lib/support";

type SupportCopy = {
  body: string;
  cardBody: string;
  cardEyebrow: string;
  cardTitle: string;
  galleryCta: string;
  supportCta: string;
  title: string;
};

export function SupportSection({
  copy,
}: {
  copy: SupportCopy;
}) {
  return (
    <section id="support" className="bg-card px-5 py-20 sm:px-6">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 md:grid-cols-[1fr_0.82fr] md:items-center">
        <div>
          <p className="section-eyebrow mb-5">{copy.supportCta}</p>
          <h2 className="max-w-2xl text-4xl font-bold leading-tight text-foreground text-balance md:text-5xl">
            {copy.title}
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-foreground/80">
            {copy.body}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href={supportConfig.href}
              className="inline-flex min-h-11 items-center justify-center rounded-lg bg-accent px-5 text-sm font-bold text-accent-foreground shadow-sm transition hover:bg-foreground"
            >
              {copy.supportCta}
            </Link>
            <a
              href="#gallery"
              className="inline-flex min-h-11 items-center justify-center rounded-lg border border-border bg-background px-5 text-sm font-bold text-foreground shadow-sm transition hover:border-foreground"
            >
              {copy.galleryCta}
            </a>
          </div>
        </div>

        <aside className="border-l-0 border-t border-border pt-8 md:border-l md:border-t-0 md:pl-8 md:pt-0">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-accent">
            {copy.cardEyebrow}
          </p>
          <p className="mt-4 text-2xl font-bold leading-snug text-foreground text-balance">
            {copy.cardTitle}
          </p>
          <p className="mt-4 text-sm leading-6 text-muted-foreground">
            {copy.cardBody}
          </p>
        </aside>
      </div>
    </section>
  );
}
