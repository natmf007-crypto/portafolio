import { useEffect, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { profile } from "../data";

const ease = [0.22, 1, 0.36, 1] as const;

/** Línea de texto que sube desde una máscara. */
function MaskLine({ children, delay, className = "" }: { children: ReactNode; delay: number; className?: string }) {
  return (
    <span className="block overflow-hidden pb-[0.12em]">
      <motion.span
        initial={{ y: "115%" }}
        animate={{ y: 0 }}
        transition={{ duration: 1.3, delay, ease }}
        className={`block ${className}`}
      >
        {children}
      </motion.span>
    </span>
  );
}

function RotatingRole() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % profile.roles.length), 3200);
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
          transition={{ duration: 0.7, ease }}
          className="inline-block italic text-gold-soft"
        >
          {profile.roles[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export default function Hero() {
  const words = profile.name.split(" ");
  const last = words[words.length - 1];
  const first = words.slice(0, -1).join(" ");

  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 700], [0, 140]);
  const fade = useTransform(scrollY, [0, 500], [1, 0]);
  const monoY = useTransform(scrollY, [0, 900], [0, -160]);

  return (
    <section id="inicio" className="relative flex min-h-screen items-center overflow-hidden">
      {/* viñeta cálida muy suave */}
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 55% at 78% 30%, rgba(200,169,106,0.10), transparent 70%), radial-gradient(ellipse 50% 50% at 10% 100%, rgba(200,169,106,0.05), transparent 70%)",
        }}
      />

      {/* monograma gigante de fondo, en contorno */}
      <motion.div
        aria-hidden
        style={{ y: monoY }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2, delay: 0.6 }}
        className="pointer-events-none absolute -right-[4vw] top-[14vh] select-none font-display text-[44vw] font-light italic leading-none text-outline-gold md:text-[30vw]"
      >
        N
      </motion.div>

      <motion.div
        style={{ y, opacity: fade }}
        className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-24 pt-32 md:px-10"
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.3 }}
          className="mb-10 flex items-center gap-4"
        >
          <span className="h-px w-12 bg-gold/70" />
          <span className="label text-mute">Ingeniería en Inteligencia Artificial</span>
        </motion.div>

        <h1 className="font-display text-[clamp(3.4rem,11.5vw,10.5rem)] font-light leading-[0.92] tracking-tight">
          <MaskLine delay={0.5}>{first}</MaskLine>
          <MaskLine delay={0.68} className="italic text-gold-soft">
            {last}
          </MaskLine>
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 1.3, ease }}
          className="mt-12 grid gap-10 md:grid-cols-[1.1fr_1fr] md:items-end"
        >
          <div>
            <p className="font-display text-2xl font-light leading-snug text-bone/90 md:text-3xl">
              Me enfoco en <RotatingRole />
            </p>
            <p className="mt-5 max-w-md text-[15px] leading-relaxed text-mute">{profile.tagline}</p>
          </div>

          <div className="flex flex-wrap items-center gap-x-10 gap-y-5 md:justify-end">
            <a
              href="#proyectos"
              className="group relative inline-flex items-center gap-3 border border-gold/50 px-7 py-3.5 text-[12px] font-medium uppercase tracking-[0.22em] text-gold-soft transition-colors duration-500 hover:bg-gold hover:text-night"
            >
              Ver trabajo
              <ArrowUpRight size={15} className="transition-transform duration-500 group-hover:rotate-45" />
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative text-[12px] font-medium uppercase tracking-[0.22em] text-mute transition-colors hover:text-bone"
            >
              GitHub
              <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-gold transition-transform duration-500 group-hover:scale-x-100" />
            </a>
          </div>
        </motion.div>
      </motion.div>

      {/* indicador de scroll */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2, duration: 1 }}
        className="absolute bottom-8 left-6 hidden items-center gap-4 md:left-10 md:flex"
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
