import { useEffect } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

/** Resplandor de colores que sigue al cursor (solo con ratón). */
export default function CursorGlow() {
  const x = useMotionValue(-600);
  const y = useMotionValue(-600);
  const sx = useSpring(x, { stiffness: 70, damping: 22 });
  const sy = useSpring(y, { stiffness: 70, damping: 22 });

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const move = (e: PointerEvent) => {
      x.set(e.clientX - 280);
      y.set(e.clientY - 280);
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, [x, y]);

  return (
    <motion.div
      aria-hidden
      style={{
        x: sx,
        y: sy,
        background: "radial-gradient(circle, rgba(201,169,106,0.10), rgba(201,169,106,0.03) 45%, transparent 70%)",
      }}
      className="pointer-events-none fixed left-0 top-0 z-[1] hidden h-[560px] w-[560px] rounded-full md:block"
    />
  );
}
