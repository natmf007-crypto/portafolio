import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { profile } from "../data";
import Letters from "./Letters";

const ease = [0.16, 1, 0.3, 1] as const;

function RotatingRole() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % profile.roles.length), 2800);
    return () => clearInterval(t);
  }, []);
  return (
    <span className="relative inline-block h-[1.4em] overflow-hidden align-bottom">
      <AnimatePresence mode="wait">
        <motion.span
          key={profile.roles[i]}
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.6, ease }}
          className="inline-block text-bone"
        >
          {profile.roles[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

/** Portada: titular enorme que se encoge y se desvanece al hacer scroll. */
export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.86]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const y = useTransform(scrollYProgress, [0, 1], [0, 90]);

  const words = profile.name.split(" ");
  const last = words[words.length - 1];
  const first = words.slice(0, -1).join(" ");

  return (
    <section ref={ref} id="inicio" className="relative flex min-h-[100svh] items-center justify-center overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-[38%] h-[60vw] w-[60vw] max-w-[820px] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{ background: "radial-gradient(circle, rgba(41,151,255,0.16), transparent 65%)", filter: "blur(40px)" }}
      />
      <motion.div style={{ scale, opacity, y }} className="relative z-10 mx-auto w-full max-w-[1100px] px-6 pb-20 pt-28 text-center">
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease }}
          className="text-[17px] font-semibold text-white/80 md:text-[21px]"
        >
          Ingeniería en Inteligencia Artificial · Universidad Iberoamericana
        </motion.p>

        <h1 className="wordmark mt-5 text-[clamp(2.8rem,9.4vw,8rem)] leading-[1.02]">
          <span className="block">
            <Letters text={first} delay={0.35} colors={["#f5f5f7", "#f5f5f7", "#a1a1a6"]} />
          </span>
          <span className="block">
            <Letters text={last} delay={0.75} colors={["#6cb4ff", "#2997ff", "#5e5ce6"]} />
          </span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.3, ease }}
          className="mt-8 text-[19px] text-mute md:text-[24px]"
        >
          Me enfoco en <RotatingRole />
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.5, ease }}
          className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-4"
        >
          <a
            href="#proyectos"
            className="rounded-full bg-gold px-7 py-3 text-[17px] text-white transition-colors duration-300 hover:bg-[#0077ed]"
          >
            Ver trabajo
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1 text-[17px] text-gold transition-colors hover:text-gold-soft"
          >
            GitHub
            <ChevronRight size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
