# Auditoría de diciembre 2026: informes completos

Auditoría de rapidez, UX/UI, redundancias, relato, claridad de mensajes, SEO/GEO y versión en inglés de futurefounders.pe, pedida por Lorenzo Ortiz. Cinco revisores trabajaron en paralelo y en solo lectura sobre la versión publicada en `main` a inicios de diciembre de 2026 (antes de los commits 72de9a5, 657f2cc y 7c59054).

Cómo leer este documento:

- Cada sección reproduce sin cambios el informe final de un revisor. Los números de línea (`es.ts:123`, etc.) se refieren al código de ese momento y pueden haberse movido.
- Las rutas `/tmp/claude-0/...` apuntan a capturas, hojas y scripts del contenedor temporal de la sesión. Ya no existen; solo quedan como referencia.
- Lo que se aplicó está en los commits 72de9a5 (visual), 657f2cc (mensajes, SEO e inglés) y 7c59054 (rapidez) de la rama `claude/clever-edison-pcwxrr`. Lo que quedó pendiente o necesita decisión del dueño está en `TRASPASO.md`, sección «Pendientes».
- Dos hallazgos se descartaron tras revisar el código: una supuesta diferencia en el número de sesiones y un texto pequeño en las 21 ideas. Ambos venían de leer hojas de capturas reducidas.

## 1. Relato, mensajes y redundancias (asesor de diseño)

Auditoría de storytelling, claridad, redundancias y propuesta de valor del sitio en español. Solo lectura, no edité nada.

Archivos: `/home/user/future-founders/src/i18n/es.ts` (lo cito como `es.ts:línea`), `/home/user/future-founders/src/vistas/*.tsx`, `/home/user/future-founders/src/components/site/*.tsx`. Todo cambio en `es.ts` arrastra la misma clave en `en.ts` y, donde lo indico, metadatos e imagen para compartir.

Respeté la regla 6 ter (no inventar texto): cada texto propuesto se arma con frases que ya existen en el sitio, y cito de dónde salen.

#### Hallazgos por gravedad

##### Alta

**1. Inicio, banda del libro, y metadatos de /libro: la promesa del libro contradice al propio sitio**
- Evidencia: «Doble Agente te lleva de tu primer rol parcial a la independencia» (`es.ts:507`) y «para pasar de tu primer rol parcial a la independencia sin dejar tu cargo de golpe» (`es.ts:531`).
- Dos pantallas antes, el inicio dice «Diecisiete de los 21 capítulos preparan tu primer cliente» (`es.ts:493`), y /libro dice «La mayor parte del libro está en el nivel 0» (`es.ts:186`). El libro empieza en el sueldo, no en el primer rol.
- Cambio en `es.ts:507`: `Doble Agente te lleva de un sueldo a varios ingresos` (frase del índice del libro, `es.ts:543`).
- Cambio en `es.ts:531`: `…con un workbook para pasar de un sueldo a varios ingresos sin dejar tu cargo de golpe.` Es metadato, así que va anotado para el dueño.

**2. Inicio, héroe: la bajada habla de «ellos» y hay dos propuestas de valor en el sitio**
- Evidencia: «Future Founders acompaña a gerentes, directores y VP a fraccionar su trabajo en roles parciales, uno a uno, hasta que sus ingresos propios cubren su costo de vida.» (`es.ts:480`, igual en `es.ts:13`).
- El titular y el resto de la página tutean; esta frase va en tercera persona. «Fraccionar su trabajo» es jerga, y `docs/terminos.txt` ya retiró «fraccional».
- Familia A, «fraccionar en roles parciales»: `es.ts:13`, `:474`, `:480`. Familia B, «convertir tu experiencia en ingresos propios, nivel por nivel»: `es.ts:84`, `:537`, `:571`.
- Recomiendo la B: continúa el titular («Tu experiencia…») y ya está en el pie y en /libro.
- Texto para `es.ts:480`: `Future Founders te acompaña a convertir tu experiencia en ingresos propios, nivel por nivel, hasta que cubren tu costo de vida.`
- Alinear `es.ts:13` y `:474` (metadatos). El público ya lo dice el rótulo de arriba. Decisión del dueño.

**3. Inicio, héroe y Método: el método habla desde dentro de un libro que nadie presentó**
- Evidencia: «Marco 0.1 | La escalera», «Diecisiete de los 21 capítulos preparan tu primer cliente», «En el libro: Partes 01 a 04», «Son las plantillas K.1 y K.2 del kit» (`es.ts:492-493`, `:148`, `:152`).
- El héroe solo nombra el libro en el botón secundario «Conoce el libro». El producto central no aparece en los primeros 5 segundos.
- Cambio mínimo en `es.ts:479`, segunda parte del rótulo: `Método por niveles` pasa a `El método del libro Doble Agente`. Arrastra `og.inicio` solo si se quiere. Decisión del dueño.

**4. Inicio, tabla de Programas: los nombres chocan con la fila donde caen**
- Evidencia: la fila «Nivel 1, Primer rol parcial» contiene «Mastermind «Portafolio»». La fila «Nivel 2, Portafolio» contiene «Sesiones individuales de transición». La fila «Nivel 0, Salario» contiene «Taller «Tu primer rol parcial»» (`es.ts:168-178`).
- /programas ya lo resuelve con «Nivel 0, preparando el 1», «Nivel 1, camino al 2», «Nivel 2, camino al 3» (`es.ts:816`, `:834`, `:843`).
- Cambio en `Inicio.tsx:248-250`: pintar ese `levelLabel` en lugar de `Nivel {k}`. En la fila 0 se lee bien también con el kit y el Diagnóstico.

**5. /programas: «Ver fechas» y «Quiero ver las fechas» prometen fechas que no se ven**
- Evidencia: el botón del taller dice «Ver fechas» (`es.ts:822`) y baja a un formulario. Con el taller elegido, el botón de envío dice «Quiero ver las fechas» (`es.ts:866`, `ProgramForm.tsx:140`). El titular dice «Te escribimos con las fechas de la próxima convocatoria» (`es.ts:807`).
- La bajada «Las fechas, los cupos y las condiciones se publican con cada convocatoria.» (`es.ts:808`) repite el titular y lo contradice («se publican» contra «te escribimos»).
- Cambios: `es.ts:822` pasa a `Postular`; `ProgramForm.tsx:140` usa siempre `t.enviar` («Enviar postulación»); quitar el `sub` en `Programas.tsx:123`.
- El dato de cupos y condiciones no se pierde: está en el mensaje de éxito (`es.ts:869`).

**6. /kit, héroe: el titular promete calcular y lo primero es un formulario de cuatro campos**
- Evidencia: «Calcula cuántos meses aguantas sin sueldo» (`es.ts:640`). La calculadora que lo cumple está dos pantallas abajo, bajo «Prueba la K.1 con los números de Carmen o de Javier» (`es.ts:657`).
- Cambio: bajo las tres cifras del héroe (`Kit.tsx:34`), un `LinkArrow` a `#calculadora` con el texto existente `Calcular con mis números` (`es.ts:430`).

**7. /kit: dos formularios para el mismo kit en la misma página**
- Evidencia: arriba, nombre, correo, situación y país con «Descargar el kit». En el cierre, solo correo con «Recibir el kit» (`Kit.tsx:37` y `:133`).
- Quien baja hasta el final consigue lo mismo con un campo, y la hoja recibe registros incompletos.
- Recomendación: en /kit, el cierre sin formulario, con un botón a `#formulario`. La 6 bis fija «Recibir el kit» en los cierres, así que es decisión del dueño.

**8. Cierre de todas las páginas: «Agenda 30 minutos» compite con el kit**
- Evidencia: `FinalCta.tsx:26-28` pone la agenda bajo el campo de correo en inicio, /libro y /kit. En el inicio aparece además una pantalla antes («Si dudas por dónde empezar, Agenda 30 minutos», `Inicio.tsx:282`). Hoy abre WhatsApp.
- Recomendación: quitarla del cierre y dejarla donde responde una duda (Programas del inicio, /programas, resultado del nivel 3). Quita una vía de contacto, así que decide el dueño.

##### Media

**9. Nombre del CTA principal: seis variantes para la misma acción**
- Evidencia: «Descarga el kit» (`es.ts:77`, `:348`, `:743`, `:931`), «Kit gratis» (`:78`), «Descarga el kit «Plan de salida»» y «Descarga el kit gratis» (`:482-483`), «Descargar el kit» (`:350`), «Recibir el kit» (`:337`, `:672`), «empieza por el kit gratuito» (`:797`).
- Los botones del sitio van en infinitivo (Postular, Enviar, Abrir la K.1, Calcular con mis números, Descargar el PDF).
- Propuesta: `Descargar el kit` en `:77`, `:743`, `:931`; `Descargar el kit «Plan de salida»` en `:483`; `Descargar el kit gratis` en `:482`.
- «Recibir el kit» se queda para los cierres por correo (regla).
- El título del formulario (`:348`) quedaría igual a su botón: pasa a `Kit «Plan de salida»` (`:81`). En `:356`, `Workbook de Doble Agente` (`:879`).

**10. /programas, enlaces del héroe**
- Evidencia: «¿No sabes tu nivel? Haz el diagnóstico» (`es.ts:796`) lleva el nombre oficial en minúscula. «Nivel 0: empieza por el kit gratuito» (`:797`) lleva dos puntos reveladores.
- Cambios: `:796` pasa a `Hacer el Diagnóstico de nivel` (`:495`); `:797` pasa a `Nivel 0, empieza por el kit gratis`.

**11. /programas, bajada del héroe: conteo como descriptor**
- Evidencia: «Cinco programas, del taller de dos sesiones al sprint de 90 días.» (`es.ts:795`). Resume las tarjetas que vienen (6 ter).
- Cambio: quitar el párrafo en `Programas.tsx:35`.

**12. Inicio: «runway» aparece sin explicar**
- Evidencia: «Calcula tu runway y lo que te permite tu contrato.» (`es.ts:152`, igual en `:742`), y «Runway 7,0 meses» en las fichas. El cierre lo explica, siete pantallas después.
- Cambio en `:152` y `:742`: `Calcula tu runway, los meses que vives sin sueldo, y lo que te permite tu contrato.` (definición de `:427`).

**13. Inicio: el público se dice tres veces y con dos nombres**
- Evidencia: «Para ejecutivos senior en Latinoamérica» (`es.ts:479`), «gerentes, directores y VP» (`:480`), «Para gerentes, directores y VP de 38 a 55 años, con 12 a 25 años de carrera…» (`:500`).
- «38 a 55 años» es definición interna de segmento, y las fichas ya muestran edades.
- Con el hallazgo 2 queda una mención menos. Recorte de `:500`: `Para gerentes, directores y VP con 12 a 25 años de carrera en empresas grandes de Latinoamérica.` Decisión del dueño (segmentación).

