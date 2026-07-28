import "server-only";

import { USDT_BNB_ADDRESS } from "./env";

export const supportConfig = {
  token: "USDT",
  chain: "BNB Smart Chain / BEP20",
  address: USDT_BNB_ADDRESS,
  hasAddress: USDT_BNB_ADDRESS.length > 0,
  contactEmail: "bonyadgozar.work@gmail.com",
};
