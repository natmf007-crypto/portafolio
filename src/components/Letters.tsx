import { motion } from "framer-motion";

const ease = [0.22, 1, 0.36, 1] as const;

function hex(c: string) {
  const n = parseInt(c.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

/** Color a lo largo de una lista de paradas, t entre 0 y 1. */
function colorAt(stops: string[], t: number) {
  if (stops.length === 1) return stops[0];
  const pos = t * (stops.length - 1);
  const i = Math.min(Math.floor(pos), stops.length - 2);
  const f = pos - i;
  const a = hex(stops[i]);
  const b = hex(stops[i + 1]);
  const m = a.map((v, k) => Math.round(v + (b[k] - v) * f));
  return `rgb(${m[0]},${m[1]},${m[2]})`;
}

type Props = {
  text: string;
  className?: string;
  delay?: number;
  /** "mount": al cargar. "view": al entrar en pantalla. */
  trigger?: "mount" | "view";
  /** Degradado repartido letra por letra (hex). */
  colors?: string[];
  stagger?: number;
};

/**
 * Cada letra sube desde una máscara, una tras otra.
 * El contenedor visible dispara la animación (si lo hiciera la letra recortada, nunca se activaría).
 */
export default function Letters({
  text,
  className = "",
  delay = 0,
  trigger = "mount",
  colors,
  stagger = 0.035,
}: Props) {
  const total = text.replace(/\s/g, "").length;
  let count = 0;
  const words = text.split(" ");

  const parent = {
    hidden: {},
    show: { transition: { staggerChildren: stagger, delayChildren: delay } },
  };
  const child = {
    hidden: { y: "118%", rotate: 8, opacity: 0 },
    show: { y: 0, rotate: 0, opacity: 1, transition: { duration: 1, ease } },
  };

  const motionProps =
    trigger === "mount"
      ? { initial: "hidden", animate: "show" }
      : { initial: "hidden", whileInView: "show", viewport: { once: true, margin: "-80px" } };

  return (
    <motion.span variants={parent} {...motionProps} className={`inline ${className}`} aria-label={text}>
      {words.map((w, wi) => (
        <span key={wi} aria-hidden className="inline-block whitespace-nowrap">
          {w.split("").map((ch, ci) => {
            const idx = count++;
            return (
              <span key={ci} className="inline-block overflow-hidden pb-[0.14em] align-bottom">
                <motion.span
                  variants={child}
                  className="inline-block"
                  style={colors ? { color: colorAt(colors, total > 1 ? idx / (total - 1) : 0) } : undefined}
                >
                  {ch}
                </motion.span>
              </span>
            );
          })}
          {wi < words.length - 1 && <span className="inline-block w-[0.3em]" />}
        </span>
      ))}
    </motion.span>
  );
}
