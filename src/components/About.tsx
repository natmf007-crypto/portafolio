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
import Orbs from "./Orbs";
import Reveal from "./Reveal";
import SectionTitle from "./SectionTitle";

/** Cada palabra se aclara conforme avanzas en la lectura. */
function Word({ word, i, n, progress }: { word: string; i: number; n: number; progress: MotionValue<number> }) {
  const start = i / n;
  const opacity = useTransform(progress, [start, start + 1.5 / n], [0.16, 1]);
  return (
    <motion.span style={{ opacity }} className="mr-[0.28em] inline-block">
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

const skillColors = ["#c9a96a", "#c2285a", "#4f7cff", "#19b38a"];

export default function About() {
  const textRef = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: textRef, offset: ["start 80%", "end 50%"] });
  const words = profile.about.split(" ");

  const lineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: lp } = useScroll({ target: lineRef, offset: ["start 75%", "end 55%"] });
  const lineScale = useSpring(lp, { stiffness: 100, damping: 26 });

  const stats = [
    { label: "Proyectos", value: projects.length, suffix: "", color: "#c9a96a" },
    { label: "Herramientas", value: skills.length, suffix: "", color: "#4f7cff" },
    { label: "Ganas de aprender", value: 100, suffix: "%", color: "#c2285a" },
  ];

  return (
    <section id="sobre-mi" className="relative overflow-hidden">
      <Orbs colors={["rgba(79,124,255,0.16)", "rgba(194,40,90,0.12)", "rgba(201,169,106,0.10)"]} />
      <div className="relative mx-auto max-w-6xl px-6 py-28 md:px-10 md:py-40">
        <SectionTitle index="03" eyebrow="Perfil" title="Sobre mí" colors={["#efeae2", "#9db6ff", "#4f7cff"]} />

        <p
          ref={textRef}
          className="wordmark max-w-4xl text-[clamp(1.5rem,3.2vw,2.7rem)] font-light normal-case leading-[1.3] tracking-[0.03em]"
          style={{ textTransform: "none" }}
        >
          {words.map((w, i) => (
            <Word key={i} word={w} i={i} n={words.length} progress={scrollYProgress} />
          ))}
        </p>

        <div className="mt-20 grid border-y border-hair sm:grid-cols-3">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.1}>
              <motion.div
                whileHover={{ y: -4 }}
                className={`group relative px-2 py-10 sm:px-8 ${i > 0 ? "sm:border-l sm:border-hair" : "sm:pl-0"}`}
              >
                <div
                  className="wordmark text-7xl font-light leading-none md:text-8xl"
                  style={{ color: s.color }}
                >
                  <Counter to={s.value} suffix={s.suffix} />
                </div>
                <p className="label mt-5 text-mute">{s.label}</p>
                <span
                  aria-hidden
                  className="absolute bottom-0 left-0 h-px w-0 transition-all duration-700 group-hover:w-full"
                  style={{ background: s.color }}
                />
              </motion.div>
            </Reveal>
          ))}
        </div>

        <div className="mt-24 grid gap-20 lg:grid-cols-[1.25fr_1fr]">
          <div>
            <p className="label mb-10 text-gold-soft">Trayectoria</p>
            <div ref={lineRef} className="relative pl-10">
              <div className="absolute bottom-1 left-[5px] top-2 w-px bg-hair" />
              <motion.div
                className="absolute bottom-1 left-[5px] top-2 w-px origin-top"
                style={{ scaleY: lineScale, backgroundImage: "linear-gradient(180deg,#c9a96a,#c2285a,#4f7cff)" }}
              />
              {timeline.map((t, i) => (
                <Reveal key={i} delay={i * 0.08} className="relative pb-12 last:pb-0">
                  <span
                    className="absolute -left-10 top-1.5 h-[11px] w-[11px] rounded-full border bg-night"
                    style={{ borderColor: skillColors[i % skillColors.length] }}
                  />
                  <p className="label" style={{ color: skillColors[i % skillColors.length] }}>
                    {t.year}
                  </p>
                  <h3 className="wordmark mt-3 text-xl font-light leading-tight tracking-[0.06em] md:text-2xl">{t.title}</h3>
                  <p className="mt-2 text-[13px] text-mute">{t.place}</p>
                  <p className="mt-3 max-w-md text-[15px] leading-relaxed text-bone/70">{t.text}</p>
                </Reveal>
              ))}
            </div>
          </div>

          <div>
            <p className="label mb-10 text-gold-soft">Herramientas</p>
            <ul className="border-t border-hair">
              {skills.map((s, i) => {
                const c = skillColors[i % skillColors.length];
                return (
                  <Reveal key={s} delay={i * 0.04}>
                    <li className="group relative flex items-center justify-between overflow-hidden border-b border-hair py-4">
                      <span
                        aria-hidden
                        className="absolute inset-y-0 left-0 w-0 transition-all duration-700 group-hover:w-full"
                        style={{ background: `linear-gradient(90deg, ${c}26, transparent)` }}
                      />
                      <span className="wordmark relative text-lg font-light tracking-[0.1em] transition-transform duration-500 group-hover:translate-x-2">
                        {s}
                      </span>
                      <span className="label relative" style={{ color: c }}>
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </li>
                  </Reveal>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
