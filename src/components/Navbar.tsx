import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const links = [
  { id: "inicio", label: "Inicio" },
  { id: "proyectos", label: "Proyectos" },
  { id: "certificados", label: "Certificados" },
  { id: "sobre-mi", label: "Sobre mí" },
  { id: "contacto", label: "Contacto" },
];

/** Barra flotante con indicador animado de la sección activa. */
export default function Navbar() {
  const [active, setActive] = useState("inicio");

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    links.forEach((l) => {
      const el = document.getElementById(l.id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      className="fixed left-0 right-0 top-4 z-50 flex justify-center px-3"
      aria-label="Navegación principal"
    >
      <ul className="flex max-w-full items-center gap-0.5 overflow-x-auto rounded-full border border-line bg-ink/70 p-1.5 shadow-2xl shadow-black/40 backdrop-blur-xl [scrollbar-width:none] sm:gap-1 [&::-webkit-scrollbar]:hidden">
        {links.map((l) => (
          <li key={l.id}>
            <a
              href={`#${l.id}`}
              className={`relative block whitespace-nowrap rounded-full px-2.5 py-1.5 text-[12px] font-medium transition-colors sm:px-4 sm:text-[13px] ${
                active === l.id ? "text-white" : "text-white/55 hover:text-white"
              }`}
            >
              {active === l.id && (
                <motion.span
                  layoutId="nav-pill"
                  className="absolute inset-0 rounded-full bg-white/10"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              <span className="relative">{l.label}</span>
            </a>
          </li>
        ))}
      </ul>
    </motion.nav>
  );
}
