import { motion, useScroll, useSpring } from "framer-motion";

/** Línea dorada finísima arriba que acompaña el avance. */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });
  return (
    <motion.div
      aria-hidden
      className="fixed left-0 right-0 top-0 z-[80] h-px origin-left bg-gold"
      style={{ scaleX }}
    />
  );
}
