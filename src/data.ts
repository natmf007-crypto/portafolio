// ============================================================
//  EDITA AQUÍ tu información. El resto del sitio se actualiza solo.
// ============================================================

export const profile = {
  name: "Nathan Marcos Farca",
  roles: ["Inteligencia Artificial", "Redes", "Lógica y Matemáticas", "Desarrollo web"],
  tagline:
    "Construyo proyectos que mezclan lógica, datos y diseño. Aquí reúno lo que he hecho y lo que he aprendido.",
  about:
    "Soy estudiante de Ingeniería en Inteligencia Artificial en la Universidad Iberoamericana. Aprendo construyendo: cada proyecto es una excusa para entender algo nuevo a fondo.",
  github: "https://github.com/natmf007-crypto",
  email: "natmf007@gmail.com", // Déjalo vacío para ocultar el botón de correo.
  linkedin: "", // ej. "https://www.linkedin.com/in/tu-perfil". Vacío = se oculta.
};

export type Project = {
  title: string;
  description: string;
  tags: string[];
  link?: string;
  code?: string;
  /** Capturas del proyecto (rutas dentro de /public). Si hay, se muestran como collage. */
  images?: string[];
  /** Documento PDF del proyecto (ruta dentro de /public). */
  doc?: { title: string; file: string; pages: number; note: string };
};

export const projects: Project[] = [
  {
    title: "Aromatica",
    description:
      "Recomendador de perfumes basado en lógica matemática y teoría de conjuntos. Proyecto en equipo de Lógica Matemática y Matemáticas Discretas.",
    tags: ["React", "TypeScript", "Lógica"],
    link: "https://jorgevlpg.github.io/proyecto-logica/",
    code: "https://github.com/jorgevlpg/proyecto-logica",
    images: [
      "proyectos/aromatica-1.jpg",
      "proyectos/aromatica-2.jpg",
      "proyectos/aromatica-3.jpg",
      "proyectos/aromatica-4.jpg",
      "proyectos/aromatica-5.jpg",
    ],
    doc: {
      title: "Aromatica · Documento técnico",
      file: "proyectos/aromatica.pdf",
      pages: 48,
      note: "Redactado en LaTeX (Overleaf)",
    },
  },
  {
    title: "Pensamiento",
    description: "Ejercicios de pensamiento de ingeniería resueltos en Python.",
    tags: ["Python", "Ejercicios"],
    code: "https://github.com/natmf007-crypto/pensamiento",
  },
  {
    title: "Este portafolio",
    description:
      "Sitio animado hecho con React, Tailwind y Framer Motion, publicado en GitHub Pages.",
    tags: ["React", "Tailwind", "Framer Motion"],
    code: "https://github.com/natmf007-crypto/portafolio",
  },
];

export type Certificate = {
  title: string;
  issuer: string;
  date: string;
  link?: string; // enlace de verificación
  image?: string; // imagen del certificado dentro de /public
};

export const certificates: Certificate[] = [
  {
    title: "Networking Fundamentals",
    issuer: "Akamai Technologies · Coursera",
    date: "Nov 2026",
    link: "https://coursera.org/verify/D056NNBH1JAI",
    image: "certificados/networking-fundamentals.jpg",
  },
];

export const timeline = [
  { year: "Hoy", title: "Ingeniería en Inteligencia Artificial", place: "Universidad Iberoamericana", text: "Formación en inteligencia artificial, lógica matemática y programación." },
  { year: "Nov 2026", title: "Networking Fundamentals", place: "Akamai Technical Academy · Coursera", text: "Certificado en fundamentos de redes." },
  { year: "2026", title: "Primeros proyectos en equipo", place: "GitHub", text: "Aromatica y ejercicios de pensamiento de ingeniería." },
];

export const skills = [
  "Python",
  "TypeScript",
  "React",
  "Git y GitHub",
  "HTML y CSS",
  "Lógica matemática",
  "Teoría de conjuntos",
  "Redes",
];