**14. /libro: «una plantilla por capítulo» tres veces en la misma página**
- Evidencia: «Cada capítulo cierra con una plantilla del workbook y tres acciones para la semana.» (`es.ts:580`); «Cada capítulo abre con un caso y cierra con su plantilla» (`:596`); «21 plantillas, una por capítulo» y «Las tres acciones de cada capítulo» (`:561-562`).
- Cambio: quitar la última oración de `:580`.

**15. /libro, «De qué trata»: «cuatro ejecutivos» que luego resultan arquetipos**
- Evidencia: «Cuatro ejecutivos de Lima, Bogotá, Ciudad de México y Santiago recorren el método…» (`es.ts:580`); el recuadro de al lado dice «Los cuatro arquetipos están armados a partir de conversaciones…» (`:584`).
- Cambio en `:580`: `Cuatro arquetipos de Lima, Bogotá, Ciudad de México y Santiago recorren el método con números que puedes revisar.`
- En `:571`, «paso a paso» pasa a `nivel por nivel`.

**16. /libro#formatos: el plazo de 6 horas saldrá dos veces al activar Mercado Pago**
- Condicional: hoy no se ve. Con `CHECKOUT_URL`, la bajada (`es.ts:610`) y la tarjeta (`:616`) dicen el plazo a 200 px de distancia.
- Cambio en `Libro.tsx:279`: la tarjeta usa siempre `fo.pdfD`. La línea fijada queda una vez, en la bajada.

**17. Pie: tres nombres de empresa y un correo de otro dominio**
- Evidencia: «ff@redesignlab.org» (`/home/user/future-founders/src/content/sitio.ts:6`) en futurefounders.pe, junto a «Soluciones Regenerativas LLC» y «Redesign Lab» en las bios.
- Un correo del dominio propio ordena la lectura. Decisión del dueño.

##### Baja

**18. «Gratis» y «gratuito» alternan**
- Evidencia: «Kit gratuito» (`es.ts:334`, `:485`, `:639`, `:1192`); «Kit gratis», «Workbook gratis», «Gratis» (`:78`, `:572`, `:600`, `:683`, `:891`).
- Unificar en `Kit gratis`. `:1192` es imagen para compartir, va anotada para el dueño.

**19. Mensaje tras descargar el kit y cierre de /kit**
- Evidencia: «Empieza por la K.1: son 20 minutos y te deja el dato del que parte todo el método.» (`es.ts:351`, estado de éxito, no lo vi renderizado) y «…te deja el dato del que parte todo el método.» (`:671`).
- Tiene dos puntos reveladores y no dice cuál es el dato.
- Cambios: `:351` pasa a `Empieza por la K.1, que toma 20 minutos.`; `:671` pasa a `La K.1 toma 20 minutos y te deja tu runway con un decimal.` (`:305`).

**20. /kit, formulario: nombres que el visitante no conoce**
- Evidencia: «con los ejemplos de Carmen y Javier» (`es.ts:349`). Quien llega directo a /kit no sabe quiénes son.
- Cambio: `Un PDF que puedes llenar, con dos ejemplos resueltos y la regla de cada país.`

**21. /libro, Muestra: jerga**
- Evidencia: «En el medio va un marco con nombre que explica la idea con números.» (`es.ts:597`).
- Cambio: `En el medio va un marco que explica la idea con números.`

**22. Legales: nombre oficial en minúscula**
- Evidencia: «diagnóstico de nivel» (`es.ts:1081`, `:1113`, `:1140`) contra «Diagnóstico de nivel».
- Texto legal fijado: sumarlo a la revisión legal pendiente.

#### Respuesta a las siete preguntas

1. **Cinco segundos.** /kit, /libro, /diagnostico y /workbook se entienden. El inicio no dice que hay un libro y la bajada habla de terceros (2 y 3). /programas pierde una línea en un conteo (11).
2. **Arco del inicio.** Prueba, método, para quién, libro, programas, autores y cierre funciona. No hay sección de problema: vive solo en /libro (`es.ts:579`). Los autores llegan después de la oferta que deben respaldar.
3. **Redundancias.** Hallazgos 5, 7, 8, 13, 14 y 16. La idea «cuántos meses aguantas sin sueldo» se repite entre páginas a propósito y no la tocaría.
4. **CTAs.** El principal es claro en posición y color; falla en nombre (9) y compite con la agenda (8) y con un segundo formulario (7).
5. **Sobreexplicación y jerga.** Hallazgos 11, 12, 19, 20 y 21.
6. **Nombres.** Niveles y programas son coherentes salvo la tabla del inicio (4). Kit y workbook, bien. Fallan gratis/gratuito (18) y el Diagnóstico en minúscula (10, 22).
7. **Profesionalismo.** Lo que más suma es densidad, y está en la lista del dueño (C y D).

#### Decisiones del dueño (no implementables sin su aprobación)

- **Hallazgos 2, 3, 7, 8, 13 y 17**, y los metadatos e imágenes para compartir de 1 y 18.
- **A. Orden del inicio.** Pasar Nosotros entre el libro y Programas (`Inicio.tsx:392-394`): la banda del libro nombra a los autores y la sección siguiente los presenta antes de ofrecer programas. Arrastra el orden del menú (`es.ts:66-72`) y la posición reservada de Reseñas. Lo recomiendo, sin urgencia.
- **B. Problema en el inicio.** Si se quiere, reutilizar la segunda oración de `es.ts:579` como segunda línea del héroe. Va junto con la decisión ya abierta sobre «Avanzas con tu cargo a la vista…» (`es.ts:481`). «A la vista» es ambiguo; /libro lo dice mejor con «sin ocultárselo a tu empleador».
- **C. Densidad en celular.** El inicio mide 10.992 px a 390 y las cuatro fichas ocupan cerca de 3.000. Propuesta: en celular, guardar años de carrera, ahorro y costo de vida en el acordeón «Detalle» ya existente, y dejar cargo, runway, nivel y «Empieza por». La ficha está congelada en la sección 7.
- **D. /libro#metodo en escritorio.** Las 21 ideas abiertas ocupan unos 4.500 px entre «De qué trata» y la muestra. Propuesta: Partes 02 a 05 cerradas como en celular. Es regla de la sección 4.
- **E. Programas sin fechas ni precios.** Para este público se lee como oferta sin madurar. Con una convocatoria fechada, ponerla en `/programas#postular`.
- **Ya abiertas en `/home/user/future-founders/PENDIENTES-WEB.md`, con mi recomendación:**
  - quitar la nota de /libro#formatos (`es.ts:618`) y la de /programas (`:804`), porque no aportan dato;
  - resolver la credencial de Lorenzo: en /libro su ficha queda vacía junto a la de Eddie;
  - Amazon, Mercado Pago y agenda: el titular «PDF con Mercado Pago» sobre un botón «Pedir el PDF por WhatsApp» es lo más visible de lo pendiente.
- USD 26M en la bio y en las cifras: cerrado en la R5c, no lo reabro.

#### Implementables ya

Hallazgos 1 (titular), 4, 5, 6, 9, 10, 11, 12, 14, 15, 16, 19, 20 y 21, y 18 en sus textos visibles.

#### Cobertura

- **Revisado y limpio:** /diagnostico en reposo, /workbook (índice), /workbook/k1, navegación, pie, y el uso del magenta en lo visto.
- **Visto solo en texto, no renderizado:** resultado del Diagnóstico, estados de éxito y error de los formularios, /actualizaciones, legales y 404.
- **No revisado:** celular fuera del inicio, el tramo central de /libro#metodo (ideas 9 a 18), las Partes 02 a 05 del índice del workbook y todo /en.

## 2. Revisión visual en escritorio (revisor de capturas)

Revisé las 21 hojas de `/tmp/claude-0/s/665737144291/scratchpad/audit/hojas/escritorio_*.png`. Las hojas están reducidas entre 2,2 y 2,9 veces, así que los píxeles son aproximados y lo marcado «confirmar» conviene verlo a tamaño real. No conté como problema los desfases verticales entre ES y EN que solo vienen del largo del texto.

#### Alta

1. **`escritorio_inicio_completa__01.png`, tira 4, medio-derecha (tabla de programas).** La fila Portafolio parece decir «4 A 8 SESIONES», mientras `escritorio_programas_completa__01.png` dice «6 a 8 sesiones» y `escritorio_en_completa__01.png` «6 TO 8 SESSIONS». En la fila Mastermind, «GRUPOS DE 8 A 10» (ES) frente a «GROUPS OF 5 TO 10» (EN) tampoco parece coincidir. Confirmar a tamaño real y unificar.

2. **`escritorio_kit_completa__01.png` frente a `escritorio_en_kit_completa__01.png`, tira 2, abajo-izquierda (resultado de la calculadora).** En ES el rótulo «RUNWAY = A ÷ B / Meses que vives sin sueldo» va a la izquierda de «7,0 meses»; en EN va apilado encima y la cifra queda a la izquierda. Fijar una sola composición (rótulo a la izquierda, cifra a la derecha, alineados por la base).

3. **Banda negra de cierre: `escritorio_inicio_completa__02.png` tira 1 abajo, `escritorio_libro_completa__02.png` tira 3, `escritorio_kit_completa__01.png` tira 3, y sus pares EN.** Las dos columnas no comparten línea. «TU CORREO» arranca ~20 px por encima de la etiqueta de la izquierda en inicio, y a media altura del titular en libro. En EN la línea extra «The kit and the email are in Spanish» lo desplaza aún más. Alinear la parte superior del campo con la parte superior del titular en todas las páginas.

4. **Misma banda negra, campo y botón.** El botón magenta «Recibir el kit» / «Get the kit» se ve unos 4 px más alto que el campo de correo (sobresale por abajo). Igualar alturas. Confirmar.

5. **`escritorio_libro_completa__01.png` y `escritorio_en_book_completa__01.png`, tiras 2 a 4 («El método en 21 ideas»).** Son casi tres pantallas de tabla con descripciones de ~11–12 px en líneas largas y aire mínimo entre filas. Es la zona más densa del sitio. Subir la descripción a 14–15 px, limitarla a ~60 caracteres y dar ~24 px entre filas, o mostrar solo los títulos y desplegar la descripción.

6. **`escritorio_inicio_completa__01.png` y `escritorio_en_completa__01.png`, tira 3 (tarjetas de arquetipos).** Las etiquetas mono de la ficha se parten en dos líneas en una columna muy estrecha («AÑOS DE / CARRERA», «AHORRO / LÍQUIDO», «NIVEL DE / PARTIDA») y se leen a ~8 px. Ensanchar la columna de etiquetas a ~120 px para que quepan en una línea, y subirlas a 10–11 px.

7. **`escritorio_diagnostico_completa__01.png` y `escritorio_en_diagnostic_completa__01.png`, columna derecha.** La tarjeta del cuestionario termina en y≈600 y la columna izquierda sigue hasta y≈920, con ~320 px vacíos a la derecha. Hacer la tarjeta fija al desplazar o igualar su altura a la columna izquierda.

#### Media

