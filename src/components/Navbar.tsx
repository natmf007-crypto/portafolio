import { useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const links = [
  { id: "proyectos", label: "Proyectos" },
  { id: "certificados", label: "Certificados" },
  { id: "sobre-mi", label: "Sobre mí" },
  { id: "contacto", label: "Contacto" },
];

/** Barra discreta: transparente arriba, con desenfoque al bajar. */
export default function Navbar() {
  const [active, setActive] = useState("");
  const { scrollY } = useScroll();
  const bg = useTransform(scrollY, [0, 120], ["rgba(7,8,11,0)", "rgba(7,8,11,0.78)"]);
  const border = useTransform(scrollY, [0, 120], ["rgba(239,234,226,0)", "rgba(239,234,226,0.08)"]);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ["inicio", ...links.map((l) => l.id)].forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  return (
    <motion.header
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
      style={{ backgroundColor: bg, borderBottomColor: border }}
      className="fixed left-0 right-0 top-0 z-50 border-b backdrop-blur-md"
    >
      <nav
        aria-label="Navegación principal"
        className="mx-auto flex h-16 max-w-6xl items-center justify-center px-5 sm:justify-between md:px-10"
      >
        <a href="#inicio" className="wordmark hidden text-[1.05rem] font-medium tracking-[0.32em] text-bone sm:block">
          NMF
        </a>
        <ul className="flex items-center gap-4 sm:gap-9">
          {links.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                className={`label relative block whitespace-nowrap py-2 transition-colors max-sm:!text-[0.58rem] max-sm:!tracking-[0.16em] ${
                  active === l.id ? "text-gold-soft" : "text-mute hover:text-bone"
                }`}
              >
                {l.label}
                {active === l.id && (
                  <motion.span
                    layoutId="nav-line"
                    className="absolute -bottom-px left-0 right-0 h-px"
                    style={{ backgroundImage: "linear-gradient(90deg,#c9a96a,#e6cd96)" }}
                    transition={{ type: "spring", stiffness: 300, damping: 32 }}
                  />
                )}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </motion.header>
  );
}
