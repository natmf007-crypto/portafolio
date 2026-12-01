import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Download } from "lucide-react";
import { asset } from "../lib";

type Props = { source: { name: string; file: string; lines: number } };

const mono = { fontFamily: "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" };

/** Código fuente completo: se carga solo al abrir, con números de línea y descarga. */
export default function FullCode({ source }: Props) {
  const [open, setOpen] = useState(false);
  const [code, setCode] = useState<string | null>(null);
  const [error, setError] = useState(false);
  const url = asset(source.file);

  function toggle() {
    const next = !open;
    setOpen(next);
    if (next && code === null && !error) {
      fetch(url)
        .then((r) => {
          if (!r.ok) throw new Error(String(r.status));
          return r.text();
        })
        .then(setCode)
        .catch(() => setError(true));
    }
  }

  const lines = code ? code.replace(/\n$/, "").split("\n") : [];

  return (
    <div className="overflow-hidden rounded-3xl bg-black/40">
      <div className="flex flex-wrap items-center justify-between gap-4 p-5 md:px-7">
        <div>
          <p className="text-[14px] font-semibold text-gold">Código completo</p>
          <p className="mt-2 text-[13px] text-mute" style={mono}>
            {source.name} · {source.lines} líneas
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={toggle}
            aria-expanded={open}
            className="group inline-flex items-center gap-3 rounded-full bg-gold px-6 py-3 text-[15px] text-white transition-colors hover:bg-[#0077ed]"
          >
            {open ? "Ocultar código" : "Ver código"}
            <motion.span animate={{ rotate: open ? 135 : 0 }}>
              <ArrowUpRight size={15} />
            </motion.span>
          </button>
          <a
            href={url}
            download
            aria-label="Descargar el archivo .c"
            className="inline-flex h-[44px] w-[44px] items-center justify-center rounded-full bg-white/10 text-bone transition-colors hover:border-gold hover:text-gold-soft"
          >
            <Download size={16} />
          </a>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: "auto" }}
            exit={{ height: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-hair"
          >
            {error && <p className="p-6 text-[14px] text-mute">No se pudo cargar el archivo. Puedes descargarlo con el botón.</p>}
            {!error && code === null && <p className="p-6 text-[14px] text-mute">Cargando…</p>}
            {code !== null && (
              <div className="max-h-[34rem] overflow-auto py-4">
                <pre className="text-[12px] leading-[1.7] text-bone/80" style={mono}>
                  <code>
                    {lines.map((l, i) => (
                      <span key={i} className="flex">
                        <span className="w-12 shrink-0 select-none pr-4 text-right text-mute/50">{i + 1}</span>
                        <span className="whitespace-pre pr-6">{l || " "}</span>
                      </span>
                    ))}
                  </code>
                </pre>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
