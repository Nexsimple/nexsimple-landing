import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";

export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [react(), mode === "development" && componentTagger()].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    target: "es2020",
    cssCodeSplit: true,
    chunkSizeWarningLimit: 600,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes("@splinetool")) return "spline-vendor";
          if (id.includes("framer-motion")) return "motion-vendor";
          if (id.includes("gsap") || id.includes("lenis")) return "gsap-vendor";
          if (id.includes("react-dom") || id.includes("react-router-dom")) return "react-vendor";
          if (id.includes("@radix-ui")) return "ui-radix";
          if (id.includes("@supabase") || id.includes("@tanstack/react-query")) return "supabase";
          if (id.includes("react-hook-form") || id.includes("@hookform") || id.includes("zod")) return "form";
          if (id.includes("lucide-react")) return "icons";
          if (id.includes("recharts")) return "charts";
        },
      },
    },
  },
}));
