const configuredUsdtBnbAddress =
  process.env.NEXT_PUBLIC_USDT_BNB_ADDRESS?.trim() ?? "";

export const supportConfig = {
  title: "Support Konjed",
  href: "/support",
  network: "USDT on BNB",
  token: "USDT",
  chain: "BNB Smart Chain / BEP20",
  address: configuredUsdtBnbAddress,
  hasAddress: configuredUsdtBnbAddress.length > 0,
  contactEmail: "bonyadgozar.work@gmail.com",
  note: "Only send USDT on BNB Smart Chain / BEP20. Sending another token or network may lose funds.",
};
