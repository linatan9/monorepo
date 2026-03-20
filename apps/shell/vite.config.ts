import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@platform-demo/shell-config": path.resolve(__dirname, "../../packages/shell-config/src"),
      "@platform-demo/tenant-config": path.resolve(__dirname, "../../packages/tenant-config/src"),
      "@platform-demo/auth": path.resolve(__dirname, "../../packages/auth/src"),
      // @platform-demo/ui — без алиаса: резолвится как пакет из dist (package.json main/module)
      "@platform-demo/shared-utils": path.resolve(__dirname, "../../packages/shared-utils/src"),
      "@platform-demo/observability": path.resolve(__dirname, "../../packages/observability/src"),
      borrower: path.resolve(__dirname, "../borrower/src/BorrowerApp.tsx"),
      underwriter: path.resolve(__dirname, "../underwriter/src/UnderwriterApp.tsx"),
    },
  },
  server: {
    port: 5000,
  },
});