8. **Mismas hojas de diagnóstico, izquierda-abajo.** Doble filete: el que cierra la fila «3 Independencia» (y≈826) y el superior de «NOTA» (y≈847) quedan a ~20 px. Quitar uno, o separar la nota ~48 px.

9. **`escritorio_inicio_completa__02.png` tira 1 y `escritorio_en_completa__02.png` (fundadores).** Eddie lleva subtítulo en negrita («Docente en MIT Professional Education desde 2022») y Lorenzo no, así que las biografías empiezan a distinta altura. La de Lorenzo es más corta y deja ~100 px vacíos antes de sus enlaces. Dar a Lorenzo una línea equivalente, o quitar el anclaje inferior de los enlaces y equilibrar el largo de los textos.

10. **`escritorio_inicio_completa__01.png` y `escritorio_en_completa__01.png`, tira 4 (tabla «Cada nivel tiene su programa»).** La fila Nivel 0 usa dos columnas de programas; las filas 1 a 3 solo una, con la mitad derecha vacía. Además el formato en mono queda pegado al nombre en unas filas y lejos en otras. Fijar una columna para el formato alineada a la derecha y reorganizar el Nivel 0 en una sola columna.

11. **`escritorio_actualizaciones_completa__01.png` y `escritorio_en_updates_completa__01.png`, tira 3, medio.** El bloque «Última revisión: 30 de octubre de 2026» + NOTA va sangrado (~x 320 px reales) y más angosto, cuando toda la página se apoya en el margen izquierdo de 64 px. Llevarlo al margen izquierdo con el ancho de los bloques «Trámites en curso».

12. **`escritorio_actualizaciones_completa__01.png`, tiras 1 y 2, primera columna de las tablas.** Cortes huérfanos: «…renta exenta del 25 / %)», «(45 / UIT)», «(24 UIT)» solo en la segunda línea. Ensanchar la primera columna ~40 px (a la segunda le sobra) y usar espacio de no separación antes de «%» y entre número y unidad.

13. **`escritorio_workbook_completa__01.png`, tira 1, izquierda.** «Tus primeras 20 / llamadas» se parte con espacio libre hasta «20 MIN»; en EN cabe en una línea. La lista K.1–K.5 mide ~350 px con la duración pegada, mientras las tablas de Partes ocupan todo el ancho, y son dos anchos para la misma fila. Dejar el título en una línea y dar a la lista del kit la misma retícula de columnas.

14. **`escritorio_workbook_completa__01.png` y `escritorio_en_workbook_completa__01.png`, tira 3, arriba.** «Cierre» / «Closing» en la columna de códigos es más ancho que «A.1» y casi toca el título de la fila («Qué hacer el lunes»). Ensanchar la columna de código o usar un código corto.

15. **`escritorio_kit_completa__01.png` y `escritorio_workbook_completa__01.png`, tira 1, formulario (control «¿En qué situación estás?»).** «Tengo un proyecto» casi toca los bordes de su segmento, y los tres segmentos tienen holguras distintas. Bajar el texto 1 px o dar más ancho al tercer segmento, con ~12 px de relleno lateral mínimo.

16. **`escritorio_en_kit_completa__01.png`, tira 1, izquierda.** El H1 «WORK OUT HOW MANY MONTHS YOU CAN LAST WITHOUT A SALARY» ocupa cinco líneas (cuatro en ES) y empuja las cifras «5 / 2 / 4» por debajo de la mitad del formulario. Ensanchar la columna del titular o bajar un escalón el tamaño en EN para quedar en cuatro líneas.

17. **`escritorio_en_book_completa__02.png`, tira 1, abajo-izquierda.** «The book explains / the method and / the workbook is / where you apply it» va en cuatro líneas cortas (tres en ES). Ampliar el ancho máximo del titular ~80 px.

18. **`escritorio_libro_completa__02.png`, tira 3, y `escritorio_kit_completa__01.png`, tira 3.** «Empieza antes / de comprar» se parte habiendo ancho de sobra (en EN va en una línea). «El orden depende / de si tienes / empleo o ya saliste» deja una línea media muy corta. Aplicar equilibrio de líneas y ampliar el ancho máximo.

19. **Navegación, todas las hojas (tira 1, arriba).** El mismo subrayado marca tres cosas: página activa («El libro», «Programas»), idioma activo («ES») y el enlace permanente «Diagnóstico de nivel». En páginas sin sección activa parece que la página activa es el diagnóstico. Quitar el subrayado fijo de «Diagnóstico de nivel» (o volverlo botón con borde) y reservar el subrayado para el estado activo.

20. **`escritorio_libro_completa__02.png` y `escritorio_en_book_completa__02.png`, tira 2, abajo.** Bajo las dos tarjetas de formatos aparece un filete de ~980 px reales, más corto que las tarjetas (~1310 px). Igualarlo al ancho del contenedor. Confirmar, porque queda en el borde de la tira.

21. **`escritorio_workbook_k1_completa__01.png`, tira 1, medio-izquierda.** «Saber cuántos meses aguantas sin sueldo.» es un titular con punto final; quitarlo. El recuadro gris «Trae los estados de cuenta de tus últimos tres meses.» parece una etiqueta de relleno de un diseño anterior. Pasarlo a una línea con filete como «Sabrás que terminaste cuando…».

#### Baja

22. **`escritorio_workbook_k1_completa__01.png` (tira 1 abajo-izquierda, tira 2 medio) y `escritorio_kit_completa__01.png` tira 2.** Hay pequeñas marcas «+» grises sueltas fuera de las esquinas de la tarjeta de la calculadora. Se leen como residuo. Quitarlas, o repetirlas en las cuatro esquinas si son intencionales.

23. **`escritorio_privacidad_completa__01.png` y `escritorio_terminos_completa__01.png`.** La columna de texto mide ~720 px reales pegada a la izquierda, con la mitad derecha vacía y el H1 más ancho que la columna. Poner el índice de secciones en la columna derecha o usar dos columnas (título a la izquierda, texto a la derecha).

24. **`escritorio_workbook_k1_completa__01.png`, tira 1, arriba (fila de metadatos).** «Kit «Plan de salida», antes / de la Parte 01» es la única de cinco celdas con dos líneas. Dar más ancho a esa celda o acortar a «Kit, antes de la Parte 01».

25. **Navegación ES frente a EN (p. ej. `escritorio_diagnostico_completa__01.png` y `escritorio_en_diagnostic_completa__01.png`).** El primer enlace empieza en x≈274 en ES y x≈294 en EN porque el grupo va centrado. Anclar el menú a una posición fija a la izquierda para que no salte al cambiar de idioma.

No vi magenta fuera de su rol, salvia fuera de los arquetipos ni texto en español sin traducir en EN, salvo nombres propios y avisos deliberados.

## 3. Revisión visual en celular (revisor de capturas)

Revisé las 25 hojas de celular. No hay desbordes horizontales ni contenido tapado, y los márgenes laterales son parejos (20 px) en todas las páginas. Solo encontré un corte real de texto (ítem 1); el resto son saltos de línea feos, bloques largos e inconsistencias entre ES y EN.

`workbook_k1`, `privacidad` y `terminos` no tienen hoja EN, así que no se compararon con su par. El encargo no traía `docs/terminos.txt`, por lo que los nombres solo se contrastaron entre páginas.

Todas las hojas están en `/tmp/claude-0/s/665737144291/scratchpad/audit/hojas/`; abajo cito solo el nombre del archivo.

#### Alta

1. **`celular_en_programs_completa__01.png`, tira 3, medio.** El selector «Workshop: Your first part-time role» se corta contra la flecha (se lee «rol»); en ES cabe. Arreglo: acortar la opción a «Workshop: First part-time role», o bajar la fuente del select a 15 px y reservar más espacio a la derecha.

2. **Flecha sola en la línea siguiente de un enlace.**
   - `celular_libro_completa__02.png`, tira 1, medio: «Ver las plantillas y descargar el workbook» y la flecha debajo.
   - `celular_kit_completa__01.png`, tira 3, abajo, y `celular_workbook_k1_completa__01.png`, tira 2, abajo: «Siguiente: tus tres runways (plantilla 1.1)» y la flecha debajo.
   - Arreglo: unir la flecha a la última palabra con un espacio de no separación o `white-space: nowrap` sobre «última palabra + flecha», en todos los enlaces con flecha.

3. **`celular_workbook_completa__01.png`, tira 2.** El icono de calculadora cae solo en una segunda línea en «2.1 Tus tres cifras de gasto» (arriba) y «10.1 Propuesta cuantificada» (abajo). Arreglo: pegar el icono a la última palabra con nowrap, o moverlo a la columna derecha junto a «40 MIN».

4. **`celular_libro_completa__01.png`, tira 4, y `__02.png`, tira 1 arriba (igual en `celular_en_book_completa__01/02.png`).** Las cuatro dobles páginas de muestra se muestran a 350 px de ancho: el texto es ilegible y ocupan unos 1.500 px de desplazamiento. Arreglo: mostrar una sola página por imagen (recorte de media doble página) en carrusel horizontal con ampliación al tocar, o dejar dos muestras.

5. **`celular_workbook_k1_completa__01.png`, tira 2, abajo.** Hay dos «siguiente» con destinos distintos a 150 px uno del otro: «Siguiente: tus tres runways (plantilla 1.1)» y «SIGUIENTE / K.2 Lo que dice tu contrato». Arreglo: dejar uno solo (la K.2, que sigue en el kit) y pasar la 1.1 a una mención dentro del texto.

#### Media

6. **Palabra sola en la última línea.**
   - `celular_en_programs_completa__01.png`, tira 1, medio: «Don't know your level? Take the Level / check».
   - `celular_en_workbook_completa__01.png`, tira 1: «What your contract / says».
   - `celular_workbook_completa__01.png`, tira 1: «Tus primeras 20 / llamadas».
   - `celular_en_book_completa__02.png`, tira 1: «The calculations for the four / archetypes».
   - `celular_diagnostico_completa__01.png` y `celular_en_diagnostic_completa__01.png`, tira 1: «…pyme / propia» y «…small / business».
   - Arreglo: `text-wrap: balance` en títulos, filas y enlaces; en EN acortar a «Not sure of your level? Take the Level check».

7. **`celular_kit_completa__01.png`, tira 1, medio (igual en `celular_en_kit_completa__01.png`).** Las tres cifras «5 / 2 / 4» tienen columnas de ancho desigual: «horas, aproximadamente» casi toca la tercera columna y «países con / su regla / general» baja a tres líneas. Arreglo: tres columnas iguales con textos cortos («plantillas», «horas», «países») o apilar en filas de número + texto.

8. **`celular_kit_completa__01.png`, tira 2 (K.1 a K.5).** La etiqueta «20 MIN» reserva una columna a la derecha en toda la fila, así que el texto serif queda en unos 205 px y parte en 3 o 4 líneas cortas («Terminas cuando tienes tu / runway con un decimal.»). Arreglo: que «20 MIN» comparta línea solo con el título y que las descripciones ocupen todo el ancho.

