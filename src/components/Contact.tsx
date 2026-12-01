import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { profile } from "../data";

export default function Contact() {
  const social = [
    { href: profile.github, label: "GitHub" },
    profile.linkedin && { href: profile.linkedin, label: "LinkedIn" },
  ].filter(Boolean) as { href: string; label: string }[];

  return (
    <section id="contacto" className="relative overflow-hidden border-t border-hair">
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background: "radial-gradient(ellipse 55% 60% at 50% 100%, rgba(200,169,106,0.10), transparent 70%)",
        }}
      />
      <div className="relative mx-auto max-w-6xl px-6 py-32 md:px-10 md:py-48">
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }}>
          <div className="mb-8 flex items-center gap-4">
            <span className="font-display text-lg italic text-gold">04</span>
            <motion.span
              variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1 } }}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
              className="h-px w-16 origin-left bg-gold/60"
            />
            <span className="label text-mute">Contacto</span>
          </div>

          <div className="overflow-hidden pb-3">
            <motion.h2
              variants={{ hidden: { y: "105%" }, show: { y: 0 } }}
              transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-[clamp(3.6rem,13vw,11rem)] font-light leading-[0.95] tracking-tight"
            >
              Hablemos<em className="italic text-gold">.</em>
            </motion.h2>
          </div>

          <motion.p
            variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}
            transition={{ duration: 1, delay: 0.3 }}
            className="mt-6 max-w-md text-[15px] leading-relaxed text-mute"
          >
            Si quieres colaborar o tienes una pregunta sobre alguno de mis proyectos, escríbeme.
          </motion.p>
        </motion.div>

        {profile.email && (
          <a
            href={`mailto:${profile.email}`}
            className="group relative mt-14 inline-flex max-w-full items-center gap-4 break-all font-display text-[clamp(1.5rem,4.6vw,3.6rem)] font-light"
          >
            <span className="transition-colors duration-500 group-hover:text-gold-soft">{profile.email}</span>
            <ArrowUpRight
              strokeWidth={1.25}
              className="shrink-0 text-gold transition-transform duration-500 group-hover:rotate-45"
              size={34}
            />
            <span className="absolute -bottom-2 left-0 h-px w-full bg-hair" />
            <span className="absolute -bottom-2 left-0 h-px w-full origin-left scale-x-0 bg-gold transition-transform duration-700 group-hover:scale-x-100" />
          </a>
        )}

        <div className="mt-14 flex flex-wrap gap-x-10 gap-y-4">
          {social.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative text-[12px] font-medium uppercase tracking-[0.22em] text-mute transition-colors hover:text-bone"
            >
              {s.label}
              <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-gold transition-transform duration-500 group-hover:scale-x-100" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
