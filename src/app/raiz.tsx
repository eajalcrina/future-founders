// Piezas compartidas por los dos root layouts, (es)/layout.tsx y (en)/layout.tsx: fuentes, viewport,
// bandera .js y el documento <html> con su lang. Cada idioma tiene su root layout (guía de Next 16,
// «Creating multiple root layouts»), así <html lang> sale correcto en el HTML estático.
import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { EMAIL, FOUNDERS, INSTAGRAM_URL, SITE_URL } from "@/content/sitio";
import { dict } from "@/i18n/dict";
import { ruta, type Locale } from "@/i18n/rutas";

// Fuentes variables incluidas en el repo (src/app/fonts, licencia OFL): el build no depende de Google Fonts.
// Instanciadas a los ejes que el sitio usa (fonttools varLib.instancer): Archivo 400–800 y ancho 70–100 %, la serif
// 400–700 con tamaño óptico 16–24, su cursiva solo 400, la mono 400–700 y Caveat 600–700 solo con cifras y signos,
// porque solo pinta números dentro de las ilustraciones. Si se usa un peso o un ancho fuera de esos rangos, el
// navegador lo sintetiza: hay que volver a instanciar desde la fuente original.
const archivo = localFont({
  variable: "--font-archivo",
  src: [{ path: "./fonts/archivo-latin-wght400-800-wdth70-100.woff2", weight: "400 800", style: "normal" }],
  declarations: [{ prop: "font-stretch", value: "70% 100%" }],
  display: "swap",
});
const serif = localFont({
  variable: "--font-source-serif",
  src: [
    { path: "./fonts/source-serif-4-latin-wght400-700-opsz16-24.woff2", weight: "400 700", style: "normal" },
    { path: "./fonts/source-serif-4-latin-italic-400-opsz16-24.woff2", weight: "400", style: "italic" },
  ],
  display: "swap",
});
const mono = localFont({
  variable: "--font-jetbrains",
  src: [{ path: "./fonts/jetbrains-mono-latin-wght400-700.woff2", weight: "400 700", style: "normal" }],
  display: "swap",
});
// Sin precarga: solo aparece en las ilustraciones, nunca en la primera pantalla.
const hand = localFont({
  variable: "--font-caveat",
  src: [{ path: "./fonts/caveat-cifras-wght600-700.woff2", weight: "600 700", style: "normal" }],
  display: "swap",
  preload: false,
});

export const FUENTES = `${archivo.variable} ${serif.variable} ${mono.variable} ${hand.variable}`;

export const viewport: Viewport = {
  themeColor: "#F6F6F4",
  colorScheme: "light",
  // el encabezado fijo se extiende bajo la muesca del celular y suma el área segura (env(safe-area-inset-top))
  viewportFit: "cover",
};

/** Metadatos por defecto de cada root layout (las páginas ponen su título, descripción y hreflang). */
export function metadataRaiz(locale: Locale): Metadata {
  const t = dict(locale);
  const inicio = ruta("inicio", locale);
  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: t.meta.tituloDefecto,
      template: "%s | Future Founders",
    },
    description: t.meta.descripcion,
    applicationName: "Future Founders",
    authors: [{ name: "Eddie Ajalcriña" }, { name: "Lorenzo Ortiz" }],
    alternates: { canonical: inicio },
    openGraph: {
      type: "website",
      locale: t.meta.ogLocale,
      siteName: "Future Founders",
      url: inicio,
      title: "Future Founders",
      description: t.meta.descripcion,
    },
    twitter: { card: "summary_large_image", title: "Future Founders", description: t.meta.descripcion },
  };
}

/** Datos estructurados de la organización, en el idioma de la página. */
export function orgLd(locale: Locale) {
  const t = dict(locale);
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Future Founders",
    legalName: "Soluciones Regenerativas LLC",
    url: SITE_URL,
    logo: `${SITE_URL}/logo/logo-l4.svg`,
    email: EMAIL,
    description: t.meta.descripcion,
    areaServed: t.meta.areaServed,
    founder: FOUNDERS.map((f) => ({
      "@type": "Person",
      name: f.name,
      jobTitle: t.sitio.founders[f.key].role,
      url: f.webUrl,
      sameAs: [f.webUrl, f.linkedin],
    })),
    contactPoint: [{ "@type": "ContactPoint", telephone: "+51-989-338-401", contactType: "customer service", availableLanguage: "es" }],
    sameAs: [INSTAGRAM_URL],
  };
}

// Marca .js antes de pintar para que las entradas sutiles solo existan con JavaScript.
// Si el script del sitio no llega a correr, se quita a los 2,5 s y todo queda visible.
const JS_FLAG =
  "document.documentElement.classList.add('js');setTimeout(function(){if(!window.__rv)document.documentElement.classList.remove('js')},2500);";

/** Solo en /en: el sitio en inglés como WebSite con inLanguage «en» (el libro sigue con inLanguage «es» en /en/book). */
function sitioEnLd() {
  const t = dict("en");
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Future Founders",
    url: `${SITE_URL}${ruta("inicio", "en")}`,
    inLanguage: "en",
    description: t.meta.descripcion,
    publisher: { "@type": "Organization", name: "Future Founders", url: SITE_URL },
  };
}

export function Raiz({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  const ld = orgLd(locale);
  return (
    <html lang={locale} className={FUENTES} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: JS_FLAG }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />
        {locale === "en" && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(sitioEnLd()).replace(/</g, "\\u003c") }} />}
      </head>
      <body>{children}</body>
    </html>
  );
}
