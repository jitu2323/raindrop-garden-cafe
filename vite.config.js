import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { nitro } from "nitro/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

const NOT_PREBUNDLED = new Set([
  "react",
  "react-dom",
  "@tanstack/react-start",
  "@tanstack/react-router",
  "@tanstack/react-router-ssr-query",
  "tailwindcss-animate",
]);
const { dependencies } = JSON.parse(readFileSync(new URL("./package.json", import.meta.url), "utf8"));
const SDK_TRANSPORTS = ["partysocket", "socket.io-client"];
const PREBUNDLE = [...Object.keys(dependencies).filter((name) => !NOT_PREBUNDLED.has(name)), ...SDK_TRANSPORTS];
const BROWSER_PREBUNDLE = [
  "@tanstack/react-router",
  "@tanstack/react-router/ssr/client",
  "@tanstack/router-core",
  "@tanstack/router-core/isServer",
  "@tanstack/router-core/ssr/client",
  "@tanstack/router-core/scroll-restoration-script",
  "@tanstack/history",
  "@tanstack/start-fn-stubs",
  "seroval",
  "seroval-plugins/web",
  "cookie-es",
];

export default defineConfig({
  resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
  optimizeDeps: { include: [...PREBUNDLE, ...BROWSER_PREBUNDLE] },
  build: {
    rolldownOptions: {
      output: {
        strictExecutionOrder: true,
        codeSplitting: {
          groups: [
            {
              name: "react-vendor",
              test: /node_modules[\\/](?:react|react-dom|scheduler)[\\/]/,
              maxSize: 250000,
              priority: 30,
            },
            {
              name: "tanstack-vendor",
              test: /node_modules[\\/]@tanstack[\\/]/,
              maxSize: 250000,
              priority: 20,
            },
            {
              name: "ui-vendor",
              test: /node_modules[\\/](?:framer-motion|lucide-react|@radix-ui)[\\/]/,
              maxSize: 250000,
              priority: 15,
            },
            {
              name: "vendor",
              test: /node_modules[\\/]/,
              minSize: 30000,
              maxSize: 250000,
              priority: 10,
            },
          ],
        },
      },
    },
  },
  plugins: [tanstackStart({ srcDirectory: "src" }), nitro(), react()],
});
