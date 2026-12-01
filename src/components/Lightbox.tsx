import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

export type LightboxItem = { src: string; alt: string };

type Props = {
  items: LightboxItem[];
  index: number | null;
  onClose: () => void;
  onChange: (i: number) => void;
};

/** Visor a pantalla completa con teclas ← → y Esc. */
export default function Lightbox({ items, index, onClose, onChange }: Props) {
  useEffect(() => {
    if (index === null) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onChange((index + 1) % items.length);
      if (e.key === "ArrowLeft") onChange((index - 1 + items.length) % items.length);
    };
    window.addEventListener("keydown", key);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", key);
    };
  }, [index, items.length, onClose, onChange]);

  return (
    <AnimatePresence>
      {index !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          className="fixed inset-0 z-[120] flex items-center justify-center bg-night/92 p-4 backdrop-blur-xl md:p-12"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
        >
          <motion.img
            key={index}
            src={items[index].src}
            alt={items[index].alt}
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="max-h-full max-w-full rounded-md border border-hair object-contain shadow-2xl shadow-black"
          />
          <button
            aria-label="Cerrar"
            onClick={onClose}
            className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full border border-hair bg-night/70 text-bone transition-colors hover:border-gold hover:text-gold"
          >
            <X size={20} />
          </button>
          {items.length > 1 && (
            <>
              <button
                aria-label="Anterior"
                onClick={(e) => {
                  e.stopPropagation();
                  onChange((index - 1 + items.length) % items.length);
                }}
                className="absolute left-4 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-hair bg-night/70 text-bone transition-colors hover:border-gold hover:text-gold"
              >
                <ChevronLeft size={22} />
              </button>
              <button
                aria-label="Siguiente"
                onClick={(e) => {
                  e.stopPropagation();
                  onChange((index + 1) % items.length);
                }}
                className="absolute right-4 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-hair bg-night/70 text-bone transition-colors hover:border-gold hover:text-gold"
              >
                <ChevronRight size={22} />
              </button>
              <p className="label absolute bottom-5 left-1/2 -translate-x-1/2 text-mute">
                {index + 1} / {items.length}
              </p>
            </>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
