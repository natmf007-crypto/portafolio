import Reveal from "./Reveal";

type Props = { eyebrow: string; title: string; text?: string };

export default function SectionTitle({ eyebrow, title, text }: Props) {
  return (
    <Reveal className="mb-14 max-w-2xl">
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-accent">{eyebrow}</p>
      <h2 className="font-display text-4xl tracking-tight sm:text-6xl">{title}</h2>
      {text && <p className="mt-4 text-base leading-relaxed text-white/50">{text}</p>}
    </Reveal>
  );
}
