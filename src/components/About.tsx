import { useEffect, useRef } from "react";
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { profile, projects, skills, timeline } from "../data";
import Reveal from "./Reveal";
import SectionTitle from "./SectionTitle";

/** Cada palabra se aclara conforme avanzas en la lectura. */
function Word({ word, i, n, progress }: { word: string; i: number; n: number; progress: MotionValue<number> }) {
  const start = i / n;
  const opacity = useTransform(progress, [start, start + 1.5 / n], [0.18, 1]);
  return (
    <motion.span style={{ opacity }} className="mr-[0.26em] inline-block">
      {word}
    </motion.span>
  );
}

function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const v = useMotionValue(0);
  const text = useTransform(v, (n) => `${Math.round(n)}${suffix}`);
  useEffect(() => {
    if (inView) animate(v, to, { duration: 2, ease: [0.22, 1, 0.36, 1] });
  }, [inView, to, v]);
  return <motion.span ref={ref}>{text}</motion.span>;
}

export default function About() {
  const textRef = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: textRef, offset: ["start 80%", "end 50%"] });
  const words = profile.about.split(" ");

  const lineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: lp } = useScroll({ target: lineRef, offset: ["start 75%", "end 55%"] });
  const lineScale = useSpring(lp, { stiffness: 100, damping: 26 });

  const stats = [
    { label: "Proyectos", value: projects.length, suffix: "" },
    { label: "Herramientas", value: skills.length, suffix: "" },
    { label: "Ganas de aprender", value: 100, suffix: "%" },
  ];

  return (
    <section id="sobre-mi" className="mx-auto max-w-6xl px-6 py-28 md:px-10 md:py-40">
      <SectionTitle index="03" eyebrow="Perfil" title="Sobre" italic="mí" />

      <p
        ref={textRef}
        className="max-w-4xl font-display text-[clamp(1.8rem,3.8vw,3.2rem)] font-light leading-[1.2] tracking-tight"
      >
        {words.map((w, i) => (
          <Word key={i} word={w} i={i} n={words.length} progress={scrollYProgress} />
        ))}
      </p>

      {/* cifras */}
      <div className="mt-20 grid border-y border-hair sm:grid-cols-3">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.1}>
            <div className={`px-2 py-10 sm:px-8 ${i > 0 ? "sm:border-l sm:border-hair" : "sm:pl-0"}`}>
              <div className="font-display text-7xl font-light leading-none text-bone md:text-8xl">
                <Counter to={s.value} suffix={s.suffix} />
              </div>
              <p className="label mt-4 text-mute">{s.label}</p>
            </div>
          </Reveal>
        ))}
      </div>

      <div className="mt-24 grid gap-20 lg:grid-cols-[1.25fr_1fr]">
        {/* trayectoria con línea que se dibuja */}
        <div>
          <p className="label mb-10 text-gold">Trayectoria</p>
          <div ref={lineRef} className="relative pl-10">
            <div className="absolute bottom-1 left-[5px] top-2 w-px bg-hair" />
            <motion.div
              className="absolute bottom-1 left-[5px] top-2 w-px origin-top bg-gold"
              style={{ scaleY: lineScale }}
            />
            {timeline.map((t, i) => (
              <Reveal key={i} delay={i * 0.08} className="relative pb-12 last:pb-0">
                <span className="absolute -left-10 top-2 h-[11px] w-[11px] rounded-full border border-gold bg-night" />
                <p className="label text-gold">{t.year}</p>
                <h3 className="mt-2 font-display text-3xl font-light leading-tight">{t.title}</h3>
                <p className="mt-1 text-[13px] text-mute">{t.place}</p>
                <p className="mt-3 max-w-md text-[15px] leading-relaxed text-bone/70">{t.text}</p>
              </Reveal>
            ))}
          </div>
        </div>

        {/* herramientas */}
        <div>
          <p className="label mb-10 text-gold">Herramientas</p>
          <ul className="border-t border-hair">
            {skills.map((s, i) => (
              <Reveal key={s} delay={i * 0.04}>
                <li className="group flex items-center justify-between border-b border-hair py-4 transition-colors duration-500 hover:text-gold-soft">
                  <span className="font-display text-2xl font-light transition-transform duration-500 group-hover:translate-x-2">
                    {s}
                  </span>
                  <span className="label text-mute/60">{String(i + 1).padStart(2, "0")}</span>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
