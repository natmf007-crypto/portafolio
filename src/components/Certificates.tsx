import { useRef, useState, type MouseEvent } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";
import { ArrowUpRight, Maximize2 } from "lucide-react";
import { certificates, type Certificate } from "../data";
import { asset } from "../lib";
import Lightbox from "./Lightbox";
import Orbs from "./Orbs";
import Reveal from "./Reveal";
import SectionTitle from "./SectionTitle";

/** Imagen del certificado con inclinación 3D, brillo que sigue al cursor y ampliación al hacer clic. */
function CertImage({ src, alt, onOpen }: { src: string; alt: string; onOpen: () => void }) {
  const ref = useRef<HTMLButtonElement>(null);
  const rx = useSpring(0, { stiffness: 180, damping: 18 });
  const ry = useSpring(0, { stiffness: 180, damping: 18 });
  const mx = useMotionValue(50);
  const my = useMotionValue(50);
  const sheen = useMotionTemplate`radial-gradient(420px circle at ${mx}% ${my}%, rgba(255,255,255,0.22), transparent 60%)`;

  function move(e: MouseEvent) {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    ry.set((x - 0.5) * 14);
    rx.set(-(y - 0.5) * 14);
    mx.set(x * 100);
    my.set(y * 100);
  }
  function leave() {
    rx.set(0);
    ry.set(0);
  }

  return (
    <motion.button
      ref={ref}
      onMouseMove={move}
      onMouseLeave={leave}
      onClick={onOpen}
      aria-label={`Ampliar: ${alt}`}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 1100 }}
      className="group relative block w-full cursor-zoom-in overflow-hidden rounded-lg border border-emerald/40 shadow-[0_30px_80px_-20px_rgba(25,179,138,0.35)]"
    >
      <img src={src} alt={alt} loading="lazy" className="block w-full" />
      <motion.span aria-hidden className="pointer-events-none absolute inset-0 mix-blend-soft-light" style={{ background: sheen }} />
      <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-night/70 text-emerald opacity-0 backdrop-blur transition-opacity duration-500 group-hover:opacity-100">
        <Maximize2 size={15} />
      </span>
    </motion.button>
  );
}

function Cert({ c, i, onOpen }: { c: Certificate; i: number; onOpen: () => void }) {
  return (
    <div className="grid gap-10 md:grid-cols-[1.5fr_1fr] md:items-center md:gap-16">
      <Reveal delay={i * 0.1}>
        {c.image ? (
          <CertImage src={asset(c.image)} alt={`Certificado: ${c.title}`} onOpen={onOpen} />
        ) : (
          <div className="flex aspect-[4/3] items-center justify-center border border-hair text-mute">Sin imagen</div>
        )}
      </Reveal>
      <Reveal delay={0.15 + i * 0.1} x={30} y={0}>
        <p className="label text-emerald">{c.date}</p>
        <h3 className="wordmark mt-5 text-[clamp(1.8rem,3.8vw,3.2rem)] font-light leading-[1.1] tracking-[0.07em]">
          {c.title}
        </h3>
        <p className="mt-4 text-[14px] leading-relaxed text-mute">{c.issuer}</p>
        {c.link && (
          <a
            href={c.link}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-9 inline-flex items-center gap-3 bg-emerald px-7 py-3.5 text-[11px] font-medium uppercase tracking-[0.28em] text-night transition-colors hover:bg-[#2fd1a4]"
          >
            Verificar
            <ArrowUpRight size={15} className="transition-transform duration-500 group-hover:rotate-45" />
          </a>
        )}
      </Reveal>
    </div>
  );
}

export default function Certificates() {
  const withImages = certificates.filter((c) => c.image);
  const items = withImages.map((c) => ({ src: asset(c.image as string), alt: `Certificado: ${c.title}` }));
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="certificados" className="relative overflow-hidden border-y border-hair bg-surface">
      <Orbs colors={["rgba(25,179,138,0.20)", "rgba(79,124,255,0.12)", "rgba(201,169,106,0.10)"]} />
      <div className="relative mx-auto max-w-6xl px-6 py-28 md:px-10 md:py-40">
        <SectionTitle index="02" eyebrow="Reconocimientos" title="Certificados" colors={["#efeae2", "#8fe5c9", "#19b38a"]} />

        <div className="space-y-24">
          {certificates.map((c, i) => (
            <Cert key={i} c={c} i={i} onOpen={() => setOpen(Math.max(0, withImages.indexOf(c)))} />
          ))}
        </div>

        <Reveal className="mt-20">
          <div className="flex items-center justify-center border border-dashed border-hair px-6 py-10 text-center">
            <p className="label text-mute">El siguiente certificado está en camino ✦</p>
          </div>
        </Reveal>
      </div>

      <Lightbox items={items} index={open} onClose={() => setOpen(null)} onChange={setOpen} />
    </section>
  );
}
