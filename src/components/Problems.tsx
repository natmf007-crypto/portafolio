import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Plus } from "lucide-react";
import type { Problem } from "../data";
import { asset } from "../lib";

const REPO = "https://github.com/natmf007-crypto/pensamiento/blob/main/";

/** "Resolución de problemas": acordeón de ejercicios con planteamiento, método y código. */
export default function Problems({
  problems,
  label = "Resolución de problemas",
}: {
  problems: Problem[];
  label?: string;
}) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div>
      <div className="mb-6 flex items-center gap-4">
        <span className="h-px w-10 bg-gradient-to-r from-gold to-transparent" />
        <p className="label text-gold">{label}</p>
      </div>

      <div className="border-t border-hair">
        {problems.map((p, i) => {
          const isOpen = open === i;
          return (
            <div key={p.title} className="border-b border-hair">
              <button
                onClick={() => setOpen(isOpen ? null : i)}
                aria-expanded={isOpen}
                className="group flex w-full items-center gap-4 py-6 text-left md:gap-8"
              >
                <span className="label w-8 shrink-0 text-gold">{String(i + 1).padStart(2, "0")}</span>
                <span className="flex-1">
                  <span
                    className={`wordmark block text-[clamp(1.1rem,2.4vw,1.7rem)] font-light tracking-[0.06em] transition-colors duration-500 ${
                      isOpen ? "text-gold-soft" : "group-hover:text-gold-soft"
                    }`}
                  >
                    {p.title}
                  </span>
                  <span className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
                    {p.tags.map((t) => (
                      <span key={t} className="label !text-[0.6rem] text-mute">
                        {t}
                      </span>
                    ))}
                  </span>
                </span>
                <motion.span
                  animate={{ rotate: isOpen ? 45 : 0 }}
                  transition={{ duration: 0.4 }}
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-hair text-gold transition-colors group-hover:border-gold"
                >
                  <Plus size={18} strokeWidth={1.25} />
                </motion.span>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="grid gap-10 pb-10 md:grid-cols-[1fr_1.1fr] md:pl-16">
                      <div>
                        <p className="label text-mute">El problema</p>
                        <p className="mt-3 text-[15px] leading-relaxed text-bone/85">{p.statement}</p>

                        <p className="label mt-8 text-mute">Cómo lo resolví</p>
                        <ol className="mt-3 space-y-4">
                          {p.approach.map((step, k) => (
                            <li key={k} className="flex gap-4 text-[14.5px] leading-relaxed text-bone/70">
                              <span className="wordmark mt-[2px] text-xs text-gold">{k + 1}</span>
                              <span>{step}</span>
                            </li>
                          ))}
                        </ol>
                      </div>

                      <div className="min-w-0 self-start overflow-hidden rounded-md border border-hair bg-black/40">
                        <div className="flex items-center justify-between border-b border-hair px-4 py-2.5">
                          <span className="flex items-center gap-1.5">
                            <span className="h-2 w-2 rounded-full bg-white/20" />
                            <span className="h-2 w-2 rounded-full bg-white/20" />
                            <span className="h-2 w-2 rounded-full bg-white/20" />
                          </span>
                          <a
                            href={p.href ? asset(p.href) : REPO + p.file}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group/f inline-flex items-center gap-1.5 text-[11px] text-mute transition-colors hover:text-gold-soft"
                            style={{ fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace" }}
                          >
                            {p.file}
                            <ArrowUpRight size={12} className="transition-transform group-hover/f:rotate-45" />
                          </a>
                        </div>
                        <pre
                          className="overflow-x-auto p-4 text-[12px] leading-[1.7] text-bone/80"
                          style={{ fontFamily: "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" }}
                        >
                          <code>{p.code}</code>
                        </pre>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}
