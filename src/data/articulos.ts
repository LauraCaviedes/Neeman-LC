// Lista de artículos del blog.
// Para publicar uno nuevo:
//   1. Crea el archivo src/articulos/<slug>.html con el contenido del artículo.
//   2. Agrega aquí sus datos. La página aparece sola en /blog/<slug>.
// El orden de esta lista es el orden en el blog (el primero es el más reciente).

export interface Articulo {
  slug: string;
  titulo: string;
  resumen: string;
  fecha?: string;     // formato AAAA-MM-DD (opcional)
  categoria: string;
  imagen: string;
  lectura?: string;
  mathjax?: boolean;  // true si el artículo tiene fórmulas
  analizadorVoz?: boolean; // true si incluye el analizador de voz
}

export const articulos: Articulo[] = [
  {
    slug: 'el-codigo-de-la-realidad',
    titulo: 'El código de la realidad: evolución y aplicaciones de la programación',
    resumen: 'De las tablas de logaritmos calculadas a mano a los lenguajes que hoy mueven la ciencia: un poco de historia y contexto.',
    fecha: '2026-04-21',
    categoria: 'Programación',
    imagen: '/img/article5.webp',
  },
  {
    slug: 'colisiones-cern-atlas',
    titulo: 'Colisiones de partículas en el CERN y su detección en ATLAS',
    resumen: 'Explorando el corazón de la materia y las fuerzas que nos rigen.',
    fecha: '2025-07-01',
    categoria: 'Física de partículas',
    imagen: '/img/article4.webp',
    mathjax: true,
  },
  {
    slug: 'aerodinamica-autos-de-carrera',
    titulo: 'Aerodinámica en los autos de carrera',
    resumen: 'La danza invisible entre el carro y el aire, donde cada detalle cuenta.',
    fecha: '2025-06-28',
    categoria: 'Física aplicada',
    imagen: '/img/article3.webp',
    mathjax: true,
  },
  {
    slug: 'tu-voz',
    titulo: '¿Por qué tu voz suena distinta a la de los demás?',
    resumen: 'Timbre, notas y armónicos. Incluye un analizador para ver el espectro de tu voz en tiempo real.',
    categoria: 'Física y sonido',
    imagen: '/img/article2.webp',
    lectura: '10–12 min',
    mathjax: true,
    analizadorVoz: true,
  },
  {
    slug: 'particulas-fundamentales',
    titulo: '¿Qué son las partículas fundamentales?',
    resumen: 'Un viaje al corazón de la materia: los ladrillos más pequeños de los que está hecho todo.',
    fecha: '2025-06-01',
    categoria: 'Física',
    imagen: '/img/article1.webp',
    mathjax: true,
  },
];

export function formatearFecha(fecha?: string): string {
  if (!fecha) return '';
  const [a, m, d] = fecha.split('-').map(Number);
  return new Date(a, m - 1, d).toLocaleDateString('es-CO', {
    day: 'numeric', month: 'long', year: 'numeric',
  });
}
