import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { projects, type Project } from "../data";
import Collage from "./Collage";
import DocViewer from "./DocViewer";
import FullCode from "./FullCode";
import Letters from "./Letters";
import Problems from "./Problems";
import Reveal from "./Reveal";
import SectionTitle from "./SectionTitle";

const accents = ["#2997ff"];

function LinkBtn({ href, children, primary = false }: { href: string; children: string; primary?: boolean }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`group inline-flex items-center gap-1 rounded-full px-6 py-2.5 text-[15px] transition-colors duration-300 ${
        primary ? "bg-gold text-white hover:bg-[#0077ed]" : "bg-white/10 text-bone hover:bg-white/20"
      }`}
    >
      {children}
      <ArrowUpRight size={15} />
    </a>
  );
}

/** Proyecto destacado: título, descripción, collage de capturas y documento. */
function Featured({ p }: { p: Project }) {
  return (
    <div className="relative mb-16 md:mb-24">
      
      <div className="relative">
        <div className="grid gap-10 md:grid-cols-[1.15fr_1fr] md:items-end">
          <div>
            <p className="mb-3 text-[17px] font-semibold text-gold md:text-[21px]">Proyecto destacado</p>
            <h3 className="wordmark text-[clamp(2.6rem,8vw,6.2rem)] tracking-tight">
              <Letters text={p.title} trigger="view" colors={["#f5f5f7", "#f5f5f7", "#a1a1a6"]} stagger={0.05} />
            </h3>
          </div>
          <Reveal delay={0.2}>
            <p className="text-[17px] leading-relaxed text-mute">{p.description}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {p.tags.map((t) => (
                <span
                  key={t}
                  className="rounded-full bg-white/10 px-3.5 py-1.5 text-[12px] text-bone"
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
      <article className="group relative mb-4 overflow-hidden rounded-[28px] bg-panel px-6 md:px-10">

        <button
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls={panelId}
          className="relative grid w-full grid-cols-[1fr_auto] items-center gap-x-4 py-8 text-left md:py-11"
        >
          <span className="block">
            <span className="wordmark block text-[clamp(1.7rem,4.4vw,3.2rem)]">
              {p.title}
            </span>
            <span className="mt-4 flex flex-wrap gap-x-4 gap-y-1">
              {p.tags.map((t) => (
                <span key={t} className="text-[14px] text-mute">
                  {t}
                </span>
              ))}
            </span>
          </span>
          <motion.span
            aria-hidden
            animate={{ rotate: open ? 90 : 0, backgroundColor: open ? "#2997ff" : "rgba(255,255,255,0.1)" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="flex h-10 w-10 items-center justify-center rounded-full md:h-12 md:w-12"
            style={{ color: accent }}
          >
            <ArrowRight size={20} strokeWidth={1.75} />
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
              <div className="pb-10 md:pb-14">
                <p className="max-w-xl text-[17px] leading-relaxed text-mute">{p.description}</p>
                <div className="mt-6 flex flex-wrap gap-x-8 gap-y-3">
                  {p.link && (
                    <a href={p.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-[17px]" style={{ color: accent }}>
                      Ver sitio <ArrowUpRight size={13} />
                    </a>
                  )}
                  {p.code && (
                    <a href={p.code} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-[17px] text-gold transition-colors hover:text-gold-soft">
                      Código <ArrowUpRight size={13} />
                    </a>
                  )}
                </div>
                {p.features && (
                  <ul className="mt-10 grid gap-x-10 gap-y-3 md:grid-cols-2">
                    {p.features.map((f) => (
                      <li key={f} className="flex gap-3 text-[14.5px] leading-relaxed text-bone/75">
                        <span className="mt-[10px] h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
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
                {p.doc && (
                  <div className="mt-10">
                    <DocViewer doc={p.doc} />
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
    <section id="proyectos" className="mx-auto max-w-[1100px] px-6 py-24 md:py-36">
      <SectionTitle index="01" eyebrow="Trabajo seleccionado" title="Proyectos" colors={["#efeae2", "#e6cd96"]} />
      {featured && <Featured p={featured} />}
      <div>
        {rest.map((p, i) => (
          <Row key={p.title} p={p} i={i} accent={accents[(i + 1) % accents.length]} />
        ))}
      </div>
    </section>
  );
}
