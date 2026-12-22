# Portfolio · Nahuel Pedernera Theisen

Portfolio personal de **Nahuel Pedernera Theisen**, Backend Java / Spring Jr. con foco en **análisis de requerimientos y diseño de software**. Incluye mi CV y dos casos de estudio. Estudiante avanzado de Licenciatura en Sistemas de Información (ingreso a 5.º año en 2027), con egreso previsto en 2027 como Analista en Sistemas de Computación.

El sitio presenta dos casos de estudio con el mismo hilo conductor: **problema real → análisis y artefactos (Proceso Unificado, iterativo) → backend Java + Spring → sistema probado**.

## Qué hay en el sitio

| Página | Contenido |
|---|---|
| `/` | Presentación, qué sé hacer y dónde está la evidencia, contacto |
| `/proyectos/maestro-cervecero` | Sistema de gestión de producción para una cervecería artesanal (trabajo final aprobado) |
| `/proyectos/servisoft` | Facturación y cobranzas para servicios periódicos, con reglas de IVA argentinas (proyecto en equipo de 3) |

### Proyectos presentados

- **[Maestro Cervecero](https://github.com/HeikyuDev/MaestroCervecero)**: Java 21, Spring Boot 4.1, Spring Security (seis roles con `@PreAuthorize`), JPA, Thymeleaf, PostgreSQL 16 y 40 migraciones Flyway. Documentado con Proceso Unificado (requerimientos, 137 DSS, DSD, diagrama de clases, casos de prueba) y con los PDF del TF enlazados. CI en GitHub Actions.
- **[Servisoft](https://github.com/HeikyuDev/integrador-poo2-2025)**: Java 17, Spring Boot 3.5, JPA, PostgreSQL y Thymeleaf. Facturación individual y masiva, notas de crédito y pagos parciales. Desarrollo en tres iteraciones con retrospectivas.

Las cifras del sitio salen de la auditoría de ambos repositorios, no de estimaciones.

## Stack del portfolio

- [Astro](https://astro.build) 5, salida estática, sin frameworks de UI en el cliente
- CSS propio con tema claro y oscuro automático (`prefers-color-scheme`)
- JavaScript mínimo e inline: solo para reproducir el video visible y pausar el resto; imágenes con `loading="lazy"`
- Despliegue en [Vercel](https://vercel.com)

## Estructura

```
portfolio/            sitio Astro
  src/pages/          index y ruta dinámica [slug].astro
  src/content.config.ts schema de los proyectos
  src/content/projects/ un .md por proyecto (contenido, imagen, videos y enlaces)
  src/layouts/        layout base (nav con atajo a /#proyectos)
  src/styles/         CSS global
  public/media/       videos de demo y diagramas reales
  public/media/demos/ capturas de portada de cada proyecto
  public/cv/          PDFs del CV (ES para ATS y EN)
cv/                   CV de 1 página A4
  pdf/                CV-Nahuel-Pedernera-Theisen-ES-ATS.pdf (ES, una columna, apto ATS) y -EN.pdf
proyectos/            material fuente de las demos
  ImagenesDemo/       capturas originales usadas como portada
  VideosDemo/         grabaciones originales (.webm)
```

## Agregar un proyecto nuevo

1. Creá `portfolio/src/content/projects/<slug>.md`.
2. Copiá el frontmatter de otro proyecto (`title`, `order`, `description`, `summary`, `lead`, `image`, `imageAlt`, `links`, `demosTitle`, `demosIntro`, `videos`). El schema completo está en `portfolio/src/content.config.ts`.
3. Poné la captura de portada en `portfolio/public/media/demos/` y guardá el original en `proyectos/ImagenesDemo/`.
4. Escribí el cuerpo en Markdown.

La ruta `/proyectos/<slug>`, las tarjetas de la home y el índice se generan solas. La nav solo apunta a `/#proyectos`.

## Ejecutar en local

```bash
cd portfolio
npm install
npm run dev        # http://localhost:4321
npm run build      # genera portfolio/dist
```

Requiere Node 20 o superior.

## Desplegar en Vercel

1. Importá este repositorio en Vercel.
2. **Root Directory:** `portfolio`
3. Framework: Astro · Build command: `npm run build` · Output directory: `dist`.

## CV

Dos versiones en `cv/pdf/`: español en una columna pensado para filtros ATS e inglés en una columna. Son las mismas que sirve el sitio desde `portfolio/public/cv/`.

## Demos en video

Los recorridos del sistema se muestran con videos WebM en `portfolio/public/media/`:

- `mc-gerente-produccion.webm` y `mc-operario-produccion.webm` (Maestro Cervecero)
- `servisoft-demo.webm` (Servisoft)

Se declaran en el frontmatter `videos` de cada proyecto y se reproducen embebidos, en silencio y en loop, activándose al entrar en pantalla. Los originales quedan en `proyectos/VideosDemo/`. Si grabás nuevos, reemplazá el archivo con el mismo nombre.

## Contacto

[github.com/HeikyuDev](https://github.com/HeikyuDev) · [LinkedIn](https://linkedin.com/in/nahuel-pedernera-theisen) · [nahuelpedernera2005@gmail.com](mailto:nahuelpedernera2005@gmail.com)
