import { useRef } from "react";
import { motion, useAnimationFrame, useMotionValue, useScroll, useSpring, useTransform, useVelocity } from "framer-motion";

function wrap(min: number, max: number, v: number) {
  const range = max - min;
  return ((((v - min) % range) + range) % range) + min;
}

type Props = {
  text: string;
  /** Velocidad base; negativo = hacia la izquierda. */
  base?: number;
  className?: string;
};

/** Cinta de texto que se acelera (e invierte) según la velocidad del scroll. */
export default function VelocityMarquee({ text, base = -3, className = "" }: Props) {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  const smooth = useSpring(velocity, { damping: 50, stiffness: 400 });
  const factor = useTransform(smooth, [0, 1000], [0, 5], { clamp: false });
  const x = useTransform(baseX, (v) => `${wrap(-25, -50, v)}%`);
  const dir = useRef(1);
  const reduce = useRef(typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  useAnimationFrame((_, delta) => {
    if (reduce.current) return;
    let move = dir.current * base * (delta / 1000);
    if (factor.get() < 0) dir.current = -1;
    else if (factor.get() > 0) dir.current = 1;
    move += dir.current * move * factor.get();
    baseX.set(baseX.get() + move);
  });

  return (
    <div className="overflow-hidden whitespace-nowrap" aria-hidden>
      <motion.div className={`flex w-max ${className}`} style={{ x }}>
        {[0, 1, 2, 3].map((k) => (
          <span key={k} className="shrink-0 pr-[0.6em]">
            {text}
          </span>
        ))}
      </motion.div>
    </div>
  );
}
