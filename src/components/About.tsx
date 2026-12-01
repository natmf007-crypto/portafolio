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
import { asset } from "../lib";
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

/** Retrato con marco desfasado, revelado desde abajo y un parallax muy suave. */
function Portrait() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [18, -18]);

  return (
    <motion.figure
      ref={ref}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
      variants={{ hidden: { opacity: 0, y: 40 }, show: { opacity: 1, y: 0 } }}
      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto w-full max-w-[340px] md:mx-0"
    >
      <div className="relative">
        {/* marco dorado desfasado, solo alrededor de la foto */}
        <motion.span
          aria-hidden
          variants={{ hidden: { opacity: 0, x: 0, y: 0 }, show: { opacity: 1, x: 14, y: 14 } }}
          transition={{ duration: 1.2, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 rounded-[28px] bg-white/[0.06]"
        />
        <motion.div
          variants={{ hidden: { clipPath: "inset(100% 0 0 0)" }, show: { clipPath: "inset(0% 0 0 0)" } }}
          transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-[28px] bg-white"
        >
          <motion.img
            src={asset("foto.jpg")}
            alt={`Retrato de ${profile.name}`}
            width={825}
            height={1100}
            loading="lazy"
            style={{ y }}
            className="block w-full scale-110"
          />
        </motion.div>
      </div>
      <figcaption className="mt-9 text-[15px] text-mute">{profile.name}</figcaption>
    </motion.figure>
  );
}

const skillColors = ["#2997ff"];

export default function About() {
  const textRef = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: textRef, offset: ["start 80%", "end 50%"] });
  const words = profile.about.split(" ");

  const lineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: lp } = useScroll({ target: lineRef, offset: ["start 75%", "end 55%"] });
  const lineScale = useSpring(lp, { stiffness: 100, damping: 26 });

  const stats = [
    { label: "Proyectos", value: projects.length, suffix: "", color: "#2997ff" },
    { label: "Herramientas", value: skills.length, suffix: "", color: "#f5f5f7" },
    { label: "Ganas de aprender", value: 100, suffix: "%", color: "#6cb4ff" },
  ];

  return (
    <section id="sobre-mi" className="relative overflow-hidden">
      <div className="relative mx-auto max-w-[1100px] px-6 py-24 md:py-36">
        <SectionTitle index="03" eyebrow="Perfil" title="Sobre mí" />

        <div className="grid items-start gap-14 md:grid-cols-[minmax(0,340px)_1fr] md:gap-16">
          <Portrait />
          <p
            ref={textRef}
            className="wordmark max-w-3xl text-[clamp(1.5rem,3.2vw,2.5rem)] leading-[1.25] md:pt-4"
            style={{ textTransform: "none" }}
          >
            {words.map((w, i) => (
              <Word key={i} word={w} i={i} n={words.length} progress={scrollYProgress} />
            ))}
          </p>
        </div>

        <div className="mt-20 grid gap-4 sm:grid-cols-3">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.1}>
              <motion.div
                whileHover={{ y: -4 }}
                className={`group relative overflow-hidden rounded-[28px] bg-panel px-8 py-10`}
              >
                <div
                  className="wordmark text-6xl leading-none md:text-8xl"
                  style={{ color: s.color }}
                >
                  <Counter to={s.value} suffix={s.suffix} />
                </div>
                <p className="mt-4 text-[17px] text-mute">{s.label}</p>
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
            <p className="mb-8 text-[24px] font-semibold text-bone">Trayectoria</p>
            <div ref={lineRef} className="relative pl-10">
              <div className="absolute bottom-1 left-[5px] top-2 w-px bg-hair" />
              <motion.div
                className="absolute bottom-1 left-[5px] top-2 w-px origin-top"
                style={{ scaleY: lineScale, backgroundImage: "linear-gradient(180deg,#6cb4ff,#2997ff)" }}
              />
              {timeline.map((t, i) => (
                <Reveal key={i} delay={i * 0.08} className="relative pb-12 last:pb-0">
                  <span
                    className="absolute -left-10 top-1.5 h-[11px] w-[11px] rounded-full border bg-night"
                    style={{ borderColor: skillColors[i % skillColors.length] }}
                  />
                  <p className="text-[14px] font-semibold" style={{ color: skillColors[i % skillColors.length] }}>
                    {t.year}
                  </p>
                  <h3 className="wordmark mt-2 text-xl leading-tight md:text-2xl">{t.title}</h3>
                  <p className="mt-1 text-[15px] text-mute">{t.place}</p>
                  <p className="mt-3 max-w-md text-[17px] leading-relaxed text-mute">{t.text}</p>
                </Reveal>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-8 text-[24px] font-semibold text-bone">Herramientas</p>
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
                      <span className="relative text-[19px] transition-transform duration-500 group-hover:translate-x-2">
                        {s}
                      </span>
                      <span className="relative text-[14px]" style={{ color: c }}>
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
