type Props = {
  /** Tres colores CSS (rgba) para las manchas. */
  colors?: [string, string, string];
  className?: string;
};

/** Manchas de color desenfocadas que flotan lentamente detrás de la sección. */
export default function Orbs({
  colors = ["rgba(201,169,106,0.12)", "rgba(239,234,226,0.05)", "rgba(143,116,64,0.12)"],
  className = "",
}: Props) {
  const base = "absolute rounded-full blur-[110px] will-change-transform";
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      style={{
        // Desvanecido en todos los bordes: el brillo se funde con el fondo, sin línea de corte.
        maskImage: "radial-gradient(ellipse 80% 72% at 50% 50%, #000 30%, transparent 100%)",
        WebkitMaskImage: "radial-gradient(ellipse 80% 72% at 50% 50%, #000 30%, transparent 100%)",
      }}
    >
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
