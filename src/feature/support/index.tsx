import Link from "next/link";

import { CopyAddressButton } from "./components/CopyAddressButton";
import {
  localeDirections,
  localeLanguageTags,
  type Locale,
} from "@/src/lib/i18n";
import type { SiteCopy } from "@/src/lib/localized-content";
import { supportConfig } from "@/src/lib/support";

export function SupportPageContent({
  copy,
  locale,
}: {
  copy: SiteCopy;
  locale: Locale;
}) {
  const supportPage = copy.supportPage;
  const homeSupport = copy.home.support;
  const displayAddress = supportConfig.hasAddress
    ? supportConfig.address
    : supportPage.disabledAddress;

  return (
    <section
      className="px-5 pb-20 pt-28 sm:px-6"
      dir={localeDirections[locale]}
      lang={localeLanguageTags[locale]}
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_0.85fr] lg:items-start">
          <div className="rounded-lg border border-border bg-card p-8 shadow-sm sm:p-10">
            <p className="section-eyebrow mb-5">{supportPage.eyebrow}</p>
            <h1 className="text-4xl font-bold leading-tight text-foreground text-balance md:text-6xl">
              {homeSupport.title}
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-foreground/80">
              {homeSupport.body}
            </p>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground">
              {supportPage.warning}
            </p>
          </div>

          <aside className="rounded-lg border border-border bg-card p-6 shadow-sm sm:p-8">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-accent">
              {supportPage.paymentDetails}
            </p>
            <dl className="mt-6 space-y-5">
              <div>
                <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                  {supportPage.token}
                </dt>
                <dd className="mt-1 text-lg font-bold text-foreground">
                  {supportConfig.token}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                  {supportPage.network}
                </dt>
                <dd className="mt-1 text-lg font-bold text-foreground">
                  {supportConfig.chain}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                  {supportPage.address}
                </dt>
                <dd className="mt-2 overflow-hidden rounded-lg border border-border bg-background p-4 font-mono text-sm leading-6 text-foreground/90 break-all">
                  {displayAddress}
                </dd>
              </div>
            </dl>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <CopyAddressButton
                address={supportConfig.address}
                copiedLabel={supportPage.copied}
                copyLabel={supportPage.copy}
                disabled={!supportConfig.hasAddress}
              />
              <Link
                href="/"
                className="inline-flex w-full min-h-11 items-center justify-center rounded-lg border border-border bg-background px-5 text-sm font-bold text-foreground shadow-sm transition hover:border-foreground sm:w-auto"
              >
                {supportPage.backHome}
              </Link>
            </div>

            <p className="mt-6 rounded-lg border border-border bg-accent-soft/70 p-4 text-sm leading-6 text-foreground/80">
              {supportPage.networkNote} {supportPage.noteSuffix}
            </p>

            {!supportConfig.hasAddress ? (
              <p className="mt-4 text-sm leading-6 text-clay">
                {supportPage.missingAddress}
              </p>
            ) : null}
          </aside>
        </div>

        <div className="mt-8 rounded-lg border border-border bg-card p-6 shadow-sm sm:p-8">
          <p className="section-eyebrow mb-4">{supportPage.contactEyebrow}</p>
          <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-2xl font-bold text-foreground text-balance">
                {supportPage.contactTitle}
              </h2>
              <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground">
                {supportPage.contactBody}
              </p>
            </div>
            <a
              href={`mailto:${supportConfig.contactEmail}`}
              className="inline-flex min-h-11 items-center justify-center rounded-lg border border-border bg-background px-5 text-sm font-bold text-foreground shadow-sm transition hover:border-foreground"
            >
              {supportConfig.contactEmail}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
