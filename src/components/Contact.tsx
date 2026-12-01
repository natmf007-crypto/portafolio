import { useRef, type MouseEvent, type ReactNode } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { Github, Linkedin, Mail } from "lucide-react";
import { profile } from "../data";
import Reveal from "./Reveal";

/** Botón "magnético": se acerca un poco al cursor. */
function Magnetic({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useSpring(useMotionValue(0), { stiffness: 220, damping: 16 });
  const y = useSpring(useMotionValue(0), { stiffness: 220, damping: 16 });

  function move(e: MouseEvent) {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    x.set((e.clientX - (r.left + r.width / 2)) * 0.25);
    y.set((e.clientY - (r.top + r.height / 2)) * 0.25);
  }
  function leave() {
    x.set(0);
    y.set(0);
  }
  return (
    <motion.div ref={ref} onMouseMove={move} onMouseLeave={leave} style={{ x, y }}>
      {children}
    </motion.div>
  );
}

export default function Contact() {
  const items = [
    { href: profile.github, label: "GitHub", icon: <Github size={18} /> },
    profile.email && { href: `mailto:${profile.email}`, label: "Correo", icon: <Mail size={18} /> },
    profile.linkedin && { href: profile.linkedin, label: "LinkedIn", icon: <Linkedin size={18} /> },
  ].filter(Boolean) as { href: string; label: string; icon: ReactNode }[];

  return (
    <section id="contacto" className="relative overflow-hidden px-6 py-32">
      <div
        className="aurora"
        style={{
          opacity: 0.6,
          maskImage: "linear-gradient(180deg, transparent, #000 35%, #000 70%, transparent)",
          WebkitMaskImage: "linear-gradient(180deg, transparent, #000 35%, #000 70%, transparent)",
        }}
      >
        <span />
        <span />
        <span />
      </div>
      <Reveal className="relative z-10 mx-auto max-w-3xl text-center">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-accent">Contacto</p>
        <h2 className="font-display text-5xl tracking-tight sm:text-7xl">
          Trabajemos <span className="text-gradient">juntos</span>.
        </h2>
        <p className="mx-auto mt-5 max-w-lg text-white/50">
          Si quieres colaborar o tienes una pregunta sobre alguno de mis proyectos, escríbeme.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          {items.map((it) => (
            <Magnetic key={it.label}>
              <a
                href={it.href}
                target={it.href.startsWith("mailto:") ? undefined : "_blank"}
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-line bg-white/[0.05] px-6 py-3 text-sm font-semibold backdrop-blur transition-colors hover:border-accent/60 hover:bg-accent/10"
              >
                {it.icon} {it.label}
              </a>
            </Magnetic>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
