import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Download, FileText } from "lucide-react";
import { asset } from "../lib";

type Props = { doc: { title: string; file: string; pages: number; note: string } };

/** Tarjeta del documento con visor de PDF desplegable. */
export default function DocViewer({ doc }: Props) {
  const [open, setOpen] = useState(false);
  const url = asset(doc.file);

  return (
    <div className="relative overflow-hidden border border-hair bg-panel/70 backdrop-blur">
      <div
        aria-hidden
        className="pointer-events-none absolute -left-10 -top-16 h-56 w-56 rounded-full blur-3xl"
        style={{ background: "rgba(201,169,106,0.12)" }}
      />
      <div className="relative flex flex-col gap-8 p-7 md:flex-row md:items-center md:justify-between md:p-10">
        <div className="flex items-center gap-6">
          {/* portada estilizada */}
          <motion.div
            whileHover={{ rotate: -4, y: -6 }}
            className="hidden h-28 w-20 shrink-0 flex-col justify-between rounded-sm border border-white/15 bg-gradient-to-br from-[#1b1b1e] to-[#0c0c0e] p-3 shadow-xl shadow-black/50 sm:flex"
          >
            <FileText size={18} className="text-gold" />
            <div>
              <p className="wordmark text-[10px] tracking-[0.2em] text-gold-soft">Aromatica</p>
              <span className="mt-1 block h-px w-8 bg-gold/70" />
            </div>
          </motion.div>
          <div>
            <p className="label text-gold">Documento técnico</p>
            <h4 className="wordmark mt-3 text-2xl font-light tracking-[0.08em] md:text-3xl">{doc.title}</h4>
            <p className="mt-2 text-[13px] text-mute">
              {doc.pages} páginas · {doc.note}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            className="group inline-flex items-center gap-3 bg-gold px-6 py-3.5 text-[11px] font-medium uppercase tracking-[0.28em] text-night transition-colors hover:bg-gold-soft"
          >
            {open ? "Cerrar visor" : "Leer aquí"}
            <motion.span animate={{ rotate: open ? 135 : 0 }}>
              <ArrowUpRight size={15} />
            </motion.span>
          </button>
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-hair px-5 py-3.5 text-[11px] font-medium uppercase tracking-[0.28em] text-bone transition-colors hover:border-gold hover:text-gold-soft"
          >
            Abrir PDF
          </a>
          <a
            href={url}
            download
            aria-label="Descargar PDF"
            className="inline-flex h-[46px] w-[46px] items-center justify-center border border-hair text-bone transition-colors hover:border-gold hover:text-gold-soft"
          >
            <Download size={16} />
          </a>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: "78vh" }}
            exit={{ height: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-hair"
          >
            <iframe
              src={`${url}#view=FitH`}
              title={doc.title}
              className="h-full w-full bg-white"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
