// ============================================================
//  EDITA AQUÍ tu información. El resto del sitio se actualiza solo.
// ============================================================

export const profile = {
  name: "[Tu nombre]",
  roles: ["Ingeniería", "Inteligencia Artificial", "Lógica y Matemáticas", "Desarrollo web"],
  tagline:
    "Construyo proyectos que mezclan lógica, datos y diseño. Aquí reúno lo que he hecho y lo que he aprendido.",
  about:
    "Soy estudiante de [tu carrera] en [tu universidad]. Aprendo construyendo: cada proyecto es una excusa para entender algo nuevo a fondo.",
  github: "https://github.com/natmf007-crypto",
  email: "", // ej. "tu@correo.com". Déjalo vacío para ocultar el botón de correo.
  linkedin: "", // ej. "https://www.linkedin.com/in/tu-perfil". Vacío = se oculta.
};

export type Project = {
  title: string;
  description: string;
  tags: string[];
  link?: string;
  code?: string;
};

export const projects: Project[] = [
  {
    title: "Aromatica",
    description:
      "Recomendador de perfumes basado en lógica matemática y teoría de conjuntos. Proyecto en equipo de Lógica Matemática y Matemáticas Discretas.",
    tags: ["React", "TypeScript", "Lógica"],
    link: "https://jorgevlpg.github.io/proyecto-logica/",
    code: "https://github.com/jorgevlpg/proyecto-logica",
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
  link?: string; // PDF en /public/certificados o enlace de verificación
};

export const certificates: Certificate[] = [
  { title: "Nombre del certificado", issuer: "Institución o plataforma", date: "Mes 2026" },
  { title: "Nombre del certificado", issuer: "Institución o plataforma", date: "Mes 2026" },
  { title: "Nombre del certificado", issuer: "Institución o plataforma", date: "Mes 2026" },
  { title: "Nombre del certificado", issuer: "Institución o plataforma", date: "Mes 2026" },
];

export const timeline = [
  { year: "Hoy", title: "[Carrera]", place: "[Universidad]", text: "Formación en ingeniería con enfoque en [tus áreas]." },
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
  "Markdown",
];