9. **`celular_workbook_completa__01.png`, tiras 2 y 3 (igual en EN).** La columna del número mide unos 96 px y deja el título en unos 190 px, con títulos de tres líneas («Guion de la conversación de diagnóstico»). «Cierre» / «Closing» usado como código queda pegado al título. Arreglo: columna de número de unos 56 px; en la última fila usar «CI» o poner el rótulo arriba.

10. **`celular_inicio_completa__01.png`, tiras 3 y 4 (igual en `celular_en_completa__01.png`).** Las cuatro fichas de arquetipos van completas y seguidas, unos 2.300 px con la misma tabla de cinco filas repetida. Arreglo: carrusel horizontal con ajuste, o fichas plegadas (nombre, cargo, nivel de partida y «Empieza por») con la tabla al tocar.

11. **`celular_actualizaciones_completa__01.png`, las cuatro tiras (igual en `celular_en_updates_completa__01.png`).** Cada valor ocupa unos 200 px con tres rótulos apilados («VALOR 2026 EN EL LIBRO», «DÓNDE SE USA», «DÓNDE VERIFICAR»); la página pasa de 6.000 px y los enlaces de país solo están arriba. Arreglo: poner «dónde se usa» y «dónde verificar» en una sola línea bajo el valor, y dejar la barra «Perú / México / Colombia / Chile» fija bajo la navegación.

12. **`celular_actualizaciones_completa__01.png`, tira 2, abajo (y EN).** En Colombia el rótulo «ANEXO C Y PLANTILLA C.1» baja debajo del título; en Perú, México y Chile va a la derecha en la misma línea. Arreglo: ponerlo siempre debajo del nombre del país.

13. **`celular_en_completa__01.png`, tira 1, hero.** El titular parte en «COMPANY. OR FOR / YOUR OWN.»; en ES «O PARA LA TUYA.» va en línea propia. Arreglo: salto forzado antes de «OR FOR YOUR OWN.».

14. **Un mismo CTA con cinco rótulos.** «Kit gratis» (barra), «Descarga el kit gratis» (hero de inicio), «Descargar el kit» (formulario de `/kit`), «Recibir el kit» (cierres) y «Descarga el kit» (K.1). Arreglo: dos formas como máximo, «Descargar el kit» para enlaces y formulario y «Recibir el kit» donde se pide el correo.

15. **`celular_programas_completa__01.png`, tira 2, arriba.** La tarjeta «MASTERMIND / Portafolio» queda justo antes de la cabecera «NIVEL 2, CAMINO AL 3 / Portafolio»: dos «Portafolio» seguidos con sentidos distintos. En inicio el mismo programa se llama «Mastermind «Portafolio»». Arreglo: usar «Mastermind «Portafolio»» también en `/programas`.

16. **ES frente a EN, enlace de agenda.**
   - `celular_inicio_completa__02.png`, tira 2, medio: «Si dudas por dónde empezar,» termina en coma y «Agenda 30 minutos» baja a otra línea.
   - `celular_programas_completa__01.png`, tira 3, medio: «Si prefieres conversar antes,» igual.
   - En EN va todo en una línea.
   - Arreglo: frases que cierren solas («¿Dudas por dónde empezar?», «¿Prefieres conversar antes?») con el enlace debajo.

17. **`celular_libro_completa__01.png`, tiras 2 y 3 (y EN).** En el índice, «AP / Apertura» lleva debajo «y kit» y «AN / Cierre» lleva «y anexos» en el lugar donde las otras partes dicen «Nivel 0»; se lee como un título partido. Arreglo: título completo («Apertura y kit», «Cierre y anexos») y dejar vacía la línea de nivel.

18. **Áreas táctiles pequeñas (por confirmar midiendo en el DOM).**
   - `celular_libro_completa__01.png`, tira 3: «Ver las 4 ideas +».
   - `celular_workbook_completa__01.png`: «Ver la parte».
   - Footer en todas las hojas: enlaces de 13 px con unos 31 px entre filas, y el cambio «ES | EN».
   - Arreglo: alto mínimo de 44 px por enlace y 14 a 15 px en el footer.

#### Baja

19. **Puntos finales en títulos.**
   - `celular_workbook_k1_completa__01.png`, tira 1, medio: «Saber cuántos meses aguantas sin sueldo.».
   - `celular_inicio_completa__01.png`, tira 2, abajo: «Emitiste o recibiste tu primer comprobante por un rol parcial.».
   - Hero de inicio: «…UNA EMPRESA. O PARA LA TUYA.» (confirmar si es intencional).
   - Arreglo: quitar el punto final.

20. **Rótulos que repiten el título.**
   - `celular_privacidad_completa__01.png`: «LEGAL / PRIVACIDAD» sobre «POLÍTICA DE PRIVACIDAD».
   - `celular_terminos_completa__01.png`: «LEGAL / TÉRMINOS» sobre «TÉRMINOS DE USO».
   - `celular_libro_completa__01.png`, tira 2: «EL MÉTODO» sobre «El método en 21 ideas».
   - `celular_libro_completa__02.png`, tira 2: «PDF» sobre «Libro en PDF».
   - Arreglo: dejar una sola línea de rótulo («LEGAL») o quitarlo.

21. **`celular_libro_completa__02.png`, tira 2, arriba (y EN).** En «Autores», Eddie lleva la línea «Docente en MIT Professional Education desde 2022» y Lorenzo no lleva ninguna; su ficha queda vacía junto a la foto. Arreglo: añadir una línea equivalente a Lorenzo o quitar la de Eddie.

22. **`celular_diagnostico_completa__01.png`, tira 1 (y EN).**
   - Doble filete seguido, a unos 20 px, entre el final de «Los cuatro niveles» y la «NOTA»: quitar uno.
   - Las opciones de respuesta única usan casillas cuadradas: usar marca de radio o resaltar la opción completa.
   - Los nombres de nivel van en negrita normal y no en la condensada de inicio: unificar.

23. **`celular_actualizaciones_completa__02.png`, arriba (y `celular_en_updates_completa__02.png`).** El bloque «Última revisión: 30 de octubre de 2026», la nota y «Ver las plantillas del workbook» están sobre papel cálido y se funden con el footer, que es del mismo color y no tiene filete. Arreglo: dejar ese bloque sobre papel claro o añadir filete y espacio antes del logo del footer.

24. **Footer (todas las hojas).** «Recursos» y «Contacto» van a una sola columna y dejan vacía la mitad derecha; el footer mide unos 950 px. Arreglo: meterlos en la misma grilla de dos columnas que «El método» / «El libro».

25. **Rastros por confirmar contra el sistema vigente (un solo ítem).**
   - Rótulos en mayúsculas monoespaciadas de unos 10 px en todo el sitio («AÑOS DE CARRERA», «DÓNDE VERIFICAR», «20 MIN»). Si se mantienen, subirlos a 11 o 12 px; en las fichas de arquetipos «AÑOS DE CARRERA» parte en dos líneas.
   - Cuadrado magenta dentro de las ilustraciones de arquetipos (inicio, tira 3, y kit, tira 3) y en la imagen del hero, fuera de los usos permitidos del magenta.
   - `celular_libro_completa__01.png`, tira 1, abajo: «EBOOK / IMPRESO / PDF / WORKBOOK GRATIS» apilado en cuatro líneas; pasarlo a una.

#### Fuera del conteo (contenido, no visual)

- `/terminos` dice «El libro en PDF se paga con Mercado Pago»; `/libro` dice «se pagará con Mercado Pago… Mientras activamos el pago en línea, el PDF se pide por WhatsApp». El título «Ebook e impreso en Amazon, PDF con Mercado Pago» también contradice el botón «Pedir el PDF por WhatsApp».
- El correo de contacto es `ff@redesignlab.org`, con un dominio distinto al del sitio.

## 4. Versión en inglés y SEO/GEO (auditor SEO/GEO)

#### Auditoría SEO/GEO y versión en inglés de futurefounders.pe (solo lectura)

Revisé con `curl` las 20 rutas indexables, las 72 plantillas `/workbook/[id]` en los dos idiomas, las 404, `robots.txt`, `sitemap.xml`, `llms.txt` y los PDF. No edité nada. Los fragmentos de código están sin compilar ni probar; la conducta de fusión de metadatos la confirmé en `node_modules/next/dist/docs/01-app/03-api-reference/04-functions/generate-metadata.md` (líneas 1326-1360).

**Lo que está bien y no necesita cambios:**
- `lang` es correcto en cada idioma, también en las 404.
- Canonical propio y hreflang recíproco es/en/x-default en las 90 URL, incluidas las de `workbook/[id]`.
- El sitemap trae las 90 URL con sus alternates.
- Hay un solo h1 por página, sin saltos de nivel y con al menos un h2.
- Ninguna imagen carece de alt.
- Las 20 imágenes para compartir responden 200 (`og.mjs`: «todas responden»), en PNG de 60 a 90 KB.
- El selector de idioma lleva a la página equivalente en todas las rutas reales.
- Ningún enlace interno de `/en` apunta a rutas en español, salvo el propio selector.
- No hay texto sin traducir ni palabras prohibidas, rayas o exclamaciones en `/en`.
- Los pares de `docs/terminos.txt` se respetan en texto, metadatos y JSON-LD, en los dos idiomas.
- Las cifras USD 26M+, USD 2,7M+ (2.7M+ en inglés), 155+ y 10+ coinciden; las reseñas no aparecen en el HTML.
- ES y EN tienen las mismas secciones y los mismos encabezados en todas las páginas.
- El h1 duplicado y el «You're done when / You'll know you're done when» de `/en/kit` son pares visible + `sr-only`, no defectos.

---

#### (A) SEO y GEO

##### Alta

**1. Open Graph y Twitter equivocados en casi todas las páginas**
- Rutas: todas, en los dos idiomas.
- Evidencia:
  - `/workbook`, `/workbook/k1`, `/actualizaciones` y sus pares EN sirven `og:title` «Future Founders», `og:url` `https://futurefounders.pe` (la portada) y la descripción genérica.
  - `/` y `/en` sirven `og:title` «Future Founders» y una `og:description` distinta de su meta descripción.
  - `/libro`, `/kit`, `/programas`, `/diagnostico`, `/privacidad`, `/terminos` y sus pares EN pierden `og:locale`, `og:site_name` y `og:type`.
  - En todas, `twitter:title` es «Future Founders» y `twitter:description` es la genérica.
