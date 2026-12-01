# Portafolio

Sitio personal animado con proyectos y certificados. Hecho con **React, TypeScript, Tailwind CSS y Framer Motion**, y publicado en GitHub Pages.

Diseño oscuro de casa de lujo: tipografía geométrica Jost en mayúsculas espaciadas, acentos dorado, rubí, esmeralda y zafiro, y muchas animaciones con Framer Motion (letras que se revelan, cintas que reaccionan al scroll, collage con parallax, visor de imágenes y de PDF).

## Dónde editar

| Qué | Dónde |
|---|---|
| Tu nombre, textos, proyectos, certificados, habilidades | `src/data.ts` |
| Colores y fuentes | `tailwind.config.js` (paleta `night`, `bone`, `gold`…) y `src/index.css` |
| Secciones | `src/components/` |
| Imágenes de certificados | `public/certificados/` (se enlazan desde `src/data.ts`) |
| Capturas y PDF de proyectos | `public/proyectos/` (se enlazan desde `src/data.ts`) |

En `src/data.ts` las rutas de `public/` van sin barra inicial, por ejemplo `certificados/curso.jpg`.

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
