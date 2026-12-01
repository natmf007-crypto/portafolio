import { ArrowUpRight } from "lucide-react";
import { certificates } from "../data";
import Reveal from "./Reveal";
import SectionTitle from "./SectionTitle";

/** Esquinas doradas finas, como un diploma. */
function Corners() {
  const c = "absolute h-3 w-3 border-gold/70 transition-all duration-700 group-hover:h-5 group-hover:w-5";
  return (
    <>
      <span aria-hidden className={`${c} left-3 top-3 border-l border-t`} />
      <span aria-hidden className={`${c} right-3 top-3 border-r border-t`} />
      <span aria-hidden className={`${c} bottom-3 left-3 border-b border-l`} />
      <span aria-hidden className={`${c} bottom-3 right-3 border-b border-r`} />
    </>
  );
}

export default function Certificates() {
  return (
    <section id="certificados" className="border-y border-hair bg-surface">
      <div className="mx-auto max-w-6xl px-6 py-28 md:px-10 md:py-40">
        <SectionTitle index="02" eyebrow="Reconocimientos" title="Certificados" />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {certificates.map((c, i) => {
            const card = (
              <div className="group relative flex h-full min-h-[19rem] flex-col justify-between border border-hair bg-night p-9 transition-all duration-700 hover:-translate-y-1.5 hover:border-gold/50">
                <Corners />
                <div>
                  <p className="label text-gold">{c.date}</p>
                  <h3 className="mt-6 font-display text-3xl font-light leading-tight md:text-[2rem]">{c.title}</h3>
                  <p className="mt-3 text-[13px] leading-relaxed text-mute">{c.issuer}</p>
                </div>
                {c.link && (
                  <span className="mt-8 inline-flex items-center gap-2 text-[12px] font-medium uppercase tracking-[0.2em] text-gold-soft">
                    Verificar
                    <ArrowUpRight size={14} className="transition-transform duration-500 group-hover:rotate-45" />
                  </span>
                )}
              </div>
            );
            return (
              <Reveal key={i} delay={i * 0.1}>
                {c.link ? (
                  <a href={c.link} target="_blank" rel="noopener noreferrer" className="block h-full">
                    {card}
                  </a>
                ) : (
                  card
                )}
              </Reveal>
            );
          })}

          <Reveal delay={certificates.length * 0.1}>
            <div className="flex h-full min-h-[19rem] items-center justify-center border border-dashed border-hair p-9 text-center">
              <p className="font-display text-2xl font-light italic leading-snug text-mute">
                El siguiente
                <br />
                está en camino.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
