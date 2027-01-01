# Rafael Rivero | Desarrollador de Software

Sitio profesional de Rafael Rivero. Presenta su trayectoria como desarrollador de software y los servicios de desarrollo que puede ofrecer.

## Stack

- Astro
- Tailwind CSS
- TypeScript

## Requisitos

- Node.js 22.23.4 o superior

## Configuración

1. Instala dependencias:

```sh
yarn install
```

2. Copia las variables de entorno:

```sh
cp .env.example .env
```

3. Completa los datos de contacto en `.env`:

- `FULL_NAME_DEVELOPER`
- `NAME_DEVELOPER`
- `USER_LINKEDIN`
- `USER_GITHUB`
- `USER_TELEGRAM`
- `PHONE_NUMBER`
- `EMAIL`

## Scripts

```sh
yarn dev
yarn build
yarn preview
```

El build de producción también necesita Node 22.23.4 o superior en el entorno de despliegue.

El servidor de desarrollo queda disponible en `http://localhost:4321`.

## Despliegue

El sitio es estático y se publica en Cloudflare Workers como assets desde `dist/`. La configuración vive en `wrangler.jsonc`. No hace falta el adapter `@astrojs/cloudflare`.

```sh
yarn build
npx wrangler deploy
```

Las ramas que no son producción usan `npx wrangler preview`. El bloque `previews` en `wrangler.jsonc` puede estar vacío porque el sitio no tiene bindings distintos para preview.

## Tests

La suite corre en local con Yarn:

```sh
yarn test
yarn test:coverage
yarn build
yarn test:html
yarn test:e2e
yarn test:all
```

- `yarn test` ejecuta los tests unitarios con Vitest.
- `yarn test:coverage` exige al menos 90% de cobertura en líneas, statements, funciones y ramas del código JS/TS.
- `yarn test:html` valida el HTML y las cabeceras generadas en `dist/` después de `yarn build`.
- `yarn test:e2e` abre Chromium con Playwright contra `astro preview`.
- `yarn test:all` ejecuta cobertura, build, contratos HTML y E2E.

Los valores dummy de entorno para tests viven en `.env.test`. En CI también se inyectan como variables de entorno.

## Contenido

Los textos, experiencia, proyectos y servicios viven en `src/data/`. Las fotos de contenido viven en `src/assets/` para que Astro las optimice. `public/` queda para SVG, favicon, `robots.txt`, `sitemap.xml` y `_headers`.

Las capturas de los proyectos se preparan en [Shots](https://shots.so/). Esa página envuelve la captura en un marco de navegador o de pantalla, le pone fondo y exporta el mockup. Los archivos resultantes se guardan en `src/assets/projects/` con el prefijo `shots_`, por ejemplo `shots_sirepol.png`.

## Identidad

La web presenta a Rafael como **Desarrollador de Software**. El posicionamiento es híbrido: experiencia laboral y servicios de desarrollo.
