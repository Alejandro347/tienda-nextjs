import type { NextConfig } from "next";

const api = new URL(process.env.BASE_URL ?? "http://localhost:8000");

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    remotePatterns: [new URL("/images/products/**", api)],
    // Next bloquea las imágenes de direcciones locales. Solo se permiten si la API está en este equipo.
    dangerouslyAllowLocalIP: ["localhost", "127.0.0.1"].includes(api.hostname),
  },
};

export default nextConfig;
