import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDown, Github } from "lucide-react";
import { profile } from "../data";

const word = {
  hidden: { opacity: 0, y: 40, filter: "blur(12px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)" },
};

function RotatingRole() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % profile.roles.length), 2400);
    return () => clearInterval(t);
  }, []);
  return (
    <span className="relative inline-block min-w-[12ch] text-left">
      <AnimatePresence mode="wait">
        <motion.span
          key={profile.roles[i]}
          initial={{ y: 18, opacity: 0, filter: "blur(6px)" }}
          animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
          exit={{ y: -18, opacity: 0, filter: "blur(6px)" }}
          transition={{ duration: 0.45 }}
          className="inline-block text-accent"
        >
          {profile.roles[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export default function Hero() {
  const title = `Hola, soy ${profile.name}.`.split(" ");

  return (
    <section id="inicio" className="relative flex min-h-screen items-center justify-center px-6">
      <div className="aurora">
        <span />
        <span />
        <span />
      </div>
      <div className="grid-bg absolute inset-0" aria-hidden />

      <div className="relative z-10 mx-auto max-w-4xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.7 }}
          className="mx-auto mb-8 inline-flex items-center gap-2 rounded-full border border-line bg-white/[0.04] px-4 py-1.5 text-xs font-medium text-white/70 backdrop-blur"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
          </span>
          Portafolio · Proyectos y certificados
        </motion.div>

        <motion.h1
          initial="hidden"
          animate="show"
          transition={{ staggerChildren: 0.09, delayChildren: 0.45 }}
          className="font-display text-5xl leading-[1.05] tracking-tight sm:text-7xl md:text-8xl"
        >
          {title.map((w, idx) => (
            <motion.span
              key={idx}
              variants={word}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="mr-[0.25em] inline-block animate-shimmer text-gradient"
            >
              {w}
            </motion.span>
          ))}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.8 }}
          className="mt-6 text-xl text-white/80 sm:text-2xl"
        >
          Me enfoco en <RotatingRole />
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3, duration: 0.8 }}
          className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-white/50"
        >
          {profile.tagline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.8 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-3"
        >
          <motion.a
            href="#proyectos"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="relative overflow-hidden rounded-full bg-white px-7 py-3 text-sm font-semibold text-ink"
          >
            <span className="relative z-10">Ver proyectos</span>
            <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-accent/50 to-transparent transition-transform duration-700 hover:translate-x-full" />
          </motion.a>
          <motion.a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2 rounded-full border border-line bg-white/[0.04] px-7 py-3 text-sm font-semibold text-white/90 backdrop-blur hover:border-white/25"
          >
            <Github size={16} /> GitHub
          </motion.a>
        </motion.div>
      </div>

      <motion.a
        href="#proyectos"
        aria-label="Bajar"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/40 hover:text-white"
      >
        <ArrowDown className="animate-float" size={22} />
      </motion.a>
    </section>
  );
}
