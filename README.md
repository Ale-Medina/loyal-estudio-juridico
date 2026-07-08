# LOYAL — Estudio Jurídico

Sitio one-page para LOYAL, estudio jurídico de Santiago del Estero. React + Vite, animado con Framer Motion.

## Cómo correrlo

```bash
npm install
npm run dev       # http://localhost:5173
```

Otros comandos:

```bash
npm run build     # build de producción en dist/
npm run preview   # sirve el build de producción localmente
```

## Estructura

```
src/
  styles/          tokens.css (colores, tipografías) y global.css (reset, utilidades)
  data/            team.js, areas.js, cases.js, stats.js — todo el contenido editable
  utils/           whatsapp.js — arma los links wa.me
  hooks/           useActiveSection (scroll-spy del header), useCountUp (contadores)
  components/
    common/        Button, Icons, FlowingLines, RevealOnScroll, SectionNumber
    layout/        Header, Footer
    sections/      Hero, Stats, Team, Areas, Cases, Brand, Contact
```

Cada sección del one-page es un componente en `src/components/sections/`, en el orden en que
aparecen en `src/App.jsx`.

## Cómo cambiar textos

La mayoría de los textos fijos (títulos, bajadas, descripciones) están directamente en el JSX
de cada sección (`src/components/sections/*.jsx`) — son textos únicos, no repetidos, así que no
se sacaron a un archivo aparte.

Lo que sí es 100% data-driven (para editar sin tocar componentes):

- **Equipo**: `src/data/team.js`
- **Áreas de práctica**: `src/data/areas.js`
- **Casos y resultados**: `src/data/cases.js` (recordá: son ejemplos genéricos, sin nombres
  reales ni resultados garantizados — a revisar/ajustar por el estudio)
- **Estadísticas de la franja dorada**: `src/data/stats.js`

## Cómo reemplazar las fotos de los abogados

Las 6 fotos ya están cargadas en `src/assets/team/` (`luis.jpg`, `antonela.jpg`, `lujan.jpg`,
`narela.jpg`, `sebastian.jpg`, `luciano.jpg`) y optimizadas para web (redimensionadas a 900px de
ancho, comprimidas a JPEG calidad 80 — quedaron entre 13KB y 65KB cada una, muy livianas).
`MemberCard.jsx` las muestra con `object-fit: cover` recortando desde arriba (`object-position:
top center`), para no cortar la cara si la foto es un cuerpo entero. Si a alguien no se le
carga el campo `photo`, la tarjeta cae automáticamente al placeholder con iniciales.

Para reemplazar la foto de alguien:

1. Poné el archivo nuevo en `src/assets/team/` (cualquier formato de imagen sirve).
2. En `src/data/team.js`, actualizá el import correspondiente para que apunte al archivo nuevo:
   ```js
   import fotoLuis from '../assets/team/luis.jpg' // cambiar acá el nombre de archivo
   ```
3. Si la foto es muy pesada (más de ~300KB), conviene optimizarla antes. Con Node y `sharp`:
   ```js
   require('sharp')('original.png').resize({ width: 900 }).jpeg({ quality: 80 }).toFile('luis.jpg')
   ```

## Cómo cambiar un WhatsApp

Editá el campo `whatsapp` de la persona en `src/data/team.js`. Acepta tanto formato
internacional (`+5493855077262`) como local (`3855307368`) — `src/utils/whatsapp.js` lo
normaliza automáticamente para armar el link `wa.me`.

El WhatsApp principal de la sección de Contacto (`src/components/sections/Contact.jsx`) toma
por defecto el número del primer integrante de `team.js`. Para usar un número institucional
propio, cambiá la constante `MAIN_WHATSAPP` en ese archivo.

## Sistema de turnos (a futuro)

No está implementado todavía. El lugar donde se integraría (un widget de Cal.com/Calendly, o
un formulario propio) ya está señalado con un comentario en
`src/components/sections/Contact.jsx`, justo después del botón de WhatsApp.

## Deploy en Vercel

1. Subir el repo a GitHub.
2. En Vercel: "New Project" → importar el repo. Framework preset: **Vite**. No requiere
   variables de entorno.
3. Build command: `npm run build` — Output directory: `dist` (Vercel lo detecta solo).

## Nota sobre SEO

Al ser una SPA sin SSR, el SEO se cubre con meta tags completos y datos estructurados
(`LegalService`) en el `index.html` raíz. Si más adelante se necesita SEO más profundo
(por ejemplo, posicionar contenido que cambie por ruta), habría que migrar a un framework
con SSR/prerender (Astro, Next.js). Para un one-page institucional como este, no hace falta.
