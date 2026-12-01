import { useRef, type MouseEvent, type ReactNode } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { profile } from "../data";
import Letters from "./Letters";
import Orbs from "./Orbs";
import VelocityMarquee from "./VelocityMarquee";

/** Se acerca ligeramente al cursor. */
function Magnetic({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useSpring(useMotionValue(0), { stiffness: 200, damping: 16 });
  const y = useSpring(useMotionValue(0), { stiffness: 200, damping: 16 });
  function move(e: MouseEvent) {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    x.set((e.clientX - (r.left + r.width / 2)) * 0.28);
    y.set((e.clientY - (r.top + r.height / 2)) * 0.28);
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
  const social = [
    { href: profile.github, label: "GitHub" },
    profile.linkedin && { href: profile.linkedin, label: "LinkedIn" },
  ].filter(Boolean) as { href: string; label: string }[];

  return (
    <section id="contacto" className="relative overflow-hidden border-t border-hair">
      <Orbs colors={["rgba(201,169,106,0.20)", "rgba(194,40,90,0.18)", "rgba(79,124,255,0.14)"]} />
      <div className="relative mx-auto max-w-6xl px-6 pb-24 pt-32 md:px-10 md:pb-32 md:pt-44">
        <div className="mb-8 flex items-center gap-4">
          <span className="label text-gold-soft">04</span>
          <span className="h-px w-20 bg-gradient-to-r from-gold to-transparent" />
          <span className="label text-mute">Contacto</span>
        </div>

        <h2 className="wordmark text-[clamp(2.6rem,11vw,10rem)] font-light tracking-[0.05em]">
          <Letters text="Hablemos" trigger="view" colors={["#e6cd96", "#c2285a", "#4f7cff"]} stagger={0.06} />
        </h2>

        <p className="mt-8 max-w-md text-[15px] leading-relaxed text-mute">
          Si quieres colaborar o tienes una pregunta sobre alguno de mis proyectos, escríbeme.
        </p>

        {profile.email && (
          <Magnetic>
            <a
              href={`mailto:${profile.email}`}
              className="group relative mt-14 inline-flex max-w-full items-center gap-4 break-all"
            >
              <span className="wordmark text-[clamp(1.15rem,3.6vw,2.8rem)] font-light normal-case tracking-[0.04em] transition-colors duration-500 group-hover:text-gold-soft" style={{ textTransform: "none" }}>
                {profile.email}
              </span>
              <ArrowUpRight
                strokeWidth={1.25}
                className="shrink-0 text-gold transition-transform duration-500 group-hover:rotate-45"
                size={32}
              />
              <span className="absolute -bottom-3 left-0 h-px w-full bg-hair" />
              <span
                className="absolute -bottom-3 left-0 h-px w-full origin-left scale-x-0 transition-transform duration-700 group-hover:scale-x-100"
                style={{ backgroundImage: "linear-gradient(90deg,#c9a96a,#c2285a,#4f7cff)" }}
              />
            </a>
          </Magnetic>
        )}

        <div className="mt-16 flex flex-wrap gap-x-10 gap-y-4">
          {social.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative label text-mute transition-colors hover:text-bone"
            >
              {s.label}
              <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-gold transition-transform duration-500 group-hover:scale-x-100" />
            </a>
          ))}
        </div>
      </div>

      <div className="relative border-t border-hair bg-night/60 py-5 backdrop-blur-sm">
        <VelocityMarquee
          text={`${profile.name.toUpperCase()} ✦ GRACIAS POR PASAR ✦`}
          base={3}
          className="wordmark text-[clamp(1.6rem,3.6vw,3rem)] font-light tracking-[0.14em] text-bone/85"
        />
      </div>
    </section>
  );
}
