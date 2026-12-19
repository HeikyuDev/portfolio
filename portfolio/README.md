# Portfolio (Astro → Vercel)

```bash
npm install
npm run dev      # desarrollo
npm run build    # genera dist/
```

## Publicar en Vercel
1. Subí el repo a GitHub.
2. En Vercel: Add New → Project → importá el repo.
3. **Root Directory:** `portfolio` · Framework: Astro · Build: `npm run build` · Output: `dist`.
4. Los CV ya están en `public/cv/` (ES para ATS y EN).

## Agregar un proyecto
Creá `src/content/projects/<slug>.md` con el frontmatter de otro proyecto (incluida la captura `image` en `public/media/demos/`) y el cuerpo en Markdown; la ruta, la tarjeta de la home y el índice se generan solos.

## Demos
Las capturas de portada van en `public/media/demos/` (originales en `../proyectos/ImagenesDemo/`) y los videos WebM en `public/media/` (`mc-gerente-produccion.webm`, `mc-operario-produccion.webm` y `servisoft-demo.webm`).
