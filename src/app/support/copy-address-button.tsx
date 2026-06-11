"use client";

import { useState } from "react";

type CopyAddressButtonProps = {
  address: string;
  disabled?: boolean;
};

export function CopyAddressButton({
  address,
  disabled = false,
}: CopyAddressButtonProps) {
  const [label, setLabel] = useState("Copy address");

  async function copyAddress() {
    if (disabled || !address) {
      return;
    }

    await navigator.clipboard.writeText(address);
    setLabel("Copied");
    window.setTimeout(() => setLabel("Copy address"), 1800);
  }

  return (
    <button
      type="button"
      disabled={disabled}
      onClick={copyAddress}
      className="inline-flex w-full items-center justify-center rounded-full bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground shadow-sm transition hover:-translate-y-0.5 hover:bg-foreground disabled:cursor-not-allowed disabled:bg-muted disabled:text-muted-foreground disabled:hover:translate-y-0 sm:w-auto"
    >
      {label}
    </button>
  );
}

