import type { Metadata } from "next";
import Link from "next/link";
import { supportConfig } from "../../lib/support";
import { siteConfig } from "../../lib/site";
import { CopyAddressButton } from "./copy-address-button";
import { Footer } from "@/src/components/Footer";

export const metadata: Metadata = {
  title: "Support Konjed",
  description:
    "Support Konjed's next photo story with a small USDT gift on BNB Smart Chain.",
  alternates: {
    canonical: "/support",
  },
  openGraph: {
    title: `Support Konjed | ${siteConfig.name}`,
    description:
      "Support Konjed's next photo story with a small USDT gift on BNB Smart Chain.",
    url: "/support",
    siteName: siteConfig.name,
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 900,
        alt: "Konjed, a cream British Shorthair cat from Tehran",
      },
    ],
    locale: siteConfig.locale,
    type: "website",
  },
};

const displayAddress = supportConfig.hasAddress
  ? supportConfig.address
  : "USDT on BNB address will be added before launch";

export default function SupportPage() {
  return (
    <main className="min-h-screen bg-background text-foreground font-sans">
      <section className="px-5 pb-20 pt-8 sm:px-6">
        <div className="mx-auto max-w-5xl">
          <nav className="mb-12 flex items-center justify-between rounded-full border border-border/80 bg-card/85 px-4 py-3 shadow-sm backdrop-blur-md">
            <Link
              href="/"
              className="flex items-center gap-3 text-lg font-bold tracking-tight text-foreground"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent text-sm text-accent-foreground">
                K
              </span>
              <span>Konjed</span>
            </Link>
            <Link
              href="/#gallery"
              className="rounded-full border border-border bg-background px-4 py-2 text-sm font-semibold text-foreground shadow-sm transition hover:border-foreground"
            >
              Gallery
            </Link>
          </nav>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_0.85fr] lg:items-start">
            <div className="rounded-[1.25rem] border border-border bg-card p-8 shadow-sm sm:p-10">
              <p className="section-eyebrow mb-5">Crypto support</p>
              <h1 className="text-4xl font-bold leading-tight text-foreground text-balance md:text-6xl">
                Support Konjed&apos;s next photo story.
              </h1>
              <p className="mt-6 text-lg leading-relaxed text-foreground/80">
                If Konjed made your day a little softer, you can send a small
                USDT support gift. It helps keep the gallery growing.
              </p>
              <p className="mt-5 text-base leading-relaxed text-muted-foreground">
                Please double-check the token and network before sending. Crypto
                transfers are final, and a wrong network can permanently lose
                the funds.
              </p>
            </div>

            <aside className="rounded-[1.25rem] border border-border bg-card p-6 shadow-sm sm:p-8">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-accent">
                Payment details
              </p>
              <dl className="mt-6 space-y-5">
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                    Token
                  </dt>
                  <dd className="mt-1 text-lg font-bold text-foreground">
                    {supportConfig.token}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                    Network
                  </dt>
                  <dd className="mt-1 text-lg font-bold text-foreground">
                    {supportConfig.chain}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                    Address
                  </dt>
                  <dd className="mt-2 overflow-hidden rounded-lg border border-border bg-background p-4 font-mono text-sm leading-6 text-foreground/90 break-all">
                    {displayAddress}
                  </dd>
                </div>
              </dl>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <CopyAddressButton
                  address={supportConfig.address}
                  disabled={!supportConfig.hasAddress}
                />
                <Link
                  href="/"
                  className="inline-flex w-full items-center justify-center rounded-full border border-border bg-background px-6 py-3 text-sm font-semibold text-foreground shadow-sm transition hover:-translate-y-0.5 hover:border-foreground sm:w-auto"
                >
                  Back home
                </Link>
              </div>

              <p className="mt-6 rounded-lg border border-border bg-accent-soft/70 p-4 text-sm leading-6 text-foreground/80">
                {supportConfig.note} Send a small test amount first if you are
                unsure.
              </p>

              {!supportConfig.hasAddress ? (
                <p className="mt-4 text-sm leading-6 text-clay">
                  Add `NEXT_PUBLIC_USDT_BNB_ADDRESS` before deploying this
                  support page publicly.
                </p>
              ) : null}
            </aside>
          </div>

          <div className="mt-8 rounded-[1.25rem] border border-border bg-card p-6 shadow-sm sm:p-8">
            <p className="section-eyebrow mb-4">Ideas and help</p>
            <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="text-2xl font-bold text-foreground text-balance">
                  Have an idea or want to help?
                </h2>
                <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground">
                  Use the email below to contact us. Suggestions, support ideas,
                  collaborations, and thoughtful notes are welcome.
                </p>
              </div>
              <a
                href={`mailto:${supportConfig.contactEmail}`}
                className="inline-flex items-center justify-center rounded-full border border-border bg-background px-6 py-3 text-sm font-semibold text-foreground shadow-sm transition hover:-translate-y-0.5 hover:border-foreground"
              >
                {supportConfig.contactEmail}
              </a>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
