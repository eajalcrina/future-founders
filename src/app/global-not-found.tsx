import type { Metadata } from "next";
import { headers } from "next/headers";
import NoEncontrada from "@/vistas/NoEncontrada";
import { Raiz } from "./raiz";
import { SITE_URL } from "@/content/sitio";
import { dict } from "@/i18n/dict";

// 404 de todo el sitio. Con dos root layouts (español e inglés) no hay un layout común desde el que componer un
// not-found.tsx, así que Next pide global-not-found (guía de Next 16, not-found.js, «global-not-found.js»).
// El idioma lo marca src/proxy.ts, que solo corre bajo /en: pone la cabecera x-ff-locale y aquí se lee.

async function idioma() {
  return (await headers()).get("x-ff-locale") === "en" ? "en" : "es";
}

/**
 * Título propio y sin canonical ni datos para compartir: con los del sitio la 404 se presentaba como la portada.
 * Next añade noindex a las 404; se declara también aquí.
 */
export async function generateMetadata(): Promise<Metadata> {
  const locale = await idioma();
  const t = dict(locale);
  return {
    metadataBase: new URL(SITE_URL),
    title: `${t.noEncontrada.title} | Future Founders`,
    description: t.noEncontrada.lead,
    robots: { index: false, follow: true },
  };
}

export { viewport } from "./raiz";

export default async function GlobalNotFound() {
  const locale = await idioma();
  return (
    <Raiz locale={locale}>
      <NoEncontrada locale={locale} />
    </Raiz>
  );
}
