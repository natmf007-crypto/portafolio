import { useEffect, useRef } from "react";
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { profile, projects, skills, timeline } from "../data";
import Reveal from "./Reveal";
import SectionTitle from "./SectionTitle";

function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const v = useMotionValue(0);
  const text = useTransform(v, (n) => `${Math.round(n)}${suffix}`);

  useEffect(() => {
    if (inView) animate(v, to, { duration: 1.6, ease: "easeOut" });
  }, [inView, to, v]);

  return <motion.span ref={ref}>{text}</motion.span>;
}

export default function About() {
  const lineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: lineRef,
    offset: ["start 80%", "end 60%"],
  });
  const lineScale = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  const stats = [
    { label: "Proyectos", value: projects.length, suffix: "" },
    { label: "Herramientas", value: skills.length, suffix: "" },
    { label: "Ganas de aprender", value: 100, suffix: "%" },
  ];

  return (
    <section id="sobre-mi" className="relative mx-auto max-w-6xl px-6 py-28">
      <SectionTitle eyebrow="Quién soy" title="Sobre mí" text={profile.about} />

      <div className="grid gap-4 sm:grid-cols-3">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.1}>
            <div className="rounded-2xl border border-line bg-panel p-6">
              <div className="font-display text-5xl text-gradient">
                <Counter to={s.value} suffix={s.suffix} />
              </div>
              <div className="mt-1 text-sm text-white/50">{s.label}</div>
            </div>
          </Reveal>
        ))}
      </div>

      <div className="mt-20 grid gap-14 lg:grid-cols-2">
        {/* Línea de tiempo que se dibuja al hacer scroll */}
        <div ref={lineRef} className="relative pl-8">
          <div className="absolute bottom-0 left-[7px] top-1 w-px bg-line" />
          <motion.div
            className="absolute bottom-0 left-[7px] top-1 w-px origin-top bg-gradient-to-b from-accent to-violet-400"
            style={{ scaleY: lineScale }}
          />
          {timeline.map((t, i) => (
            <Reveal key={i} delay={i * 0.1} className="relative pb-10 last:pb-0">
              <span className="absolute -left-8 top-1.5 h-[15px] w-[15px] rounded-full border-2 border-accent bg-ink" />
              <p className="text-xs font-semibold uppercase tracking-widest text-accent">{t.year}</p>
              <h3 className="mt-1 text-lg font-semibold">{t.title}</h3>
              <p className="text-sm text-white/40">{t.place}</p>
              <p className="mt-2 text-sm leading-relaxed text-white/55">{t.text}</p>
            </Reveal>
          ))}
        </div>

        {/* Habilidades */}
        <Reveal>
          <h3 className="mb-5 text-sm font-semibold uppercase tracking-[0.2em] text-white/40">
            Herramientas
          </h3>
          <div className="flex flex-wrap gap-2.5">
            {skills.map((s, i) => (
              <motion.span
                key={s}
                whileHover={{ y: -4, scale: 1.05 }}
                animate={{ y: [0, -4, 0] }}
                transition={{
                  y: { duration: 3 + (i % 4) * 0.6, repeat: Infinity, ease: "easeInOut", delay: i * 0.2 },
                }}
                className="cursor-default rounded-full border border-line bg-panel px-4 py-2 text-sm text-white/75 hover:border-accent/60 hover:text-white"
              >
                {s}
              </motion.span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