- Causa: Next fusiona `openGraph` de forma superficial. Sin `og`, la página hereda el del layout; con `og`, lo reemplaza entero.
- Archivo: `/home/user/future-founders/src/i18n/metadatos.ts:16-26` y `/home/user/future-founders/src/app/raiz.tsx:60-68`.
- Arreglo: que `metaPagina` arme siempre `openGraph` y `twitter` completos. Reemplazar el cuerpo de la función por:
```ts
import { dict } from "./dict";
// ...
export function metaPagina(pagina: Pagina, locale: Locale, o: Opciones): Metadata {
  const t = dict(locale);
  const url = ruta(pagina, locale, o.id);
  const alt = alternos(pagina, o.id);
  const titulo = o.og?.title ?? (typeof o.title === "string" ? o.title : "Future Founders");
  return {
    title: o.title,
    description: o.description,
    alternates: { canonical: url, languages: alt },
    ...(o.robots ? { robots: o.robots } : {}),
    openGraph: {
      type: o.og?.type ?? "website",
      locale: t.meta.ogLocale,
      alternateLocale: locale === "es" ? "en_US" : "es_PE",
      siteName: "Future Founders",
      url,
      title: titulo,
      description: o.description,
    },
    twitter: { card: "summary_large_image", title: titulo, description: o.description },
  };
}
```
- En la portada, pasar `og: { title: t.titulo }` en `/home/user/future-founders/src/vistas/Inicio.tsx:23`.
- Las imágenes `opengraph-image` las sigue poniendo el framework. Conviene comprobar con `curl` tras compilar que `og:image` y `twitter:image` siguen saliendo.

**2. No existen `llms.txt` ni `llms-full.txt`**
- Rutas: `/llms.txt` y `/llms-full.txt` devuelven 404 con HTML. No hay archivo en `/home/user/future-founders/public/`.
- Arreglo: crear `src/app/llms.txt/route.ts` (y `llms-full.txt/route.ts`) generados desde los diccionarios, para que las cifras no se escriban a mano. Esqueleto:
```ts
import { SITE_URL, EMAIL } from "@/content/sitio";
import { es } from "@/i18n/es";
import { allWorkbookIds } from "@/content/workbook-util";
export const dynamic = "force-static";
export function GET() {
  const t = es;
  const txt = `# Future Founders

> ${t.meta.descripcion}

## Datos clave (revisados el ${FECHAS.inicio})
- Libro: Doble Agente (2.ª edición), de Eddie Ajalcriña y Lorenzo Ortiz. 21 capítulos en cinco partes. En español.
- Workbook gratuito: ${allWorkbookIds().filter((i) => !i.startsWith("parte-")).length} plantillas.
- Kit «Plan de salida»: cinco plantillas, K.1 a K.5, gratis.
- Diagnóstico de nivel: cuatro preguntas, gratis.
- Niveles: 0 Salario, 1 Primer rol parcial, 2 Portafolio, 3 Independencia.
- Contacto: ${EMAIL}

## Páginas
- [Doble Agente, el libro](${SITE_URL}/libro)
- [Kit «Plan de salida»](${SITE_URL}/kit)
- [Diagnóstico de nivel](${SITE_URL}/diagnostico)
- [Programas por nivel](${SITE_URL}/programas)
- [Workbook](${SITE_URL}/workbook)
- [Valores del año](${SITE_URL}/actualizaciones)
- [English version](${SITE_URL}/en)

## Optional
${allWorkbookIds().map((id) => `- ${SITE_URL}/workbook/${id}`).join("\n")}
`;
  return new Response(txt, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
```
- `FECHAS` es el mapa de fechas del hallazgo 3. El dueño debe decidir si las cifras 155+, 10+, USD 26M+ y USD 2,7M+ entran en «Datos clave», con la nota de atribución.

**3. El sitemap usa la fecha de compilación**
- Evidencia: las 90 URL traen `<lastmod>2026-12-07T22:26:32.381Z</lastmod>`, el momento del build; dos peticiones seguidas dan el mismo valor.
- Archivo: `/home/user/future-founders/src/app/sitemap.ts:9` (`const now = new Date();`) y `:14`.
- Arreglo: un mapa de fechas reales por página, que se cambia al editar el contenido. Semilla con fechas que ya constan en el repo:
```ts
// src/content/fechas.ts — fecha del último cambio de contenido de cada página (se actualiza a mano al editarla)
export const FECHAS: Record<Pagina | "plantillas", string> = {
  inicio: "2026-11-24", libro: "2026-11-24", kit: "2026-11-24", diagnostico: "2026-11-24",
  programas: "2026-11-24", workbook: "2026-11-24", plantillas: "2026-11-24",
  actualizaciones: "2026-10-30", privacidad: "2026-11-16", terminos: "2026-11-16",
};
```
- En `sitemap.ts`: `lastModified: FECHAS[id ? "plantillas" : pagina]`, y borrar `now`.
- Origen de las fechas: 30/10 es «Última revisión» de `/actualizaciones`; 16/11 es «Vigente desde» de los textos legales; 24/11 es el último commit de los diccionarios.

**4. Las fichas del método y tres preguntas del diagnóstico no están en el HTML del servidor**
- Rutas: `/`, `/en`, `/diagnostico`, `/en/diagnostic`.
- Evidencia en la escalera: el HTML solo trae el panel «Nivel 0, Salario» (titular, señal para subir, partes del libro). Los de los niveles 1, 2 y 3 no existen sin JavaScript.
- Evidencia en el diagnóstico: solo sale «Pregunta 1 de 4»; `grep -c 'Pregunta 2'` da 0 en ES y `'Question 2'` da 0 en EN.
- Archivos: `/home/user/future-founders/src/components/site/Ladder.tsx:217` y `:262` (`<Panel key={sel} k={sel} …/>`); `/home/user/future-founders/src/components/site/Diagnostico.tsx:45-46` y `:90`.
- Arreglo en Ladder: pintar los cuatro paneles y ocultar los no elegidos.
```tsx
{[0, 1, 2, 3].map((k) => (
  <div key={k} hidden={sel !== k}>
    <Panel k={k} t={t} s={s} nivel={nivel} />
  </div>
))}
```
- Lo mismo en la línea 262, con `mobile`.
- Arreglo en el diagnóstico: en `/home/user/future-founders/src/vistas/DiagnosticoPagina.tsx`, añadir bajo el cuestionario una lista de servidor con las cuatro preguntas y su ayuda, desde `t.diagnostico.cuestionario.preguntas`. Un `<ol>` bajo un h2 visible «Las cuatro preguntas» / «The four questions». Ese texto ya existe en el diccionario; no se inventa nada.

##### Media

**5. Descripciones fuera del rango de 140 a 160 caracteres**
- Evidencia (largo servido):

| Ruta | ES | EN |
|---|---|---|
| `/` | 168 | 170 |
| `/libro` | 172 | 180 |
| `/kit` | 173 | 182 |
| `/diagnostico` | 166 | 169 |
| `/programas` | 172 | 166 |
| `/workbook` | 227 | 226 |
| `/actualizaciones` | 214 | 215 |
| Genérica (`DESC`) | 180 | 172 |

- Las de plantillas van de 58 a 200: `/workbook/a-1` 58, `/workbook/k2` 85, `/workbook/parte-03` 68, `/en/workbook/18-1` 200.
- Archivos: `/home/user/future-founders/src/i18n/es.ts:474, 531, 636, 680, 790, 881, 946` y `/home/user/future-founders/src/i18n/en.ts:464, 521, 627, 672, 780, 870, 934`.
- Textos propuestos en español, cada uno contado en el rango (140 a 157):
  - 474: «Método por niveles para ejecutivos de Latinoamérica: fraccionas tu trabajo en roles parciales, uno a uno, hasta que tus ingresos propios cubren tu costo de vida.»
  - 531: «Doble Agente, de Eddie Ajalcriña y Lorenzo Ortiz: el método en 21 capítulos, con un workbook, para pasar de tu primer rol parcial a la independencia.»
  - 636: «Kit «Plan de salida» gratis: cinco plantillas, K.1 a K.5, para saber cuántos meses aguantas sin sueldo, qué permite tu contrato y qué haces si sales.»
  - 680: «Cuatro preguntas sobre tu situación, tu primer comprobante, tus ingresos propios y tu colchón te dicen en qué nivel estás y qué plantilla llenar ahora.»
  - 790: «Taller «Tu primer rol parcial», Primer Mandato, mastermind Portafolio, sesiones individuales de transición y Coconstrucción: uno para cada nivel de la escalera.»
  - 881: «Descarga gratis el workbook de Doble Agente: el kit K.1 a K.5, una plantilla por capítulo, los anexos por país y el cierre, con calculadoras en línea.»
  - 946: «Las cifras de Doble Agente que cambian cada año en Perú, México, Colombia y Chile, con el valor 2026 del libro y el sitio oficial donde verificar el vigente.»
- Textos propuestos en inglés (143 a 157):
  - 464: «A level-by-level method for executives in Latin America: you split your work into part-time roles, one at a time, until your own income covers your costs.»
  - 521: «Doble Agente, by Eddie Ajalcriña and Lorenzo Ortiz: the method in 21 chapters, with a workbook, from your first part-time role to independence. In Spanish.»
  - 627: «Free “Exit plan” kit: five templates, K.1 to K.5, to know how many months you can last without a salary and what your contract allows. In Spanish.»
  - 672: «Four questions about your situation, your first invoice, your own income and your cushion tell you which level you're at and which template to fill in.»
  - 780: «“Your first part-time role” workshop, First Mandate, Portfolio mastermind, one-on-one transition sessions and Co-building: one for each level of the ladder.»
  - 870: «Download the Doble Agente workbook for free: the K.1 to K.5 kit, one template per chapter, the country appendices and the closing. In Spanish.»
  - 934: «The Doble Agente figures that change every year in Peru, Mexico, Colombia and Chile, with the book's 2026 value and the official site to check the current one.»
- Plantillas (`/home/user/future-founders/src/vistas/WorkbookPlantilla.tsx:37`): completar las cortas con un sufijo del diccionario («Plantilla gratuita del workbook de Doble Agente.») y cortar las largas en límite de palabra a 160.

**6. Tres definiciones distintas de la organización**
- Evidencia:
  - Larga: `DESC` («Future Founders acompaña a gerentes, directores y VP… a fraccionar su trabajo…»), en JSON-LD y en el OG del layout. `es.ts:12-13`, `en.ts:14-15`.
  - Corta: la de la portada («Método por niveles para ejecutivos senior…»). `es.ts:474`, `en.ts:464`.
  - Tercera: `/home/user/future-founders/src/app/manifest.ts:9` («Método por niveles para ejecutivos que construyen ingresos propios sin abandonar su empleo de golpe.»).
  - Cuarta: el pie («Ayudamos a ejecutivos senior de Latinoamérica a convertir su experiencia en ingresos propios, nivel por nivel»).
- Arreglo: dejar dos constantes por idioma, `DESC_CORTA` y `DESC_LARGA`, en `es.ts` y `en.ts`. La corta va en la meta descripción de la portada, el manifest y el pie; la larga, en JSON-LD y `llms.txt`.
- En `manifest.ts:9`: `description: es.inicio.meta.descripcion`.

