import react from "@vitejs/plugin-react";
import { defineConfig } from "vite-plus";

export default defineConfig({
  base: "/3dviz-pro-max-cn/",
  plugins: [react()],
  build: {
    target: "es2022",
    cssMinify: "lightningcss",
    rollupOptions: {
      output: {
        manualChunks(id: string) {
          if (id.includes("node_modules/three/")) return "vendor-three";
          if (id.includes("node_modules/react")) return "vendor-react";
        },
      },
    },
  },
  lint: {
    ignorePatterns: ["node_modules/**", "dist/**"],
  },
  fmt: {
    ignorePatterns: ["README.md", "node_modules/**", "dist/**"],
  },
});
