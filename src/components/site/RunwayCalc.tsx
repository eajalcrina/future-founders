"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { fmtNum, parseNum } from "@/lib/format";
import { readSaved, writeSaved } from "@/lib/saved";
import type { Dict } from "@/i18n/es";
import { f } from "@/i18n/f";
import { lh, type Locale } from "@/i18n/rutas";
import { Aviso, Icon, Jn, Lectura, LinkArrow, Mono, Nota, Sc, Scene, type Comun } from "./ui";

type Ej = { key: "carmen" | "javier"; name: string; a: string; b: string; bio: string; lectura: string };
const MIN = 6;

/** Calculadora K.1: runway = ahorro líquido ÷ costo de vida mensual, con el mínimo de 6 meses marcado. */
export default function RunwayCalc({ nivel = 3, conSiguiente = true, locale, t, c }: { nivel?: 2 | 3; conSiguiente?: boolean; locale: Locale; t: Dict["runway"]; c: Comun }) {
  // Ejemplos del libro, con las cifras en el formato del idioma (61.600 en español; 61,600 en inglés).
  const EJ: Ej[] = useMemo(
    () =>
      (["carmen", "javier"] as const).map((key) => {
        const e = t.ejemplos[key];
        return { key, name: e.name, a: fmtNum(e.a, 0, locale), b: fmtNum(e.b, 0, locale), bio: e.bio, lectura: e.lectura };
      }),
    [t, locale],
  );
  // En /kit la figura vive bajo un h2 de sección; en /workbook/k1 sigue directo al h1.
  const Titulo = nivel === 2 ? "h2" : "h3";
  const id = useId();
  const [ej, setEj] = useState<Ej>(EJ[0]);
  const [a, setA] = useState(EJ[0].a);
  const [b, setB] = useState(EJ[0].b);
  const [m, setM] = useState(["", "", "", ""]);
  const [loaded, setLoaded] = useState(false);
  const aRef = useRef<HTMLInputElement>(null);

  const A = parseNum(a, locale);
  const B = parseNum(b, locale);
  const valid = Number.isFinite(A) && Number.isFinite(B) && A >= 0 && B > 0;
  const runway = valid ? Math.round((A / B) * 10) / 10 : null;
  const isEj = a === ej.a && b === ej.b;

  // Tus números guardados en este navegador, si los hay. Se leen después de montar para no romper el HTML estático.
  useEffect(() => {
    const s = readSaved("k1", locale);
    if (s?.v.A || s?.v.B) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setA(s.v.A ?? "");
      setB(s.v.B ?? "");
    }
    setLoaded(true);
  }, [locale]);
  useEffect(() => {
    if (!loaded || EJ.some((e) => e.a === a && e.b === b)) return;
    writeSaved("k1", { v: { A: a, B: b }, out: runway !== null ? { runway } : {} }, locale);
  }, [EJ, loaded, a, b, runway, locale]);

  // Estimar B: (mes 1 + mes 2 + mes 3) ÷ 3 + gastos anuales ÷ 12, como en la K.1 del workbook.
  const mv = m.map((x) => parseNum(x, locale));
  const estB = mv.slice(0, 3).every(Number.isFinite) ? (mv[0] + mv[1] + mv[2]) / 3 + (Number.isFinite(mv[3]) ? mv[3] : 0) / 12 : null;

  const scale = Math.max(12, runway !== null ? Math.ceil(runway / 2) * 2 : 12);
  const pct = (m: number) => (Math.min(m, scale) / scale) * 100;
  const ticks = Array.from({ length: scale / 2 + 1 }, (_, i) => i * 2).filter((m, _, arr) => arr.length <= 9 || m % 4 === 0);

  const words = t.numeros;
  const amount = (d: number) => (Number.isInteger(d) && d < words.length ? words[d] : fmtNum(d, 1, locale));
  let title = t.tituloVacio;
  if (runway !== null) {
    const diff = Math.round((runway - MIN) * 10) / 10;
    const v = { quien: isEj ? f(t.cubre, { nombre: ej.name }) : t.cubres, runway: fmtNum(runway, 1, locale) };
    if (diff > 0) title = f(t.mas, { ...v, dif: amount(diff) });
    else if (diff === 0) title = f(t.justo, v);
    else title = f(t.menos, { ...v, dif: amount(-diff) });
  }

  function mine() {
    setA("");
    setB("");
    aRef.current?.focus();
  }
  function pick(e: Ej) {
    setEj(e);
    setA(e.a);
    setB(e.b);
  }

  const field = (label: string, val: string, set: (v: string) => void, key: string, ref?: React.Ref<HTMLInputElement>) => (
    <div>
      <label htmlFor={`${id}-${key}`} className="wm block text-ink2 mb-2" style={{ whiteSpace: "pre" }}>
        {label}
      </label>
      <input
        id={`${id}-${key}`}
        ref={ref}
        className="field der"
        inputMode="decimal"
        autoComplete="off"
        placeholder="0"
        value={val}
        onChange={(e) => set(e.target.value.replace(/[^\d.,\s]/g, ""))}
        onBlur={() => {
          const n = parseNum(val, locale);
          if (Number.isFinite(n)) set(fmtNum(n, n % 1 ? 2 : 0, locale));
        }}
      />
    </div>
  );

  return (
    <div className="grid gap-10 lg:gap-[72px] lg:grid-cols-[minmax(0,520px)_minmax(0,1fr)] items-start">
      <div className="crop">
        <div className="border border-ink bg-paper">
          <div className="flex justify-between items-center px-5 lg:px-6 py-4 border-b border-ink">
            <div className="flex gap-2.5 items-center">
              <Icon name="formula" size={16} />
              <span className="wm lab">{t.calculadora}</span>
            </div>
            <span className="wm text-ink2" aria-live="polite">{isEj ? f(t.ejemploCon, { nombre: ej.name }) : t.tusNumeros}</span>
          </div>
          <div className="px-5 lg:px-6 pt-[26px] pb-7 grid gap-5">
            <fieldset className="m-0 p-0 border-0">
              <legend className="wm text-ink2 mb-2">{t.ejemplo}</legend>
              <div className="grid grid-cols-2">
                {EJ.map((e, i) => (
                  <label
                    key={e.key}
                    className={`opt relative min-h-[44px] flex items-center justify-center border border-ink cursor-pointer text-recuadro font-semibold ${i ? "border-l-0" : ""}`}
                    style={ej.key === e.key && isEj ? { background: "var(--color-ink)", color: "var(--color-paper)" } : undefined}
                  >
                    <input type="radio" name={`${id}-ej`} value={e.key} checked={ej.key === e.key && isEj} onChange={() => pick(e)} className="sr-only" />
                    {e.name}
                  </label>
                ))}
              </div>
            </fieldset>
            {field(t.campoA, a, setA, "a", aRef)}
            {field(t.campoB, b, setB, "b")}
            <p className="text-recuadro text-ink2 -mt-2">{t.moneda}</p>
            <details className="border-t border-ink20 pt-3 group/est">
              <summary className="cursor-pointer text-recuadro font-semibold ul inline">{t.estimar}</summary>
              <div className="grid grid-cols-2 gap-3 mt-3">
                {t.meses.map((l, i) => (
                  <div key={l} className={i === 3 ? "col-span-2" : ""}>
                    <label htmlFor={`${id}-m${i}`} className="text-recuadro block text-ink2 mb-1.5">
                      {l}
                    </label>
                    <input
                      id={`${id}-m${i}`}
                      className="field der"
                      style={{ height: 44 }}
                      inputMode="decimal"
                      autoComplete="off"
                      value={m[i]}
                      onChange={(e) => setM((o) => o.map((x, k) => (k === i ? e.target.value.replace(/[^\d.,\s]/g, "") : x)))}
                    />
                  </div>
                ))}
              </div>
              <p className="font-mono text-rotulo text-ink3 mt-2">{t.formulaB}</p>
              <button
                type="button"
                className="btn2 w-full mt-3"
                style={{ minHeight: 44 }}
                disabled={estB === null}
                onClick={() => estB !== null && setB(fmtNum(estB, 0, locale))}
              >
                {estB === null ? t.escribeMeses : f(t.usarB, { b: fmtNum(estB, 0, locale) })}
              </button>
            </details>
            <div className="border-t border-ink pt-4 flex flex-wrap justify-between items-end gap-x-4 gap-y-2">
              <div>
                <div className="wm text-ink2">{t.formula}</div>
                <div className="text-recuadro text-ink2 mt-1.5">{t.mesesSinSueldo}</div>
              </div>
              <output htmlFor={`${id}-a ${id}-b`} aria-live="polite" className="num text-cifra whitespace-nowrap">
                {runway !== null ? fmtNum(runway, 1, locale) : <span className="text-ink3">{fmtNum(0, 1, locale)}</span>}
                <span className="wh2 text-h2 ml-2">{t.mesesUnidad}</span>
              </output>
            </div>
            {!valid && (a || b) && <Aviso>{t.costoCero}</Aviso>}
            <div className="flex flex-col gap-3">
              <button type="button" onClick={mine} className="btn2 w-full">
                {t.misNumeros}
              </button>
              {!isEj && (
                <button type="button" onClick={() => pick(ej)} className="ul self-center text-recuadro font-semibold">
                  {f(t.volver, { nombre: ej.name })}
                </button>
              )}
            </div>
          </div>
        </div>
        <span className="cm tl" aria-hidden="true" />
        <span className="cm br" aria-hidden="true" />
      </div>

      <div>
        <div className="pt-3 border-t border-ink">
          <Mono>
            <Jn parts={t.marco} />
          </Mono>
          <Titulo className="ws text-figura mt-2" aria-live="polite">
            {title}
          </Titulo>
        </div>

        <div className="relative mt-7 h-[124px] max-w-[620px]" role="img" aria-label={runway !== null ? f(t.barra, { runway: fmtNum(runway, 1, locale) }) : t.barraVacia}>
          <span className="wm absolute top-0 text-ink text-right" style={{ right: `calc(${100 - pct(MIN)}% + 8px)` }}>
            {t.minimo}
          </span>
          <div className="absolute left-0 right-0 top-[34px] h-10 border border-ink bg-paper">
            <div className="h-full bg-ink transition-[width] duration-300 ease-out" style={{ width: `${runway !== null ? pct(runway) : 0}%` }} />
          </div>
          {/* mínimo de 6 meses: línea discontinua de 1 px en tinta (en papel donde cruza la barra llena), como el «MÍNIMO 6» del marco 1.1 */}
          <span className="absolute top-[20px] h-[68px] border-l border-dashed border-ink" style={{ left: `calc(${pct(MIN)}% - 0.5px)` }} />
          {runway !== null && pct(runway) > pct(MIN) && (
            <span className="absolute top-[35px] h-[38px] border-l border-dashed border-paper" style={{ left: `calc(${pct(MIN)}% - 0.5px)` }} />
          )}
          {runway !== null && (
            <span
              className="wm absolute top-[45px] whitespace-nowrap"
              style={
                pct(runway) > 78
                  ? { right: `calc(${100 - pct(runway)}% + 10px)`, color: "var(--color-paper)" }
                  : { left: `calc(${pct(runway)}% + 10px)`, color: "var(--color-ink)" }
              }
            >
              {f(t.mesesBarra, { runway: fmtNum(runway, 1, locale) })}
            </span>
          )}
          {ticks.map((m) => (
            <span key={m}>
              <span className="absolute top-[74px] w-px h-1.5 bg-ink" style={{ left: `${pct(m)}%` }} />
              <span className="wm absolute top-[86px] w-[30px] -ml-[15px] text-center text-ink2" style={{ left: `${pct(m)}%` }}>
                {m}
              </span>
            </span>
          ))}
        </div>

        <div className="grid gap-5 lg:gap-7 xl:grid-cols-[minmax(0,1fr)_300px] mt-7">
          <Lectura label={c.lectura} text={<Sc text={ej.lectura} />} />
          <div className="bg-sage px-4 pt-4 pb-5">
            <div className="flex gap-3.5 items-start">
              <Scene who={ej.key} className="w-[96px] shrink-0" locale={locale} />
              <div>
                <div className="wm text-saged">{ej.name}</div>
                <p className="text-recuadro leading-[1.4] mt-1.5 text-ink2">
                  {ej.bio}
                </p>
              </div>
            </div>
          </div>
        </div>
        <Nota label={c.nota} className="mt-5 lg:mt-[22px]">
          {t.nota}
        </Nota>
        {/* en la plantilla K.1 la página ya trae su propio «Siguiente» (K.2): aquí sobraría */}
        {conSiguiente && (
          <LinkArrow href={lh(locale, "/workbook/1-1")} className="mt-6 text-cuerpo">
            {t.siguiente}
          </LinkArrow>
        )}
      </div>
    </div>
  );
}
