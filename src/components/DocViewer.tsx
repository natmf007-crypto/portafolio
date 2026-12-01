import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Download, FileText } from "lucide-react";
import { asset } from "../lib";

type Props = { doc: { title: string; file: string; pages: number; note: string; cover?: string } };

/** Tarjeta del documento con visor de PDF desplegable. */
export default function DocViewer({ doc }: Props) {
  const [open, setOpen] = useState(false);
  const url = asset(doc.file);

  return (
    <div className="relative overflow-hidden rounded-[28px] bg-panel">
      <div className="relative flex flex-col gap-8 p-7 md:flex-row md:items-center md:justify-between md:p-10">
        <div className="flex items-center gap-6">
          {/* portada estilizada */}
          <motion.div
            whileHover={{ rotate: -4, y: -6 }}
            className="hidden h-28 w-20 shrink-0 flex-col justify-between rounded-md bg-gradient-to-br from-[#2c2c2e] to-[#111] p-3 shadow-xl shadow-black/50 sm:flex"
          >
            <FileText size={18} className="text-gold" />
            <div>
              <p className="wordmark text-[10px] text-gold-soft">{doc.cover ?? doc.title}</p>
              <span className="mt-1 block h-px w-8 bg-gold/70" />
            </div>
          </motion.div>
          <div>
            <p className="text-[14px] font-semibold text-gold">Documento técnico</p>
            <h4 className="wordmark mt-3 text-2xl tracking-tight md:text-3xl">{doc.title}</h4>
            <p className="mt-2 text-[13px] text-mute">
              {doc.pages} páginas · {doc.note}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            className="group inline-flex items-center gap-3 rounded-full bg-gold px-6 py-3 text-[15px] font-normal text-white transition-colors hover:bg-[#0077ed]"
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
            className="inline-flex items-center gap-2 rounded-full bg-white/10 px-5 py-3 text-[15px] font-normal text-bone transition-colors hover:border-gold hover:text-gold-soft"
          >
            Abrir PDF
          </a>
          <a
            href={url}
            download
            aria-label="Descargar PDF"
            className="inline-flex h-[46px] w-[46px] items-center justify-center rounded-full bg-white/10 text-bone transition-colors hover:border-gold hover:text-gold-soft"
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
