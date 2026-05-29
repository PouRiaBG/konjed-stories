import Link from "next/link";
import { supportConfig } from "../../_lib/support";

export function SupportSection() {
  return (
    <section id="support" className="bg-card px-5 py-20 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 overflow-hidden rounded-[1.25rem] border border-border bg-background shadow-sm md:grid-cols-[1fr_0.9fr]">
          <div className="p-8 sm:p-10 lg:p-12">
            <p className="section-eyebrow mb-5">Support Konjed</p>
            <h2 className="max-w-2xl text-4xl font-bold leading-tight text-foreground text-balance md:text-5xl">
              Support Konjed&apos;s next photo story.
            </h2>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-foreground/80">
              If Konjed made your day a little softer, you can send a small
              USDT support gift. It helps keep the gallery growing.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href={supportConfig.href}
                className="inline-flex items-center justify-center rounded-full bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground shadow-sm transition hover:-translate-y-0.5 hover:bg-foreground"
              >
                Support Konjed
              </Link>
              <a
                href="#gallery"
                className="inline-flex items-center justify-center rounded-full border border-border bg-card/85 px-6 py-3 text-sm font-semibold text-foreground shadow-sm transition hover:-translate-y-0.5 hover:border-foreground"
              >
                See the gallery first
              </a>
            </div>
          </div>
          <div className="flex min-h-[280px] items-center bg-accent-soft p-8 sm:p-10 lg:p-12">
            <div className="w-full rounded-lg border border-border bg-card/85 p-6 shadow-sm">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-accent">
                Tiny support path
              </p>
              <p className="mt-4 text-2xl font-bold leading-snug text-foreground text-balance">
                Crypto support is available through {supportConfig.network}.
              </p>
              <p className="mt-4 text-sm leading-6 text-muted-foreground">
                The support page keeps the address, network reminder, and copy
                button in one calm place.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