**7. JSON-LD sin `@id`, sin WebSite en español y sin migas de pan**
- Evidencia:
  - Organization y las dos Person no tienen `@id`. Las Person se repiten enteras en `founder` (layout) y en `author` (Book).
  - WebSite solo sale en `/en` (`raiz.tsx:123`).
  - No hay BreadcrumbList en ninguna página; `/workbook/k1` solo sirve Organization.
  - El `publisher` del Book es un nodo suelto, sin referencia a la organización.
  - `sameAs` de la organización solo trae Instagram.
- Archivos: `/home/user/future-founders/src/app/raiz.tsx:73-96` y `:103-116`; `/home/user/future-founders/src/vistas/Libro.tsx:46-56`.
- Arreglo en `raiz.tsx`:
```ts
export const ORG_ID = `${SITE_URL}/#organizacion`;
export const personaId = (key: string) => `${SITE_URL}/#${key}`;
// en orgLd: "@id": ORG_ID, y en cada founder: "@id": personaId(f.key)
// WebSite en los dos idiomas:
{ "@context": "https://schema.org", "@type": "WebSite", "@id": `${SITE_URL}${ruta("inicio", locale)}#sitio`,
  name: "Future Founders", url: `${SITE_URL}${ruta("inicio", locale)}`, inLanguage: locale,
  publisher: { "@id": ORG_ID } }
```
- En `Libro.tsx`: `"@id": \`${SITE_URL}/libro#libro\``, `publisher: { "@id": ORG_ID }` y cada autor con `"@id": personaId(fu.key)` además de nombre, URL y `sameAs`.
- En `WorkbookPlantilla.tsx` y las demás vistas: BreadcrumbList con los nombres del menú, por ejemplo Inicio › Workbook › Plantilla K.1.
- `offers` del libro: no hay precio en los diccionarios, así que queda pendiente del dueño. No proponer precio.
- Programas: `programas.ts` dice «Sin precios: se publican con cada convocatoria», así que no corresponde Course con fechas. No hay FAQ en el sitio, así que no va FAQPage.

**8. La 404 hereda título, canonical y `og:url` de la portada**
- Evidencia: `/noexiste` y `/workbook/zzz` sirven el título de la portada, `canonical` `https://futurefounders.pe` y `og:url` de la portada. `/en/nope` sirve `canonical` `https://futurefounders.pe/en`. El `noindex` sí está.
- Evidencia del selector: en `/workbook/zzz` el enlace EN apunta a `/en/workbook/zzz`, otra 404.
- Archivo: `/home/user/future-founders/src/app/global-not-found.tsx:15-17`.
- Arreglo:
```ts
export async function generateMetadata(): Promise<Metadata> {
  const locale = await idioma();
  const t = dict(locale);
  return { metadataBase: new URL(SITE_URL), title: `${t.noEncontrada.title} | Future Founders`, description: t.noEncontrada.lead, robots: { index: false, follow: true } };
}
```
- Así no sale canonical ni OG. En `/home/user/future-founders/src/components/site/SelectorIdioma.tsx`, cuando `identificar(pathname)` no encuentra la plantilla, enlazar al inicio del otro idioma.

**9. La página del libro y la política contradicen los términos sobre el pago del PDF**
- Rutas: `/libro` y `/terminos` (y sus pares EN).
- Evidencia: `/libro` dice «El libro en PDF se pagará con Mercado Pago… Mientras activamos el pago en línea, el PDF se pide por WhatsApp» (`es.ts:612`, `en.ts:603`). `/terminos` afirma sin condición «El libro en PDF se paga con Mercado Pago… Después del pago te enviamos el PDF… en un plazo máximo de 6 horas» (`es.ts:1155`, `en.ts:1139`).
- Causa probable: este servidor corre sin `NEXT_PUBLIC_CHECKOUT_URL`, `NEXT_PUBLIC_AMAZON_URL` ni `NEXT_PUBLIC_AGENDA_URL`.
- Efectos visibles hoy:
  - El botón de Amazon lleva a una búsqueda (`amazon.com/s?k=Doble+Agente+…`).
  - «Agenda 30 minutos» abre WhatsApp, aunque la política de privacidad menciona «Google Calendar».
- Arreglo: confirmar las variables de producción. Si el pago sigue sin activarse, condicionar el párrafo de los términos igual que el de `/libro`, con dos variantes en el diccionario elegidas con `CHECKOUT_URL`.

**10. Los PDF de descarga se pueden indexar**
- Evidencia: `/descargas/doble-agente-kit.pdf` y `/descargas/doble-agente-workbook.pdf` devuelven 200 `application/pdf`, sin `X-Robots-Tag`. Son el imán de los formularios.
- Archivo: `/home/user/future-founders/next.config.ts` (no hay `headers()`).
- Arreglo:
```ts
async headers() {
  return [{ source: "/descargas/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, follow" }] }];
},
```

**11. La cifra USD 26M tiene dos atribuciones**
- Ruta: `/` y `/en`.
- Evidencia: la franja dice «USD 26M+ en facturación», con la nota «Trayectoria combinada de los fundadores y de los participantes de los programas». La bio de Eddie dice que el portafolio de Redesign Lab «facturó USD 26 millones en 2025».
- Es la misma cifra atribuida a dos sujetos distintos; un asistente la citará de una de las dos formas.
- Arreglo: que el dueño fije una sola atribución en la nota de la franja. No cambio la cifra.
- Además, «Docente en MIT Professional Education desde 2022» y los cargos en TASA, Alicorp-Vitapro y Grupo Gloria no tienen enlace de respaldo en la página; el `sameAs` solo trae web propia y LinkedIn. No hice consultas externas.

##### Baja

**12. `robots.txt` no nombra a los asistentes ni trae señal de uso de contenido**
- Evidencia: solo `User-Agent: *`, `Allow: /`, `Disallow: /api/`. Ya admite a todos; la regla pide nombrar a los que leen en vivo.
- Archivo: `/home/user/future-founders/src/app/robots.ts:6`.
- Arreglo:
```ts
rules: [
  { userAgent: "*", allow: "/", disallow: ["/api/"] },
  { userAgent: ["Claude-User", "ClaudeBot", "Claude-SearchBot", "Perplexity-User", "PerplexityBot", "ChatGPT-User", "OAI-SearchBot", "GPTBot", "Google-Extended"], allow: "/", disallow: ["/api/"] },
],
```
- Content-Signal: `MetadataRoute.Robots` no tiene ese campo. Si el dueño la quiere, hay que pasar a un `public/robots.txt` estático y borrar `robots.ts`.

**13. Patrón de títulos inconsistente en la portada**
- Evidencia: `/` usa «Future Founders | Tu experiencia puede trabajar para más de una empresa» (marca al inicio, 71 caracteres); el resto usa «Página | Future Founders». Las 404 heredan ese mismo título.
- Archivo: `es.ts:59` y `:472`; `en.ts:61` y `:462`.
- Arreglo: invertir el orden. «Tu experiencia puede trabajar para más de una empresa | Future Founders» y «Your experience can work for more than one company | Future Founders».
- Sin contar el sufijo, solo un título pasa de 60: `/en/workbook/5-1` (68). Se puede acortar en `/home/user/future-founders/src/content/en/workbook-en.ts` a «Your cash flow without a salary and your decision line» con el patrón «5.1: …», o dejarlo.

**14. Dos erratas en metadatos de plantillas**
- `/workbook/9-1` y `/en/workbook/9-1`: la descripción sale con «¿Alcanza el mercado?.» y «Is the market big enough?.».
  - Archivo: `/home/user/future-founders/src/vistas/WorkbookPlantilla.tsx:37`.
  - Arreglo: `${p.where}${/[?!.]$/.test(p.where) ? "" : "."}`.
- `/workbook/cierre`: el título es «Plantilla Cierre: Qué hacer el lunes».
  - Archivo: `es.ts:885`.
  - Arreglo: `plantillaTituloCierre: "Plantilla de cierre: {titulo}"`, como ya hace el inglés («Closing template»).

**15. `/toolkit` redirige con 307 temporal**
- Evidencia: `HTTP/1.1 307 Temporary Redirect`, `location: /workbook`. El comentario del código dice que el toolkit está retirado.
- Archivo: `/home/user/future-founders/next.config.ts:12-13`.
- Arreglo: `permanent: true` (308) en las dos reglas.
- Los archivos `src/app/(es)/toolkit/` siguen con metadatos propios y `canonical: "/toolkit"`, inalcanzables. Conviene borrarlos cuando el dueño lo confirme.

**16. Fuentes oficiales sin `nofollow`**
- Rutas: `/actualizaciones` y `/en/updates`.
- Evidencia: los 12 enlaces a SUNAT, DOF, INEGI, DIAN, UGPP, SII, Dirección del Trabajo y demás llevan `rel="noopener noreferrer"`.
- Arreglo: en el enlace de fuente de `/home/user/future-founders/src/vistas/Actualizaciones.tsx`, `rel="nofollow noopener noreferrer"`.
- Es regla del plugin; con fuentes de gobierno el efecto es mínimo. Queda a criterio del dueño.

**17. `/actualizaciones` muestra la fecha de revisión pero no la declara**
- Evidencia: el texto dice «Última revisión: 30 de octubre de 2026» / «Last reviewed: October 30, 2026». No hay JSON-LD propio en la página.
- Arreglo: añadir en `Actualizaciones.tsx` un `WebPage` con `lastReviewed: "2026-10-30"` e `inLanguage`, tomado del mismo dato que pinta la línea visible.

---

#### (B) Versión en inglés

No hay hallazgos de gravedad alta. No toqué las decisiones abiertas del dueño (titular del hero, «Book 30 minutes», «own income», «part-time role», nombres de programas); ninguna empeoró.

##### Media

**18. «See the part 01, Diagnosis»**
- Ruta: `/en/workbook`, cinco veces (una por parte).
- Evidencia: el enlace visible dice «See the part» y el `sr-only` añade «01, Diagnosis».
- Archivo: `/home/user/future-founders/src/i18n/en.ts:888`.
- Arreglo: `verParte: "See Part"`. Queda «See Part 01, Diagnosis».

**19. Voz pasiva literal en la compra del libro**
- Rutas: `/en/book` y `/en/terms`.
- `en.ts:603`, «The PDF edition will be paid with Mercado Pago…» → «You'll be able to pay for the PDF edition with Mercado Pago: credit card, debit card or account balance. While we set up online payment, you can order the PDF on WhatsApp.»
- `en.ts:601`, «The PDF edition is paid with Mercado Pago…» → «You pay for the PDF edition with Mercado Pago: credit card, debit card or account balance. After payment we send the PDF to the email you registered with Mercado Pago, within 6 hours.»
- `en.ts:1139`, «The ebook and the paperback are bought on Amazon, under Amazon's terms. The PDF edition is paid with Mercado Pago…» → «You buy the ebook and the paperback on Amazon, under Amazon's terms. You pay for the PDF edition with Mercado Pago, under Mercado Pago's terms.»
- `en.ts:605`, «The ebook reads on Kindle, a tablet or a computer.» → «You can read the ebook on Kindle, a tablet or a computer.»

