import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { profile } from "../data";
import Letters from "./Letters";
import Orbs from "./Orbs";
import VelocityMarquee from "./VelocityMarquee";

const ease = [0.22, 1, 0.36, 1] as const;

function RotatingRole() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % profile.roles.length), 2800);
    return () => clearInterval(t);
  }, []);
  return (
    <span className="relative inline-block h-[1.5em] overflow-hidden align-bottom">
      <AnimatePresence mode="wait">
        <motion.span
          key={profile.roles[i]}
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.6, ease }}
          className="inline-block text-gold-soft"
        >
          {profile.roles[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

/** Sello giratorio con texto en círculo. */
function Seal() {
  return (
    <div className="relative h-32 w-32 md:h-44 md:w-44">
      <svg viewBox="0 0 200 200" className="absolute inset-0 animate-spinslow">
        <defs>
          <path id="seal-circle" d="M100,100 m-80,0 a80,80 0 1,1 160,0 a80,80 0 1,1 -160,0" />
          <linearGradient id="seal-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#e6cd96" />
            <stop offset="50%" stopColor="#c2285a" />
            <stop offset="100%" stopColor="#4f7cff" />
          </linearGradient>
        </defs>
        <text fontFamily="Jost, sans-serif" fontSize="13.5" fontWeight="500" fill="url(#seal-grad)">
          <textPath href="#seal-circle" textLength="500" lengthAdjust="spacing">
            PORTAFOLIO ✦ INTELIGENCIA ARTIFICIAL ✦ IBERO ✦ 2026 ✦
          </textPath>
        </text>
      </svg>
      <div className="absolute inset-[22%] flex items-center justify-center rounded-full border border-gold/50">
        <span className="wordmark text-lg font-medium tracking-[0.1em] text-gold-soft md:text-2xl">NMF</span>
      </div>
    </div>
  );
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 700], [0, 120]);
  const fade = useTransform(scrollY, [0, 520], [1, 0]);
  const sealY = useTransform(scrollY, [0, 800], [0, -140]);

  const words = profile.name.split(" ");
  const last = words[words.length - 1];
  const first = words.slice(0, -1).join(" ");

  return (
    <section ref={ref} id="inicio" className="relative flex min-h-screen flex-col overflow-hidden">
      <Orbs />
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(239,234,226,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(239,234,226,0.035) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage: "radial-gradient(ellipse 70% 60% at 50% 45%, #000 20%, transparent 75%)",
          WebkitMaskImage: "radial-gradient(ellipse 70% 60% at 50% 45%, #000 20%, transparent 75%)",
        }}
      />

      <motion.div
        style={{ y, opacity: fade }}
        className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col items-center justify-center px-6 pb-24 pt-32 text-center md:px-10"
      >
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="mb-10 flex items-center gap-4"
        >
          <span className="h-px w-10 bg-gradient-to-r from-transparent to-gold" />
          <span className="label text-mute">Universidad Iberoamericana</span>
          <span className="h-px w-10 bg-gradient-to-l from-transparent to-gold" />
        </motion.div>

        <h1 className="wordmark text-[clamp(2.1rem,7.2vw,7.4rem)] font-light tracking-[0.06em]">
          <span className="block">
            <Letters text={first} delay={0.5} colors={["#efeae2", "#efeae2", "#e6cd96"]} />
          </span>
          <span className="mt-[0.12em] block font-medium">
            <Letters text={last} delay={0.95} colors={["#e6cd96", "#c2285a", "#4f7cff", "#19b38a"]} />
          </span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.7, ease }}
          className="wordmark mt-10 text-sm font-light tracking-[0.3em] text-bone/80 md:text-base"
        >
          Ingeniería en Inteligencia Artificial
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.85, ease }}
          className="mt-4 text-[15px] text-mute"
        >
          Me enfoco en <RotatingRole />
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 2.05, ease }}
          className="mt-12 flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="#proyectos"
            className="group relative inline-flex items-center gap-3 overflow-hidden bg-gold px-8 py-4 text-[11px] font-medium uppercase tracking-[0.3em] text-night transition-colors duration-500 hover:bg-gold-soft"
          >
            <span className="absolute inset-y-0 w-1/3 animate-shine bg-white/40" aria-hidden />
            <span className="relative">Ver trabajo</span>
            <ArrowUpRight size={15} className="relative transition-transform duration-500 group-hover:rotate-45" />
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 border border-hair px-8 py-4 text-[11px] font-medium uppercase tracking-[0.3em] text-bone transition-all duration-500 hover:border-ruby hover:bg-ruby/15"
          >
            GitHub
            <ArrowUpRight size={15} className="transition-transform duration-500 group-hover:rotate-45" />
          </a>
        </motion.div>
      </motion.div>

      {/* sello giratorio */}
      <motion.div
        style={{ y: sealY }}
        initial={{ opacity: 0, scale: 0.6, rotate: -30 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ duration: 1.4, delay: 2.2, ease }}
        className="absolute bottom-28 right-5 z-10 hidden sm:block md:right-12"
      >
        <Seal />
      </motion.div>

      {/* cinta de texto que reacciona al scroll */}
      <div className="relative z-10 border-y border-hair bg-night/60 py-5 backdrop-blur-sm">
        <VelocityMarquee
          text="INTELIGENCIA ARTIFICIAL ✦ REDES ✦ LÓGICA MATEMÁTICA ✦ DESARROLLO WEB ✦"
          className="wordmark text-outline-gold text-[clamp(1.8rem,4.2vw,3.6rem)] font-light tracking-[0.12em]"
        />
      </div>

      {/* indicador de scroll */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.6, duration: 1 }}
        className="absolute bottom-24 left-6 z-10 hidden items-center gap-4 md:left-10 md:flex"
        aria-hidden
      >
        <span className="relative block h-14 w-px overflow-hidden bg-hair">
          <span className="absolute inset-0 animate-scrollline bg-gold" />
        </span>
        <span className="label text-mute">Desliza</span>
      </motion.div>
    </section>
  );
}
