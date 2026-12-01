import { ArrowUpRight, Code2 } from "lucide-react";
import { projects } from "../data";
import Reveal from "./Reveal";
import SectionTitle from "./SectionTitle";
import SpotlightCard from "./SpotlightCard";

export default function Projects() {
  return (
    <section id="proyectos" className="relative mx-auto max-w-6xl px-6 py-28">
      <SectionTitle
        eyebrow="Trabajo"
        title="Proyectos"
        text="Una selección de lo que he construido. Pasa el cursor sobre cada tarjeta."
      />

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, i) => (
          <Reveal key={p.title} delay={i * 0.1}>
            <SpotlightCard className="h-full">
              <div className="flex h-full flex-col p-7">
                <div className="mb-5 flex items-center justify-between">
                  <span className="font-display text-5xl text-white/10">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full border border-line bg-white/5 text-accent">
                    <Code2 size={16} />
                  </span>
                </div>
                <h3 className="text-xl font-semibold tracking-tight">{p.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-white/55">{p.description}</p>
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-line bg-white/[0.04] px-2.5 py-0.5 text-[11px] font-medium text-white/65"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <div className="mt-6 flex items-center gap-4 text-sm font-medium">
                  {p.link && (
                    <a
                      href={p.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-accent hover:underline"
                    >
                      Ver sitio <ArrowUpRight size={14} />
                    </a>
                  )}
                  {p.code && (
                    <a
                      href={p.code}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-white/60 hover:text-white"
                    >
                      Código <ArrowUpRight size={14} />
                    </a>
                  )}
                </div>
              </div>
            </SpotlightCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
