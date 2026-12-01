# Portafolio

Sitio personal animado con proyectos y certificados. Hecho con **React, TypeScript, Tailwind CSS y Framer Motion**, y publicado en GitHub Pages.

Los componentes (tarjetas con luz que sigue al cursor, navegación con indicador animado, carrusel infinito, contadores, botones magnéticos) están escritos en el estilo de [21st.dev](https://21st.dev).

## Dónde editar

| Qué | Dónde |
|---|---|
| Tu nombre, textos, proyectos, certificados, habilidades | `src/data.ts` |
| Colores y fuentes | `tailwind.config.js` y `src/index.css` |
| Secciones | `src/components/` |
| Certificados en PDF o imagen | `public/certificados/` |
| Imágenes de proyectos | `public/proyectos/` |

Para enlazar un archivo de `public/`, usa la ruta con la base, por ejemplo `/portafolio/certificados/curso.pdf`.

## Correrlo en tu computadora

Necesitas [Node.js](https://nodejs.org) 20 o superior.

```bash
npm install
npm run dev
```

## Publicarlo

1. En GitHub ve a **Settings → Pages** y en **Source** elige **GitHub Actions**.
2. Cada push a `main` compila y publica el sitio con `.github/workflows/deploy.yml`.

Queda en `https://natmf007-crypto.github.io/portafolio/`. Si cambias el nombre del repo, actualiza `base` en `vite.config.ts`.
