import { defineConfig } from "astro/config";
import esa from "@alicloud-esa/astro";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  output: "static",
  adapter: esa({
    imageService: true,
    isr: {
      routes: {
        "/isr-route": {
          expiration: 10,
          swr: 60,
          tags: ["isr-route-demo"],
        },
      },
    },
    headers: [
      {
        source: "/api/(.*)",
        headers: {
          "x-esa-template": "astro-hybrid",
        },
      },
    ],
  }),
  image: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "zos.alipayobjects.com",
      },
    ],
  },
  vite: {
    // Keep send's CommonJS dependencies in the standalone FC server bundle.
    ssr: { noExternal: ["debug", "ms"] },
    plugins: [tailwindcss()],
  },
});
