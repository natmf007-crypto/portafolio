import { motion, useScroll, useSpring } from "framer-motion";

/** Barra finísima azul que acompaña el avance. */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 32, mass: 0.4 });
  return <motion.div aria-hidden className="fixed left-0 right-0 top-0 z-[80] h-[2px] origin-left bg-gold" style={{ scaleX }} />;
}
