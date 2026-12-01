import { motion, useScroll, useSpring } from "framer-motion";

/** Línea multicolor muy fina arriba que acompaña el avance. */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });
  return (
    <motion.div
      aria-hidden
      className="bg-gradient-anim fixed left-0 right-0 top-0 z-[80] h-[2px] origin-left"
      style={{ scaleX, backgroundImage: "linear-gradient(90deg,#c9a96a,#c2285a,#4f7cff,#19b38a)" }}
    />
  );
}
