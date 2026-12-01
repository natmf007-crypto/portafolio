import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { projects } from "../data";
import Reveal from "./Reveal";
import SectionTitle from "./SectionTitle";

/** Filas editoriales: título serif grande, líneas finas y una descripción que se despliega al pasar el cursor. */
export default function Projects() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="proyectos" className="mx-auto max-w-6xl px-6 py-28 md:px-10 md:py-40">
      <SectionTitle index="01" eyebrow="Trabajo seleccionado" title="Proyectos" />

      <div className="border-t border-hair">
        {projects.map((p, i) => (
          <Reveal key={p.title} delay={i * 0.08}>
            <article
              onMouseEnter={() => setOpen(i)}
              onMouseLeave={() => setOpen(null)}
              onFocus={() => setOpen(i)}
              onBlur={() => setOpen(null)}
              className="group relative border-b border-hair"
            >
              {/* velo sutil al pasar el cursor */}
              <span
                aria-hidden
                className="absolute inset-y-0 -inset-x-6 bg-white/[0.025] opacity-0 transition-opacity duration-700 group-hover:opacity-100 md:-inset-x-10"
              />
              <div className="relative grid grid-cols-[2.5rem_1fr] gap-x-4 py-9 md:grid-cols-[5rem_1fr_auto] md:gap-x-8 md:py-12">
                <span className="pt-2 font-display text-lg italic text-gold md:pt-4 md:text-2xl">
                  {String(i + 1).padStart(2, "0")}
                </span>

                <div>
                  <h3 className="font-display text-4xl font-light leading-none tracking-tight transition-all duration-700 group-hover:translate-x-2 group-hover:text-gold-soft md:text-6xl">
                    {p.title}
                  </h3>

                  <p className="mt-4 flex flex-wrap gap-x-4 gap-y-1">
                    {p.tags.map((t) => (
                      <span key={t} className="label text-mute">
                        {t}
                      </span>
                    ))}
                  </p>

                  {/* móvil: siempre visible */}
                  <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-bone/70 md:hidden">{p.description}</p>

                  {/* escritorio: se despliega */}
                  <AnimatePresence initial={false}>
                    {open === i && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                        className="hidden overflow-hidden md:block"
                      >
                        <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-bone/70">{p.description}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className="mt-6 flex flex-wrap gap-x-8 gap-y-3 text-[12px] font-medium uppercase tracking-[0.2em]">
                    {p.link && (
                      <a
                        href={p.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/l relative inline-flex items-center gap-1.5 text-gold-soft"
                      >
                        Ver sitio <ArrowUpRight size={13} />
                        <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-gold transition-transform duration-500 group-hover/l:scale-x-100" />
                      </a>
                    )}
                    {p.code && (
                      <a
                        href={p.code}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/l relative inline-flex items-center gap-1.5 text-mute transition-colors hover:text-bone"
                      >
                        Código <ArrowUpRight size={13} />
                        <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-bone/70 transition-transform duration-500 group-hover/l:scale-x-100" />
                      </a>
                    )}
                  </div>
                </div>

                <motion.span
                  aria-hidden
                  animate={{ rotate: open === i ? 45 : 0, borderColor: open === i ? "rgba(200,169,106,0.7)" : "rgba(236,232,225,0.12)" }}
                  transition={{ duration: 0.5 }}
                  className="hidden h-14 w-14 items-center justify-center rounded-full border text-gold md:flex"
                >
                  <ArrowUpRight size={22} strokeWidth={1.25} />
                </motion.span>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
