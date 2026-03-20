import { defineWorkspace } from "vitest/config";
import react from "@vitejs/plugin-react";
import path from "path";

export default defineWorkspace([
  {
    test: {
      name: "ui",
      root: "./packages/ui",
      environment: "jsdom",
      include: ["src/**/*.test.{ts,tsx}"],
      setupFiles: ["../../test/setup.ts"],
      css: false,
    },
    plugins: [react()],
  },
  {
    test: {
      name: "patterns",
      root: "./packages/patterns",
      environment: "jsdom",
      include: ["src/**/*.test.{ts,tsx}"],
      setupFiles: ["../../test/setup.ts"],
      css: false,
    },
    plugins: [react()],
    resolve: {
      alias: {
        "@origen-kit/ui": path.resolve(__dirname, "packages/ui/src/index.ts"),
      },
    },
  },
]);
