import { ArrowUpRight } from "lucide-react";
import { profile } from "../data";
import Letters from "./Letters";

export default function Contact() {
  const social = [
    { href: profile.github, label: "GitHub" },
    profile.linkedin && { href: profile.linkedin, label: "LinkedIn" },
  ].filter(Boolean) as { href: string; label: string }[];

  return (
    <section id="contacto" className="relative overflow-hidden bg-surface">
      <div className="relative mx-auto max-w-[1100px] px-6 pb-24 pt-32 md:px-10 md:pb-32 md:pt-44">
        <p className="mb-3 text-[17px] font-semibold text-gold md:text-[21px]">Escríbeme</p>

        <h2 className="wordmark text-[clamp(3rem,10vw,8rem)] tracking-tight">
          <Letters text="Contacto" trigger="view" colors={["#f5f5f7", "#f5f5f7", "#a1a1a6"]} stagger={0.06} />
        </h2>

        <p className="mt-8 max-w-lg text-[19px] leading-relaxed text-mute">
          Si quieres colaborar o tienes una pregunta sobre alguno de mis proyectos, escríbeme.
        </p>

        {profile.email && (
            <a
              href={`mailto:${profile.email}`}
              className="group relative mt-12 inline-flex max-w-full items-center gap-3 break-all"
            >
              <span className="wordmark text-[clamp(1.2rem,3.4vw,2.4rem)] text-gold" style={{ textTransform: "none" }}>
                {profile.email}
              </span>
              <ArrowUpRight
                strokeWidth={1.25}
                className="shrink-0 text-gold"
                size={32}
              />
            </a>
        )}

        <div className="mt-16 flex flex-wrap gap-x-10 gap-y-4">
          {social.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative text-[17px] text-gold transition-colors hover:text-gold-soft"
            >
              {s.label}
            </a>
          ))}
        </div>
      </div>

    </section>
  );
}
