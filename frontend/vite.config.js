import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "node:path";

export default defineConfig({
  plugins: [react({ include: /src\/.*\.[jt]sx?$/ })],
  esbuild: {
    loader: "jsx",
    include: /src\/.*\.js$/,
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
  },
});