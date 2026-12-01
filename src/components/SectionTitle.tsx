import { motion } from "framer-motion";

type Props = { index: string; eyebrow: string; title: string; italic?: string };

/**
 * Encabezado de sección: número dorado, línea fina que se dibuja y título serif.
 * El contenedor visible dispara la animación (si lo hiciera el título recortado, nunca se activaría).
 */
export default function SectionTitle({ index, eyebrow, title, italic }: Props) {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
      className="mb-14 md:mb-20"
    >
      <div className="mb-6 flex items-center gap-4">
        <motion.span
          variants={{ hidden: { opacity: 0 }, show: { opacity: 1 } }}
          className="font-display text-lg italic text-gold"
        >
          {index}
        </motion.span>
        <motion.span
          variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1 } }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="h-px w-16 origin-left bg-gold/60"
        />
        <motion.span variants={{ hidden: { opacity: 0 }, show: { opacity: 1 } }} className="label text-mute">
          {eyebrow}
        </motion.span>
      </div>
      <div className="overflow-hidden pb-2">
        <motion.h2
          variants={{ hidden: { y: "105%" }, show: { y: 0 } }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-5xl font-light leading-[1.02] tracking-tight md:text-7xl"
        >
          {title}
          {italic && <em className="ml-3 font-light italic text-gold">{italic}</em>}
        </motion.h2>
      </div>
    </motion.div>
  );
}
