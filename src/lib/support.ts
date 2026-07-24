const configuredUsdtBnbAddress =
  process.env.NEXT_PUBLIC_USDT_BNB_ADDRESS?.trim() ?? "";

export const supportConfig = {
  href: "/support",
  token: "USDT",
  chain: "BNB Smart Chain / BEP20",
  address: configuredUsdtBnbAddress,
  hasAddress: configuredUsdtBnbAddress.length > 0,
  contactEmail: "bonyadgozar.work@gmail.com",
};