**20. «What a client leaves you», calco de «lo que te deja un cliente»**
- Rutas: `/en/book` (capítulo 13), resultado del Level check y `/en/workbook/13-1`.
- `en.ts:727` → «Calculate how much a client is worth to you over the whole relationship and how much reaches your pocket after fixed costs and tax.»
- `/home/user/future-founders/src/content/en/workbook-en.ts:828` → «You know how much a client is worth to you over the whole relationship and how much it costs to win them.»
- `/home/user/future-founders/src/content/en/ideas-en.ts`, idea 13 («A client is worth what they leave you over the whole relationship, after paying what it costs to serve them.») → «A client is worth what you keep over the whole relationship, after what it costs to serve them.»

**21. «Works on levels 0» en singular**
- Ruta: `/en/book`, etiqueta accesible del índice.
- Evidencia: salen «Works on levels 0», «Works on levels 0, 1» y «Works on levels 1, 2, 3».
- Archivo: `en.ts:583`, usado en `/home/user/future-founders/src/vistas/Libro.tsx:155`.
- Arreglo: reutilizar `levelLabel` (ya existe en `Libro.tsx:24`, da «Level 0», «Levels 0 and 1», «Levels 0 to 2») y dejar `trabaja: "Works on {niveles}"`. El español «Trabaja los niveles 0» tiene el mismo defecto (`es.ts:592`).

##### Baja

**22. Frases de plantilla demasiado literales**
- `en.ts:303` y `workbook-en.ts:78`, «Have each week decided in case you leave.» → «Decide what you'll do each week if you leave.»
- `en.ts:855`, botón «I want to see the dates» → «Send me the dates».
- `ideas-en.ts:21`, «What doesn't fit in eight hours a week is delegated or put off.» → «What doesn't fit in eight hours a week, you delegate or put off.»

**23. Slugs y anclas en español bajo `/en`**
- Evidencia: `/en/workbook/parte-01` a `parte-05`, `/en/workbook/cierre`, y las anclas `/en/programs#taller`, `#primer-mandato`, `#sesiones`, `#coconstruccion`. Están en el sitemap y en el ItemList de `/en`.
- Funcionan y los hreflang son correctos. La regla pide slugs traducidos, pero el comentario de `/home/user/future-founders/src/i18n/rutas.ts:26` fija «mismos id en los dos idiomas».
- Arreglo: solo anotarlo como decisión del dueño. Cambiarlo exige un mapa de ids en `rutas.ts` y redirecciones; no lo recomiendo ahora.

