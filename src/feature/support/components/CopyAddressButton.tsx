"use client";

import { useState } from "react";

type CopyAddressButtonProps = {
  address: string;
  copiedLabel: string;
  copyLabel: string;
  disabled?: boolean;
};

export function CopyAddressButton({
  address,
  copiedLabel,
  copyLabel,
  disabled = false,
}: CopyAddressButtonProps) {
  const [label, setLabel] = useState(copyLabel);

  async function copyAddress() {
    if (disabled || !address) {
      return;
    }

    await navigator.clipboard.writeText(address);
    setLabel(copiedLabel);
    window.setTimeout(() => setLabel(copyLabel), 1800);
  }

  return (
    <button
      type="button"
      disabled={disabled}
      onClick={copyAddress}
      className="inline-flex w-full min-h-11 items-center justify-center rounded-lg bg-accent px-5 text-sm font-bold text-accent-foreground shadow-sm transition hover:bg-foreground disabled:cursor-not-allowed disabled:bg-muted disabled:text-muted-foreground sm:w-auto"
    >
      {label}
    </button>
  );
}
