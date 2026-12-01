import { motion } from "framer-motion";

const ease = [0.16, 1, 0.3, 1] as const;

type Props = {
  text: string;
  className?: string;
  delay?: number;
  /** "mount": al cargar. "view": al entrar en pantalla. */
  trigger?: "mount" | "view";
  /** Si se pasan colores, el texto lleva un degradado suave (hex). */
  colors?: string[];
  stagger?: number;
};

/** Titular estilo Apple: cada palabra sube con un fundido y un leve desenfoque que se aclara. */
export default function Letters({ text, className = "", delay = 0, trigger = "mount", colors, stagger = 0.07 }: Props) {
  const words = text.split(" ");
  const parent = { hidden: {}, show: { transition: { staggerChildren: stagger, delayChildren: delay } } };
  const child = {
    hidden: { y: 28, opacity: 0, filter: "blur(10px)" },
    show: { y: 0, opacity: 1, filter: "blur(0px)", transition: { duration: 1.1, ease } },
  };
  const motionProps =
    trigger === "mount"
      ? { initial: "hidden", animate: "show" }
      : { initial: "hidden", whileInView: "show", viewport: { once: true, margin: "-80px" } };
  const gradient =
    colors && colors.length > 1
      ? {
          backgroundImage: `linear-gradient(100deg, ${colors.join(", ")})`,
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
          color: "transparent",
          WebkitTextFillColor: "transparent",
        }
      : undefined;

  return (
    <motion.span variants={parent} {...motionProps} className={`inline ${className}`} aria-label={text}>
      {words.map((w, i) => (
        <span key={i} aria-hidden className="inline-block whitespace-nowrap">
          <motion.span variants={child} className="inline-block pb-[0.08em]" style={gradient}>
            {w}
          </motion.span>
          {i < words.length - 1 && <span className="inline-block w-[0.26em]" />}
        </span>
      ))}
    </motion.span>
  );
}
