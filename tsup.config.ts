import { copyFileSync } from "node:fs";
import { defineConfig } from "tsup";

export default defineConfig({
  entry: { index: "src/index.ts" },
  format: ["esm"],
  dts: true,
  target: "es2022",
  // everything in dependencies and peerDependencies stays an import; the host bundles it once
  onSuccess: async () => {
    for (const f of ["theme.css", "fonts.css", "tokens.css"]) copyFileSync(`src/${f}`, `dist/${f}`);
  },
});
