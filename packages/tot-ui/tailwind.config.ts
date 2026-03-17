import { tailwindBasicConfig } from "./src/settings/theme";
import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./src/**/*.tsx"],
  theme: tailwindBasicConfig,
  plugins: [require("tailwindcss-animate")],
};
export default config;
