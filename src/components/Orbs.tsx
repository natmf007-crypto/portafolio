type Props = {
  /** Tres colores CSS (rgba) para las manchas. */
  colors?: [string, string, string];
  className?: string;
};

/** Manchas de color desenfocadas que flotan lentamente detrás de la sección. */
export default function Orbs({
  colors = ["rgba(194,40,90,0.28)", "rgba(79,124,255,0.22)", "rgba(25,179,138,0.18)"],
  className = "",
}: Props) {
  const base = "absolute rounded-full blur-[110px] will-change-transform";
  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      <span
        className={`${base} animate-drift1 -left-[10vw] -top-[12vh] h-[46vw] w-[46vw] max-h-[44rem] max-w-[44rem]`}
        style={{ background: colors[0] }}
      />
      <span
        className={`${base} animate-drift2 -right-[12vw] top-[8vh] h-[40vw] w-[40vw] max-h-[38rem] max-w-[38rem]`}
        style={{ background: colors[1] }}
      />
      <span
        className={`${base} animate-drift3 bottom-[-14vh] left-[28%] h-[34vw] w-[34vw] max-h-[32rem] max-w-[32rem]`}
        style={{ background: colors[2] }}
      />
    </div>
  );
}
