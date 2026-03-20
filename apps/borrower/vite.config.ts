import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@platform-demo/shell-config": path.resolve(__dirname, "../../packages/shell-config/src"),
      // @platform-demo/ui — как пакет из dist (без алиаса на src)
      "@platform-demo/shared-utils": path.resolve(__dirname, "../../packages/shared-utils/src"),
    },
  },
  server: {
    port: 5001,
  },
});