**24. `contactPoint` declara solo español**
- Ruta: todas las de `/en`.
- Evidencia: el JSON-LD de Organization trae `"availableLanguage": "es"`, mientras los botones de WhatsApp de `/en` abren con un mensaje en inglés («Hi, I'd like to book 30 minutes…»).
- Archivo: `/home/user/future-founders/src/app/raiz.tsx:92`.
- Arreglo: `availableLanguage: ["es", "en"]` si el equipo atiende en inglés. Si no, dejarlo y avisar en `/en`. Decide el dueño.

**25. «reply with the word “baja”» sin explicación**
- Ruta: los cuatro formularios de `/en` y `/en/privacy`.
- Evidencia: «To stop receiving emails, reply with the word “baja”.» El comentario de `en.ts:32` explica que el script solo entiende esa palabra.
- Archivo: `en.ts:36` y `:1090`.
- Arreglo: `despues: ". To stop receiving emails, reply with the word “baja” (Spanish for unsubscribe)."` y lo mismo en la 1090. Otra salida es que `apps-script/Code.gs` acepte también «unsubscribe».

---

#### Archivos de trabajo
- HTML y texto extraído de cada ruta: `/tmp/claude-0/s/665737144291/scratchpad/seo/` (`p_*.html`, `p_*.txt`; las 72 plantillas en `/tmp/claude-0/s/665737144291/scratchpad/seo/wb/`).
- Extractor de metadatos: `/tmp/claude-0/s/665737144291/scratchpad/seo/ex.py`.
- Lista de rutas usada con `og.mjs`: `/tmp/claude-0/s/665737144291/scratchpad/seo/rutas.txt`.

## 5. Rendimiento (auditoría general)

### Auditoría de rendimiento de futurefounders.pe (solo lectura)

No edité nada del repo ni toqué `.next`. Las fuentes de prueba y los scripts están en `/tmp/claude-0/s/665737144291/scratchpad/` (las fuentes instanciadas, en `/tmp/claude-0/s/665737144291/scratchpad/fo/`).

Aviso: otro proceso está editando el repo mientras audito (`git status` muestra cambios en `next.config.ts`, `Inicio.tsx`, `Kit.tsx`, `Programas.tsx`, `es.ts`, `en.ts` y otros). Los números de línea son los del árbol de trabajo al cierre; las mediciones son del build ya servido.

#### 1. Los KB del presupuesto son bytes sin comprimir

- **Qué cuenta el script:** sus cifras coinciden con mi columna "sin comprimir" (HTML 214, fuentes 447, JS 896), incluyendo lo que Next precarga de otras rutas.
- **Qué sirve `next start`:** solo gzip. Con `Accept-Encoding: br` devuelve el cuerpo sin comprimir, así que el brotli de abajo es una estimación con calidad máxima sobre los mismos cuerpos.
- **Polyfills:** `03~yq9q893hmn.js` (112 KB) lleva `noModule`; los navegadores modernos no lo descargan y queda fuera de los totales.

Carga en frío, Chromium a 390 px, hasta red inactiva (incluye precargas de rutas):

| Página | Total sin comprimir | Total gzip | Total brotli (est.) | HTML | JS | Fuentes | Precarga RSC |
|---|---|---|---|---|---|---|---|
| `/` | 1814 | 811 | 750 | 214 → 23 | 896 → 231 | 447 | 200 → 36 |
| `/libro` | 1710 | 800 | 741 | 177 → 19 | 896 → 231 | 447 | 126 → 24 |
| `/workbook` | 1747 | 803 | 753 | 108 → 10 | 946 → 243 | 447 | 191 → 41 |
| `/workbook/k1` | 1605 | 774 | 729 | 62 → 11 | 914 → 236 | 447 | 126 → 24 |
| `/en` | 1815 | 811 | 749 | 214 → 23 | 896 → 231 | 447 | 200 → 35 |

Cifras en KB; "a → b" es sin comprimir → brotli. El CSS pesa 49 → 9 KB en todas.

**Lectura:** en bytes reales las páginas ya pesan unos 730–750 KB, bajo el presupuesto de 1500. Las fuentes son el 60 % de eso y no se comprimen (ya son woff2). El problema real son las fuentes; después, framer-motion.

**Proyección de la home** (sin comprimir según el script / brotli real):

| Estado | Total | Fuentes |
|---|---|---|
| Hoy | 1814 / 750 | 447 |
| Tras hallazgo 1 (`preload: false`) | 1684 / 620 | 317 |
| Tras hallazgos 1 + 2 (fuentes instanciadas) | 1524 / 460 | 163 |
| Tras 1 + 2 + 3 (sin framer-motion) | 1264 / 384 | 163 |

Con solo arreglar fuentes, la home sigue sobre 1500 en la métrica del script; hace falta también quitar framer-motion.

#### 2. Hipótesis descartadas

- **Diccionarios en el cliente:** no. Los chunks de cliente no traen `es.ts` ni `en.ts`; los componentes reciben su parte por props.
- **Textos de ambos idiomas en el HTML:** no. La home en español no trae textos en inglés.
- **Datos del workbook en todas las páginas:** no. Solo van en el chunk de las plantillas (`0cxdk2xy~zskn.js`, 48 → 11 KB).
- **"use client" de más:** no encontré ninguno. Navbar, Ladder, CountUp, formularios y calculadoras son interactivos de verdad.
- **Framework:** react-dom (227 KB) más router y runtime de Next suman unos 520 KB sin comprimir, 150 KB en brotli. Es fijo.

#### 3. Hallazgos priorizados

##### ALTA

**1. Se precargan dos fuentes que casi ninguna página usa (bajo riesgo, implementar ya)**
- **Evidencia:** las 90 rutas llevan 5 `<link rel="preload" as="font">`. Recorrí las 90 rutas a 390 y 1440 px:
  - La cursiva serif (130 KB) solo pinta el `<em>one-pager</em>` de `src/content/workbook.ts:1496-1516`: 18 caracteres en todo el sitio.
  - Caveat (75 KB) solo pinta cifras dentro de dos SVG (`src/content/ilustraciones.ts`), en `/`, `/kit`, `/workbook/k1` y sus pares en inglés, nunca en la primera pantalla.
- **Cambio en `src/app/raiz.tsx:18-35`:** `preload` va por llamada a `localFont`, no por archivo, así que la cursiva necesita su propia llamada:
```ts
const serif = localFont({
  variable: "--font-source-serif",
  src: [{ path: "./fonts/source-serif-4-latin-opsz-normal.woff2", weight: "200 900", style: "normal" }],
  display: "swap",
});
const serifCursiva = localFont({
  variable: "--font-source-serif-cursiva",
  src: [{ path: "./fonts/source-serif-4-latin-opsz-italic.woff2", weight: "200 900", style: "italic" }],
  display: "swap",
  preload: false,
});
const hand = localFont({ /* igual */ preload: false });
export const FUENTES = `${archivo.variable} ${serif.variable} ${serifCursiva.variable} ${mono.variable} ${hand.variable}`;
```
- **Cambio en `src/app/globals.css`** (junto a `.wt`, línea ~260): al ser otra familia, hay que dirigir la cursiva a ella o el navegador la inclina artificialmente:
```css
.wt em, .wt i, .lead em, .lead i { font-family: var(--font-source-serif-cursiva), var(--font-serif); }
```
- **Ahorro:** 205 KB en las páginas sin ilustraciones (447 → 242); 130 KB en `/`, `/kit` y `/workbook/k1` (Caveat se sigue bajando ahí, pero tarde y sin competir con el LCP).
- **Riesgo:** bajo. Revisar la plantilla 10.2 del workbook, donde está la cursiva.

**2. Las fuentes variables cargan ejes completos que el sitio no usa (riesgo visual medio)**
- **Evidencia:** el peso está en los datos de variación (`gvar` 150–174 KB por archivo), no en los glifos. Los archivos ya son subsets latinos de unos 230 caracteres. Uso real medido:

| Fuente | Uso real | Hoy | Instanciada |
|---|---|---|---|
| Archivo | peso 400–800, ancho 70–100 % | 90,1 KB | 58,4 KB |
| Source Serif recta | peso 400 y 650, tamaño 17–22 px | 122,4 KB | 68,6 KB (400–700, opsz 16–24) |
| Source Serif cursiva | solo 400 | 130,2 KB | 40,6 KB (sin precarga) |
| JetBrains Mono | peso 400–700 | 40,4 KB | 30,5 KB |
| Caveat | 600–700, solo cifras | 74,9 KB | 5,7 KB (solo cifras y signos) |

- **Herramienta:** fonttools (`pip install fonttools brotli`):
```bash
fonttools varLib.instancer archivo-latin-wdth-normal.woff2 wght=400:800 wdth=70:100 -o archivo.woff2
fonttools varLib.instancer source-serif-4-latin-opsz-normal.woff2 wght=400:700 opsz=16:24 -o serif.woff2
fonttools varLib.instancer source-serif-4-latin-opsz-italic.woff2 wght=400 opsz=16:24 -o serif-cursiva.woff2
fonttools varLib.instancer jetbrains-mono-latin-wght-normal.woff2 wght=400:700 -o mono.woff2
# Caveat: primero subset, después instanciar
pyftsubset caveat-latin-wght-normal.woff2 --unicodes="U+0020,U+0024,U+0025,U+002B-0039,U+003D,U+00A0,U+00D7,U+00F7,U+2212,U+20AC" --layout-features=kern --flavor=woff2 --output-file=caveat-tmp.woff2
fonttools varLib.instancer caveat-tmp.woff2 wght=600:700 -o caveat-cifras.woff2
```
  Añadir `--flavor woff2` si la salida no queda en woff2.
- **Descriptores en `src/app/raiz.tsx:14-15, 21-22, 28, 33`:** Archivo `weight: "400 800"` y `font-stretch` `"70% 100%"`; serif `"400 700"`; cursiva `"400"`; mono `"400 700"`; Caveat `"600 700"`.
- **No recomiendo subsetear glifos de Archivo ni de la serif:** solo ganó 1–5 KB (58,4 → 53,5 y 66,3 → 64,9). Si se quiere igual, el rango español + inglés es `U+0020-007E,U+00A0-00FF,U+0131,U+0152-0153,U+2013-2014,U+2018-201A,U+201C-201E,U+2022,U+2026,U+2039-203A,U+20AC,U+2122,U+2191,U+2193,U+2212`.
- **Ahorro:** fuentes precargadas 447 → 157,5 KB (163 en las páginas con Caveat). Entra en el presupuesto de 200.
- **Riesgo:** medio.
  - Comparé original contra instanciada a los pesos y anchos en uso: se ven iguales, pero no son idénticas al píxel (avances 1–2 px distintos por línea). Algún titular podría cambiar de salto de línea; pasar regresión visual.
  - El Caveat de cifras solo vale mientras se use para números dentro de los SVG; una letra caería a la cursiva del sistema.
  - Los tamaños de la serif son fijos (17/19 y 19/22 px, `globals.css:74-77, 117-120`), así que opsz 16–24 los cubre.
- **Opcional:** quitar `calt` de la Mono la baja de 28,6 a 14,1 KB, pero cambia cómo se ven secuencias como `->` o `>=`. No lo haría sin revisar.

**3. framer-motion (130 KB) existe para un parallax de ±5 % en dos imágenes (riesgo visual bajo-medio)**
- **Evidencia:**
  - El único import está en `src/components/site/Parallax.tsx:5`.
  - Parallax real solo en `src/vistas/Inicio.tsx:69` y `src/vistas/Kit.tsx:113`. Los otros dos usos (`Inicio.tsx:307`, `Libro.tsx:324`) llevan `quieto`: no se mueven y aun así cargan la librería.
  - Turbopack emite el paquete duplicado por ruta: `0-wl65hypzmr_.js` y `0h_zn3qvttu9z.js`, 129.833 bytes cada uno, que solo difieren en el id de módulo. En la home se bajan los dos (el segundo por la precarga de `/libro`): 260 KB sin comprimir, 76 KB en brotli.
- **Cambio:** convertir `Parallax.tsx` en componente de servidor con animación CSS ligada al scroll y quitar `framer-motion` de `package.json`:
```tsx
// src/components/site/Parallax.tsx — sin "use client", sin hooks
import Image from "next/image";
export default function Parallax({ src, alt, sizes, preload = false, className = "", position = "center", quieto = false, children }: Props) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <div className={quieto ? "absolute inset-0" : "absolute inset-[-6%_0] plx"}>
        <Image src={src} alt={alt} fill sizes={sizes} preload={preload} className="object-cover" style={{ objectPosition: position }} />
        {children}
      </div>
    </div>
  );
}
```
```css
/* globals.css */
@supports (animation-timeline: view()) {
  @media (prefers-reduced-motion: no-preference) {
    .plx { animation: plx linear both; animation-timeline: view(); }
    @keyframes plx { from { transform: translateY(-5%); } to { transform: translateY(5%); } }
  }
}
```
- **Ahorro:** 130 KB sin comprimir (38 brotli) por página que lo usa; 260 / 76 KB en la home en frío. Además, cuatro componentes menos que hidratar.
- **Riesgo:** en navegadores sin `animation-timeline` (Firefox por defecto, Safari anterior al 26) la imagen queda quieta. No probé el CSS en el sitio; el tramo exacto del movimiento puede diferir un poco del actual.

**4. El script de presupuesto mide otra cosa que lo que viaja por la red (bajo riesgo)**
- **Evidencia:** la tabla de la sección 1. No encontré el script dentro del repo.
- **Cambio:** que sume `transferSize` (o `encodedDataLength` por CDP) contra la URL de Vercel, que sí sirve brotli, y que reporte aparte las precargas de rutas. Si se queda en bytes sin comprimir, el límite de 1500 KB no equivale a lo que descarga el usuario.

##### MEDIA

**5. La precarga de enlaces baja hasta 31 peticiones y varios chunks de otras rutas (bajo riesgo)**
- **Evidencia:**
  - Home en frío: 13 peticiones `?_rsc=` (200 KB sin comprimir, 36 brotli) más los chunks de `/libro` y `/kit`.
  - `/workbook`: 31 peticiones (191 / 41 KB).
  - Al hacer scroll por la home se precargan también `/privacidad`, `/terminos`, `/actualizaciones` y plantillas del workbook.
  - Según la doc local de `Link`, en rutas estáticas la precarga por defecto trae la ruta completa.
- **Cambio:** `prefetch={false}` en `src/vistas/WorkbookIndice.tsx:21` y `:86`, y en `src/components/site/Footer.tsx:49` y `:66`. Dejar la precarga en el menú y en los botones principales.
- **Ahorro:** unos 60–190 KB sin comprimir (15–40 brotli) según la página. No toca el LCP; cuenta sobre todo en la métrica del script y en datos móviles.

**6. Las ilustraciones SVG completas viajan en el JS de cliente, repetidas por ruta (bajo riesgo)**
- **Evidencia:**
  - `src/components/site/ui.tsx:3-4` importa `SVG`, `ICON_PATHS`, `AMAZON` y `MERCADO_PAGO`, y `ui.tsx` lo importan componentes de cliente (Ladder, RunwayCalc, Diagnostico, formularios).
  - Resultado: un módulo de 26,9 KB con las 8 ilustraciones y los logos, repetido en los chunks de home (`15akoypui1jv6.js`), `/kit` (`16f-ykp.6ert9.js`), `/libro` (`0taasw4ram-jp.js`) y las plantillas.
  - Ladder solo necesita las 4 `figure_*`; las `scene_*` (unos 19 KB) y los logos van de más.
- **Cambio:**
  - Sacar `Scene`, `Figure`, `Icon` y `MarcaLogo` (`ui.tsx:167, 223, 228, 346`) a archivos propios, para que `ui.tsx` no importe contenido pesado.
  - Partir `SVG` de `src/content/ilustraciones.ts:2` en `SCENES` y `FIGURES`.
- **Ahorro:** unos 20–25 KB sin comprimir (5–6 brotli) por chunk de página.

**7. El logo y los archivos de `public/` se sirven con `max-age=0` (bajo riesgo)**
- **Evidencia:** `/logo/logo-l4.svg` responde `Cache-Control: public, max-age=0` y se pide en todas las páginas (`src/components/site/Logo.tsx:6-7`, con `unoptimized`).
- **Cambio en `next.config.ts`,** dentro del `headers()` que ya existe en la línea 17:
```ts
{ source: "/logo/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }] },
{ source: "/icons/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }] },
```
- **Ahorro:** una revalidación por navegación (6,4 KB sin comprimir, 3 KB gzip la primera vez).

**8. Las imágenes optimizadas caducan a las 4 horas (bajo riesgo)**
- **Evidencia:** `/_next/image` responde `max-age=14400, must-revalidate`, el valor por defecto de `minimumCacheTTL`.
- **Cambio en `next.config.ts:5-7`:** `images: { formats: [...], minimumCacheTTL: 2678400 }` (31 días).
- **Contrapartida:** si se reemplaza una imagen sin cambiarle el nombre, tarda en refrescar.

##### BAJA

**9. El HTML de la home pesa 214 KB porque Next manda el árbol dos veces**
- **Evidencia:**
  - 103 KB de marcado más 115 KB de scripts `__next_f` (99 KB de payload RSC, que repite el árbol de servidor para hidratar).
  - Dentro del marcado: 23 SVG en línea (34 KB; seis ilustraciones de 3,6–6,3 KB), 22 KB de atributos `class`, 12 KB de `style`.
  - En el payload: otras 4 escenas SVG (16,8 KB) y 19 KB de `className`.
- **Recomendación:** no tocarlo. En brotli son 23,6 KB. Pasar las ilustraciones a archivos `.svg` ahorraría unos 50 KB sin comprimir (6 brotli), pero rompería el dibujo animado (`.draw`), el color por CSS y la fuente manuscrita.

**10. Dependencias y código sin uso (bajo riesgo, 0 KB para el visitante)**
- `react-hook-form` y `lucide-react` (`package.json`) no tienen ningún import en `src`.
- `src/app/(es)/toolkit/` y `src/components/toolkit/*` (unos 200 KB de fuente) se siguen compilando aunque `/toolkit` redirige a `/workbook`. Borrarlos acorta el build.

**11. La serif no trae versalitas ni cifras antiguas (nota de diseño, no de peso)**
- El subset latino no incluye `onum`, `smcp` ni `c2sc`. Por eso `oldstyle-nums` (`globals.css:264, 279`) no hace nada y `all-small-caps` (`globals.css:292`) lo sintetiza el navegador.
- Recuperarlos exige partir de la fuente completa y sube el peso.

**12. Sin hallazgos en imágenes, CSS y caché de estáticos**
- LCP de la home: 2,5 KB (`duo-ajedrez.webp`, con `preload` y `sizes` correctos). Retratos y portada: 4–10 KB ya optimizados.
- CSS: un solo archivo, 49 → 9 KB.
- `/_next/static/*` sale con `immutable`; las páginas son estáticas (`x-nextjs-prerender: 1`).

#### Orden sugerido

1. **Ya, bajo riesgo:** hallazgos 1, 4, 7, 8 y 10.
2. **Con regresión visual:** 2 (fuentes instanciadas) y 3 (quitar framer-motion). Son los que llevan la home de 1814 a 1264 KB en la métrica del script y de 750 a unos 384 KB reales.
3. **Después:** 5 y 6.
