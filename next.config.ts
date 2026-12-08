import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: { globalNotFound: true },
  images: {
    formats: ["image/avif", "image/webp"],
    // 31 días: las imágenes nuevas llevan nombre nuevo (la caché va por URL), así que no hace falta caducarlas antes.
    minimumCacheTTL: 2678400,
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
    const unDia = [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }];
    return [
      { source: "/descargas/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, follow" }] },
      // el logotipo y los íconos se piden en cada página: sin esto salían con max-age=0
      { source: "/logo/:path*", headers: unDia },
      { source: "/icons/:path*", headers: unDia },
    ];
  },
};

export default nextConfig;
