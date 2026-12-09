# Portfolio · Bautista Chamorro

Sitio personal de Bautista Chamorro, desarrollador full stack. Bilingüe (español en `/`, inglés en `/en`), hecho con Angular 22 y publicado como sitio estático.

## Stack

- **Angular 22** con componentes standalone, signals y control flow (`@if`, `@for`).
- **CSS propio** con variables (paleta "Brasa"), sin librerías de UI.
- **Fuentes autoalojadas** con Fontsource (Inter, Space Grotesk y JetBrains Mono).
- **Animación de aparición al scrollear** con `IntersectionObserver` (directiva `appReveal`). Respeta la preferencia de movimiento reducido del sistema.

## Estructura

```
src/app/
├── i18n/content.ts         Todos los textos en español e inglés, y los datos de contacto
├── pages/home/             Página principal: arma las secciones y actualiza título, idioma y meta tags
├── components/             Una carpeta por sección (header, hero, about, stack, journey, projects, services, contact)
└── shared/                 Íconos y la directiva de animación
public/
├── cv/                     CV en PDF (lo descarga el botón de contacto)
├── projects/staffly/       Capturas de Staffly en WebP (1280 y 2560 px de ancho, y la de celular)
├── favicon.svg
└── robots.txt
```

Para cambiar un texto, editá `src/app/i18n/content.ts`: cada idioma tiene su objeto (`ES` y `EN`) con la misma forma, así que TypeScript te avisa si te olvidás de traducir algo.

## Desarrollo local

Requiere Node 22 (está fijado en `.node-version`).

```bash
npm install
npm start          # http://localhost:4200
npm run build      # genera dist/portfolio/browser
```

## Publicar en Cloudflare Pages

1. Subí este proyecto a un repositorio de GitHub.
2. En Cloudflare: **Workers & Pages → Create → Pages → Connect to Git** y elegí el repositorio.
3. Configuración del build:
   - **Framework preset:** Angular
   - **Build command:** `npm run build`
   - **Build output directory:** `dist/portfolio/browser`
4. En el proyecto, **Custom domains → Set up a domain** y agregá el dominio. Si el dominio está en la misma cuenta de Cloudflare, el DNS y el HTTPS se configuran solos.

Cada push a `main` vuelve a publicar el sitio. Como el proyecto no tiene un `404.html`, Cloudflare Pages lo trata como una aplicación de una sola página y la ruta `/en` funciona sin configuración extra.

## Actualizar el material de Staffly

Las capturas y los textos del recorrido de Staffly salen de una carpeta `staffly-export/` que genera el proyecto de Staffly (`manifest.json`, `RESUMEN.md` y `screenshots/`). Es material en bruto: no se sube al repo (está en `.gitignore`) y lo que se publica va procesado a `public/projects/staffly/`.

Para actualizarlo:

1. Copiá el `staffly-export/` nuevo junto a este proyecto o en su raíz.
2. **Imágenes:** convertí cada captura a WebP (calidad ~80) con una herramienta de un solo uso, como `sharp` o `cwebp`, sin agregarla como dependencia.
   - Escritorio: recortá los 112 px de arriba (la barra superior vacía de la app) y generá `{id}-1280.webp` y `{id}-2560.webp`.
   - Celular: `{id}-mobile.webp` de 780 px de ancho.
   - Objetivo de peso: menos de 200 KB la de 1280 y menos de 450 KB la de 2560.
3. **Textos:** pasá los títulos, descripciones y `alt` del manifest a `projects.showcase.screens` en `src/app/i18n/content.ts`, en `ES` y `EN`, con el `width` y `height` reales de cada imagen. Si cambian el stack o los módulos, actualizá `tech` y `diagram`.
4. Si hay URL de demo, completá `projects.demo.url` y aparece el botón "Probar demo".

## Pendientes

- Completar `projects.demo.url` cuando la demo de Staffly esté publicada.
- Sumar el CV en inglés para la versión `/en` (hoy ambos idiomas descargan el CV en español).
- Agregar `sitemap.xml` y la URL canónica cuando el dominio esté activo.
