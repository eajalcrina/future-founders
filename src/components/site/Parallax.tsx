import Image from "next/image";

/**
 * Imagen en duotono con parallax mínimo (±5 %) dentro de su marco, hecho con CSS ligado al desplazamiento
 * (`.plx` en globals.css, animation-timeline: view()). Sin JavaScript: antes usaba framer-motion, 130 KB por página.
 * Donde el navegador no soporta animation-timeline, o con prefers-reduced-motion, la imagen queda quieta.
 * `quieto`: sin parallax y sin el margen extra (retratos, para que el pelo no toque el filete del marco).
 */
export default function Parallax({
  src,
  alt,
  sizes,
  preload = false,
  className = "",
  position = "center",
  quieto = false,
  children,
}: {
  src: string;
  alt: string;
  sizes: string;
  preload?: boolean;
  className?: string;
  position?: string;
  quieto?: boolean;
  children?: React.ReactNode;
}) {
  return (
    <div className={`relative overflow-hidden ${quieto ? "" : "plx-marco"} ${className}`}>
      <div className={quieto ? "absolute inset-0" : "absolute inset-[-6%_0] plx"}>
        <Image src={src} alt={alt} fill sizes={sizes} preload={preload} className="object-cover" style={{ objectPosition: position }} />
        {children}
      </div>
    </div>
  );
}
