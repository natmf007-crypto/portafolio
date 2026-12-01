import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const links = [
  { id: "proyectos", label: "Proyectos" },
  { id: "certificados", label: "Certificados" },
  { id: "sobre-mi", label: "Sobre mí" },
  { id: "contacto", label: "Contacto" },
];

/** Barra translúcida con desenfoque, como la de apple.com. */
export default function Navbar() {
  const [active, setActive] = useState("");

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
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
      className="fixed left-0 right-0 top-0 z-50 border-b border-white/[0.08] bg-[rgba(22,22,23,0.72)] backdrop-blur-[20px] backdrop-saturate-[180%]"
    >
      <nav aria-label="Navegación principal" className="mx-auto flex h-12 max-w-[980px] items-center justify-center px-5 sm:justify-between">
        <a href="#inicio" className="hidden text-[17px] font-semibold tracking-tight text-bone sm:block">
          Nathan
        </a>
        <ul className="flex items-center gap-5 sm:gap-8">
          {links.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                className={`block whitespace-nowrap py-2 text-[12px] tracking-normal transition-colors duration-300 ${
                  active === l.id ? "text-white" : "text-white/70 hover:text-white"
                }`}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </motion.header>
  );
}
