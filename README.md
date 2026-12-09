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

## Pendientes

- Reemplazar el diagrama de arquitectura de Staffly por capturas cuando la app esté terminada.
- Sumar el CV en inglés para la versión `/en` (hoy ambos idiomas descargan el CV en español).
- Agregar `sitemap.xml` y la URL canónica cuando el dominio esté activo.
