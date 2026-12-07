import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: { globalNotFound: true },
  images: {
    formats: ["image/avif", "image/webp"],
  },
  // El toolkit de la primera edición se retira: sus enlaces llevan a las plantillas del workbook.
  // Los redirects se aplican antes que las rutas del sistema de archivos (guía de Next 16, redirects).
  async redirects() {
    return [
      { source: "/toolkit", destination: "/workbook", permanent: true },
      { source: "/toolkit/:path*", destination: "/workbook", permanent: true },
    ];
  },
  // Los PDF del kit y del workbook se reciben por el formulario: no van a los buscadores.
  async headers() {
    return [{ source: "/descargas/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, follow" }] }];
  },
};

export default nextConfig;
