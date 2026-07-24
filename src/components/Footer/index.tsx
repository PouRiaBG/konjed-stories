import type { SiteCopy } from "@/src/lib/localized-content";

export function Footer({ copy }: { copy: SiteCopy["footer"] }) {
  return (
    <footer className="bg-foreground px-5 py-10 text-background sm:px-6">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 text-center sm:flex-row sm:items-center sm:justify-between sm:text-left">
        <p className="text-sm font-semibold">{copy.brand}</p>
        <p className="text-sm text-background/70">
          {copy.credit}
        </p>
      </div>
    </footer>
  );
}
