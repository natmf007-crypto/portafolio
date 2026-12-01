import { useRef, useState } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { asset } from "../lib";
import Lightbox from "./Lightbox";

type Place = { left: string; top: string; width: string; rot: number; speed: number; z: number };

/** Posiciones del collage en escritorio (porcentajes del contenedor). */
const places: Place[] = [
  { left: "0%", top: "5%", width: "55%", rot: 0, speed: 36, z: 2 },
  { left: "58%", top: "0%", width: "41%", rot: 0, speed: -46, z: 3 },
  { left: "55%", top: "36%", width: "43%", rot: 0, speed: 24, z: 4 },
  { left: "6%", top: "58%", width: "39%", rot: 0, speed: -24, z: 3 },
  { left: "36%", top: "66%", width: "34%", rot: 0, speed: 54, z: 5 },
];

function Chrome() {
  return (
    <div className="flex items-center gap-1.5 bg-[#2a2a2c] px-3 py-2">
      <span className="h-2 w-2 rounded-full bg-white/30" />
      <span className="h-2 w-2 rounded-full bg-white/30" />
      <span className="h-2 w-2 rounded-full bg-white/30" />
      <span className="ml-3 hidden h-4 flex-1 rounded bg-white/5 sm:block" />
    </div>
  );
}

function Frame({
  src,
  alt,
  place,
  progress,
  i,
  onOpen,
}: {
  src: string;
  alt: string;
  place: Place;
  progress: MotionValue<number>;
  i: number;
  onOpen: () => void;
}) {
  const y = useTransform(progress, [0, 1], [place.speed, -place.speed]);
  return (
    <motion.div
      style={{ left: place.left, top: place.top, width: place.width, y, rotate: place.rot, zIndex: place.z }}
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.9, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
      className="absolute"
    >
      <motion.button
        whileHover={{ scale: 1.03, zIndex: 40 }}
        transition={{ type: "spring", stiffness: 220, damping: 18 }}
        onClick={onOpen}
        aria-label={`Ampliar: ${alt}`}
        className="relative block w-full cursor-zoom-in overflow-hidden rounded-[24px] bg-panel shadow-[0_30px_70px_-20px_rgba(0,0,0,0.9)]"
      >
        <Chrome />
        <img src={src} alt={alt} loading="lazy" className="block w-full" />
      </motion.button>
    </motion.div>
  );
}

type Props = { images: string[]; labels: string[] };

/** Collage de capturas: en escritorio flotan con parallax; en móvil se apilan en cuadrícula. Clic para ampliar. */
export default function Collage({ images, labels }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const [open, setOpen] = useState<number | null>(null);

  const items = images.map((p, i) => ({ src: asset(p), alt: labels[i] ?? `Captura ${i + 1}` }));

  return (
    <>
      {/* escritorio */}
      <div ref={ref} className="relative hidden h-[52rem] md:block">
        {items.map((it, i) => (
          <Frame
            key={it.src}
            src={it.src}
            alt={it.alt}
            place={places[i % places.length]}
            progress={scrollYProgress}
            i={i}
            onOpen={() => setOpen(i)}
          />
        ))}
      </div>

      {/* móvil */}
      <div className="grid grid-cols-2 gap-3 md:hidden">
        {items.map((it, i) => (
          <motion.button
            key={it.src}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: (i % 2) * 0.1, duration: 0.7 }}
            onClick={() => setOpen(i)}
            aria-label={`Ampliar: ${it.alt}`}
            className={`overflow-hidden rounded-[20px] bg-panel ${i === 0 ? "col-span-2" : ""}`}
          >
            <img src={it.src} alt={it.alt} loading="lazy" className="block w-full" />
          </motion.button>
        ))}
      </div>

      <Lightbox items={items} index={open} onClose={() => setOpen(null)} onChange={setOpen} />
    </>
  );
}
