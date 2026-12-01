import { Award, ArrowUpRight } from "lucide-react";
import { certificates } from "../data";
import SectionTitle from "./SectionTitle";

function CertCard({ c }: { c: (typeof certificates)[number] }) {
  const inner = (
    <div className="group relative w-80 shrink-0 overflow-hidden rounded-2xl border border-line bg-panel p-6 transition-colors hover:border-accent/50">
      <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-accent/10 blur-2xl transition-opacity group-hover:opacity-100" />
      <div className="relative">
        <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-white/5 text-accent">
          <Award size={18} />
        </div>
        <h3 className="text-base font-semibold tracking-tight">{c.title}</h3>
        <p className="mt-1 text-sm text-white/50">{c.issuer}</p>
        <div className="mt-5 flex items-center justify-between text-xs text-white/40">
          <span>{c.date}</span>
          {c.link && (
            <span className="inline-flex items-center gap-1 text-accent">
              Verificar <ArrowUpRight size={12} />
            </span>
          )}
        </div>
      </div>
    </div>
  );
  return c.link ? (
    <a href={c.link} target="_blank" rel="noopener noreferrer">
      {inner}
    </a>
  ) : (
    inner
  );
}

/** Carrusel infinito: se pausa al pasar el cursor. */
export default function Certificates() {
  // Repite las tarjetas hasta llenar la pantalla; las dos mitades son idénticas para que el bucle sea continuo.
  const reps = Math.max(1, Math.ceil(6 / certificates.length));
  const half = Array.from({ length: reps }, () => certificates).flat();
  const loop = [...half, ...half];
  return (
    <section id="certificados" className="relative py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionTitle
          eyebrow="Reconocimientos"
          title="Certificados"
          text="Cursos y logros con su emisor y fecha."
        />
      </div>

      <div
        className="group/marquee relative overflow-hidden"
        style={{
          maskImage: "linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent)",
          WebkitMaskImage: "linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent)",
        }}
      >
        <div className="flex w-max animate-marquee gap-5 py-2 hover:[animation-play-state:paused]">
          {loop.map((c, i) => (
            <CertCard key={i} c={c} />
          ))}
        </div>
      </div>
    </section>
  );
}
