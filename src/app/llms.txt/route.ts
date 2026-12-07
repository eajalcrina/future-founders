import { EMAIL, FOUNDERS, SITE_URL } from "@/content/sitio";
import { allWorkbookIds } from "@/content/workbook-util";
import { es } from "@/i18n/es";

// llms.txt (llmstxt.org): resumen del sitio para asistentes que leen en vivo. Se arma con los mismos diccionarios
// que la web, así las cifras y los nombres no se escriben dos veces.
export const dynamic = "force-static";

export function GET() {
  const s = es.sitio;
  const cifras = s.stats
    .map((x) => `${x.prefix ?? ""}${String(x.value).replace(".", ",")}${x.suffix ?? ""} ${x.label}`)
    .join("; ");
  const plantillas = allWorkbookIds().filter((id) => !id.startsWith("parte-"));
  const txt = `# Future Founders

> ${es.meta.descripcion}

Sitio en español, con versión en inglés en ${SITE_URL}/en.

## Datos
- Libro: Doble Agente (2.ª edición), de ${FOUNDERS.map((f) => f.name).join(" y ")}. Ebook e impreso en Amazon, y edición en PDF.
- Método por niveles: ${s.levels.map((l, k) => `${k} ${l}`).join(", ")}.
- Kit «Plan de salida»: cinco plantillas gratis, K.1 a K.5.
- Workbook gratis: ${plantillas.length} plantillas, con calculadoras en línea.
- Diagnóstico de nivel: cuatro preguntas, gratis.
- Cifras de Future Founders: ${cifras}. ${s.cifrasNota}
- Contacto: ${EMAIL}

## Páginas
- [Doble Agente, el libro](${SITE_URL}/libro)
- [Kit «Plan de salida»](${SITE_URL}/kit)
- [Diagnóstico de nivel](${SITE_URL}/diagnostico)
- [Programas por nivel](${SITE_URL}/programas)
- [Workbook](${SITE_URL}/workbook)
- [Valores del año por país](${SITE_URL}/actualizaciones)
- [English version](${SITE_URL}/en)

## Optional
${plantillas.map((id) => `- ${SITE_URL}/workbook/${id}`).join("\n")}
`;
  return new Response(txt, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
