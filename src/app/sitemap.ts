import type { MetadataRoute } from "next";
import { SITE_URL } from "@/content/sitio";
import { allWorkbookIds } from "@/content/workbook-util";
import { LOCALES, alternos, ruta, type Pagina } from "@/i18n/rutas";

// Las dos versiones de cada página, cada una con sus alternates (es, en y x-default al español),
// sacados del mapa único de rutas (src/i18n/rutas.ts). Guía de Next 16: sitemap, «Generate a localized Sitemap».
/**
 * Fecha del último cambio de contenido de cada página (no la de compilación: con esa, todas parecían nuevas en
 * cada despliegue). Se actualiza a mano al editar el contenido de la página.
 */
const FECHAS: Record<Pagina | "plantillas", string> = {
  inicio: "2026-12-07",
  libro: "2026-12-07",
  kit: "2026-12-07",
  diagnostico: "2026-12-07",
  programas: "2026-12-07",
  workbook: "2026-12-07",
  plantillas: "2026-11-24",
  actualizaciones: "2026-10-30",
  privacidad: "2026-11-16",
  terminos: "2026-11-16",
};

export default function sitemap(): MetadataRoute.Sitemap {
  const abs = (p: string) => `${SITE_URL}${p === "/" ? "" : p}`;
  const entrada = (pagina: Pagina, priority: number, changeFrequency: "monthly" | "yearly", id?: string) =>
    LOCALES.map((locale) => ({
      url: abs(ruta(pagina, locale, id)),
      lastModified: FECHAS[id ? "plantillas" : pagina],
      changeFrequency,
      priority,
      alternates: { languages: Object.fromEntries(Object.entries(alternos(pagina, id)).map(([k, v]) => [k, abs(v)])) },
    }));
  const main: [Pagina, number][] = [
    ["inicio", 1],
    ["libro", 0.9],
    ["kit", 0.9],
    ["diagnostico", 0.8],
    ["programas", 0.8],
    ["workbook", 0.6],
    ["actualizaciones", 0.5],
    ["privacidad", 0.2],
    ["terminos", 0.2],
  ];
  return [
    ...main.flatMap(([p, priority]) => entrada(p, priority, "monthly")),
    ...allWorkbookIds().flatMap((id) => entrada("workbook", 0.4, "yearly", id)),
  ];
}
