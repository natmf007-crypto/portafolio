import { motion } from "framer-motion";

type Props = { index: string; eyebrow: string; title: string; colors?: string[] };

/** Encabezado de sección: antetítulo azul y titular grande con aparición suave. */
export default function SectionTitle({ eyebrow, title }: Props) {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
      transition={{ staggerChildren: 0.12 }}
      className="mb-12 md:mb-20"
    >
      <motion.p
        variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="mb-3 text-[17px] font-semibold text-gold md:text-[21px]"
      >
        {eyebrow}
      </motion.p>
      <motion.h2
        variants={{ hidden: { opacity: 0, y: 30, filter: "blur(10px)" }, show: { opacity: 1, y: 0, filter: "blur(0px)" } }}
        transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
        className="wordmark text-[clamp(2.4rem,7vw,5.5rem)]"
      >
        {title}
      </motion.h2>
    </motion.div>
  );
}
