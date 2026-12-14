# Página de Laura Caviedes

Sitio hecho con [Astro](https://astro.build) y publicado en Vercel: https://neemanlc.vercel.app

## Trabajar en el computador

```bash
npm install      # solo la primera vez
npm run dev      # abre http://localhost:4321 y se actualiza al guardar
npm run build    # genera la versión final en dist/ (Vercel lo hace solo)
```

## Dónde está cada cosa

| Quiero cambiar…                     | Archivo                                    |
|-------------------------------------|--------------------------------------------|
| Textos del inicio y "Sobre mí"      | `src/pages/index.astro`                    |
| Proyectos                           | `src/data/proyectos.ts`                    |
| Cursos y productos                  | `src/data/productos.ts`                    |
| Lista de artículos del blog         | `src/data/articulos.ts`                    |
| Contenido de un artículo            | `src/articulos/<slug>.html`                |
| Colores, letras y espacios          | `src/styles/global.css` (arriba del todo)  |
| Menú / pie de página / formulario   | `src/components/`                          |
| Fotos e imágenes                    | `public/img/`                              |

## Cambiar una foto

Reemplaza el archivo en `public/img/` por otro **con el mismo nombre**
(`laura-perfil.webp` o `laura-sobre-mi.webp`). Si usas otro nombre o formato
(por ejemplo `.jpg`), cambia también la ruta en `src/pages/index.astro`.

## Publicar un artículo nuevo

1. Crea `src/articulos/mi-articulo.html` con el contenido (sin título; el título va en el paso 2).
2. Agrega sus datos al principio de la lista en `src/data/articulos.ts`.
3. Haz push: la página aparece sola en `/blog/mi-articulo`.

La versión anterior del sitio quedó en `_sitio_anterior/` por si necesitas algo; cuando
confirmes que todo funciona puedes borrar esa carpeta.
