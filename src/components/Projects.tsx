import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { projects, type Project } from "../data";
import Collage from "./Collage";
import DocViewer from "./DocViewer";
import FullCode from "./FullCode";
import Letters from "./Letters";
import Orbs from "./Orbs";
import Problems from "./Problems";
import Reveal from "./Reveal";
import SectionTitle from "./SectionTitle";

const accents = ["#c9a96a"];

function LinkBtn({ href, children, primary = false }: { href: string; children: string; primary?: boolean }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`group inline-flex items-center gap-2 px-6 py-3.5 text-[11px] font-medium uppercase tracking-[0.28em] transition-all duration-500 ${
        primary
          ? "bg-gold text-night hover:bg-gold-soft"
          : "border border-hair text-bone hover:border-gold hover:text-gold-soft"
      }`}
    >
      {children}
      <ArrowUpRight size={14} className="transition-transform duration-500 group-hover:rotate-45" />
    </a>
  );
}

/** Proyecto destacado: título, descripción, collage de capturas y documento. */
function Featured({ p }: { p: Project }) {
  return (
    <div className="relative mb-24 md:mb-32">
      <Orbs className="!-inset-x-[6vw] !-inset-y-48" colors={["rgba(201,169,106,0.12)", "rgba(239,234,226,0.05)", "rgba(143,116,64,0.12)"]} />
      <div className="relative">
        <div className="grid gap-10 md:grid-cols-[1.15fr_1fr] md:items-end">
          <div>
            <p className="label mb-5 text-gold">Proyecto destacado</p>
            <h3 className="wordmark text-[clamp(2.6rem,9vw,7.4rem)] font-light tracking-[0.06em]">
              <Letters text={p.title} trigger="view" colors={["#efeae2", "#e6cd96", "#c9a96a"]} stagger={0.05} />
            </h3>
          </div>
          <Reveal delay={0.2}>
            <p className="text-[15px] leading-relaxed text-bone/75">{p.description}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {p.tags.map((t, i) => (
                <span
                  key={t}
                  className="label border px-3 py-1.5 !text-[0.62rem]"
                  style={{ borderColor: `${accents[i % accents.length]}88`, color: accents[i % accents.length] }}
                >
                  {t}
                </span>
              ))}
            </div>
            <div className="mt-7 flex flex-wrap gap-3">
              {p.link && <LinkBtn href={p.link} primary>Ver sitio</LinkBtn>}
              {p.code && <LinkBtn href={p.code}>Código</LinkBtn>}
            </div>
          </Reveal>
        </div>

        {p.images && (
          <div className="mt-16 md:mt-24">
            <Collage
              images={p.images}
              labels={[
                "Portada de Aromatica",
                "Búsqueda por recuerdos",
                "Perfume recomendado",
                "El embudo de descarte",
                "Por qué encaja con lo que pediste",
              ]}
            />
          </div>
        )}

        {p.doc && (
          <Reveal className="mt-10 md:mt-16">
            <DocViewer doc={p.doc} />
          </Reveal>
        )}
      </div>
    </div>
  );
}

/** Fila desplegable: al pulsar el título o la flecha se muestra todo el contenido del proyecto. */
function Row({ p, i, accent }: { p: Project; i: number; accent: string }) {
  const [open, setOpen] = useState(false);
  const panelId = `proyecto-${i}`;
  return (
    <Reveal delay={i * 0.08}>
      <article className="group relative border-b border-hair">
        <motion.span
          aria-hidden
          initial={false}
          animate={{ opacity: open ? 1 : 0, scaleX: open ? 1 : 0.3 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute inset-y-0 -inset-x-6 origin-left md:-inset-x-10"
          style={{ background: `linear-gradient(90deg, ${accent}22, transparent 70%)` }}
        />

        <button
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls={panelId}
          className="relative grid w-full grid-cols-[2.2rem_1fr_auto] items-center gap-x-4 py-9 text-left md:grid-cols-[5rem_1fr_auto] md:gap-x-8 md:py-12"
        >
          <span className="label" style={{ color: accent }}>
            {String(i + 2).padStart(2, "0")}
          </span>
          <span className="block">
            <span className="wordmark block text-[clamp(1.8rem,5.2vw,4.2rem)] font-light tracking-[0.07em] transition-all duration-700 group-hover:translate-x-3">
              {p.title}
            </span>
            <span className="mt-4 flex flex-wrap gap-x-4 gap-y-1">
              {p.tags.map((t) => (
                <span key={t} className="label !text-[0.62rem] text-mute">
                  {t}
                </span>
              ))}
            </span>
          </span>
          <motion.span
            aria-hidden
            animate={{ rotate: open ? 90 : 0, borderColor: open ? accent : "rgba(239,234,226,0.18)" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="flex h-11 w-11 items-center justify-center rounded-full border transition-colors group-hover:border-gold md:h-14 md:w-14"
            style={{ color: accent }}
          >
            <ArrowRight size={22} strokeWidth={1.25} />
          </motion.span>
        </button>

        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              id={panelId}
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="relative overflow-hidden"
            >
              <div className="pb-12 md:pb-16 md:pl-[5rem]">
                <p className="max-w-xl text-[15px] leading-relaxed text-bone/75">{p.description}</p>
                <div className="mt-6 flex flex-wrap gap-x-8 gap-y-3">
                  {p.link && (
                    <a href={p.link} target="_blank" rel="noopener noreferrer" className="label inline-flex items-center gap-1.5" style={{ color: accent }}>
                      Ver sitio <ArrowUpRight size={13} />
                    </a>
                  )}
                  {p.code && (
                    <a href={p.code} target="_blank" rel="noopener noreferrer" className="label inline-flex items-center gap-1.5 text-mute transition-colors hover:text-bone">
                      Código <ArrowUpRight size={13} />
                    </a>
                  )}
                </div>
                {p.features && (
                  <ul className="mt-10 grid gap-x-10 gap-y-3 md:grid-cols-2">
                    {p.features.map((f) => (
                      <li key={f} className="flex gap-3 text-[14.5px] leading-relaxed text-bone/75">
                        <span className="mt-[9px] h-px w-4 shrink-0 bg-gold" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {p.problems && (
                  <div className="mt-12">
                    <Problems problems={p.problems} label={p.problemsLabel} />
                  </div>
                )}
                {p.source && (
                  <div className="mt-10">
                    <FullCode source={p.source} />
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </article>
    </Reveal>
  );
}

export default function Projects() {
  const featured = projects.find((p) => p.images);
  const rest = projects.filter((p) => p !== featured);

  return (
    <section id="proyectos" className="mx-auto max-w-6xl px-6 py-28 md:px-10 md:py-40">
      <SectionTitle index="01" eyebrow="Trabajo seleccionado" title="Proyectos" colors={["#efeae2", "#e6cd96"]} />
      {featured && <Featured p={featured} />}
      <div className="border-t border-hair">
        {rest.map((p, i) => (
          <Row key={p.title} p={p} i={i} accent={accents[(i + 1) % accents.length]} />
        ))}
      </div>
    </section>
  );
}
