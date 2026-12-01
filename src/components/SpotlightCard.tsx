import { useRef, type MouseEvent, type ReactNode } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";

type Props = { children: ReactNode; className?: string };

/**
 * Tarjeta con luz que sigue al cursor e inclinación 3D suave.
 * Estilo inspirado en los "spotlight cards" de 21st.dev.
 */
export default function SpotlightCard({ children, className = "" }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(-300);
  const my = useMotionValue(-300);
  const rx = useSpring(0, { stiffness: 200, damping: 20 });
  const ry = useSpring(0, { stiffness: 200, damping: 20 });

  const glow = useMotionTemplate`radial-gradient(380px circle at ${mx}px ${my}px, rgba(45,212,191,0.16), transparent 70%)`;
  const border = useMotionTemplate`radial-gradient(220px circle at ${mx}px ${my}px, rgba(45,212,191,0.8), transparent 70%)`;

  function onMove(e: MouseEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    mx.set(x);
    my.set(y);
    ry.set(((x / r.width) - 0.5) * 8);
    rx.set(-((y / r.height) - 0.5) * 8);
  }

  function onLeave() {
    mx.set(-300);
    my.set(-300);
    rx.set(0);
    ry.set(0);
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      className={`group relative rounded-2xl p-px ${className}`}
    >
      {/* borde luminoso */}
      <motion.div
        aria-hidden
        className="absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: border }}
      />
      <div className="relative h-full rounded-2xl border border-line bg-panel/90 backdrop-blur">
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{ background: glow }}
        />
        <div className="relative h-full">{children}</div>
      </div>
    </motion.div>
  );
}
