import configConventional from "@commitlint/config-conventional";
import type { UserConfig } from "@commitlint/types";

const Configuration: UserConfig = {
  extends: ["@commitlint/config-conventional"],
  rules: {
    ...configConventional.rules,
    "type-enum": [
      2,
      "always",
      ["hotfix", ...configConventional.rules["type-enum"][2]],
    ],
  },
};

export default Configuration;
