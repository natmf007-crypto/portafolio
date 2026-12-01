import { motion, useScroll, useSpring } from "framer-motion";

/** Barra fina arriba que muestra cuánto has bajado en la página. */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 24, mass: 0.3 });
  return (
    <motion.div
      aria-hidden
      className="fixed left-0 right-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-accent via-sky-400 to-violet-400"
      style={{ scaleX }}
    />
  );
}
