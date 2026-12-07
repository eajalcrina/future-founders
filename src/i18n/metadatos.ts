// Metadatos de cada página en su idioma: título, descripción, canonical y los hreflang (es, en y x-default al español),
// sacados del mapa único de rutas. alternates de una página reemplaza al del layout, así que cada página lo trae completo.
import type { Metadata } from "next";
import { dict } from "./dict";
import { alternos, ruta, type Locale, type Pagina } from "./rutas";

type Opciones = {
  title: Metadata["title"];
  description: string;
  /** /workbook/<id>. */
  id?: string;
  /** Datos para compartir propios de la página (como hasta ahora: título, URL y, en /libro, el tipo «book»). */
  og?: { title: string; type?: "book" };
  robots?: Metadata["robots"];
};

export function metaPagina(pagina: Pagina, locale: Locale, o: Opciones): Metadata {
  const url = ruta(pagina, locale, o.id);
  const alt = alternos(pagina, o.id);
  // openGraph y twitter de una página reemplazan enteros a los del layout (fusión superficial): se arman completos
  // aquí, para que ninguna página comparta el título, la URL o la descripción de la portada.
  const titulo =
    o.og?.title ?? (typeof o.title === "string" ? o.title : o.title && "absolute" in o.title ? o.title.absolute : "Future Founders");
  return {
    title: o.title,
    description: o.description,
    alternates: { canonical: url, languages: alt },
    ...(o.robots ? { robots: o.robots } : {}),
    openGraph: {
      type: o.og?.type ?? "website",
      locale: dict(locale).meta.ogLocale,
      alternateLocale: locale === "es" ? "en_US" : "es_PE",
      siteName: "Future Founders",
      url,
      title: titulo,
      description: o.description,
    },
    twitter: { card: "summary_large_image", title: titulo, description: o.description },
  };
}
