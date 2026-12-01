import { motion } from "framer-motion";
import Letters from "./Letters";

type Props = { index: string; eyebrow: string; title: string; colors?: string[] };

/** Encabezado de sección: número, línea de color que se dibuja y título de marca letra por letra. */
export default function SectionTitle({ index, eyebrow, title, colors = ["#efeae2", "#e6cd96"] }: Props) {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
      className="mb-14 md:mb-20"
    >
      <div className="mb-7 flex items-center gap-4">
        <motion.span
          variants={{ hidden: { opacity: 0 }, show: { opacity: 1 } }}
          className="label text-gold-soft"
        >
          {index}
        </motion.span>
        <motion.span
          variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1 } }}
          transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
          className="h-px w-20 origin-left"
          style={{ backgroundImage: `linear-gradient(90deg, ${colors[colors.length - 1]}, transparent)` }}
        />
        <motion.span variants={{ hidden: { opacity: 0 }, show: { opacity: 1 } }} className="label text-mute">
          {eyebrow}
        </motion.span>
      </div>
      <h2 className="wordmark text-[clamp(2.2rem,7.4vw,6rem)] font-light tracking-[0.07em]">
        <Letters text={title} trigger="view" colors={colors} stagger={0.045} />
      </h2>
    </motion.div>
  );
}
