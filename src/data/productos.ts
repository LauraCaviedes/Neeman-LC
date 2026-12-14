// Productos y cursos. Cambia "disponible" a true cuando abras un curso
// y pon su link de Hotmart en "enlaceCompra".

export interface Producto {
  id: string;
  titulo: string;
  imagen: string;
  resumen: string;
  datos?: string[];
  detalle: string[];
  incluye?: string[];
  nota?: string;
  disponible: boolean;
  enlaceCompra?: string;
}

export const productos: Producto[] = [
  {
    id: 'plan-de-lectura',
    titulo: 'Planeador de lectura',
    imagen: '/img/plan-de-lectura.webp',
    resumen: 'Una plantilla en Google Sheets para planear, registrar y sostener tus hábitos de lectura.',
    datos: ['Google Sheets', 'Uso en computador'],
    detalle: [
      'Escribes el libro que vas a leer y en cuántos días quieres terminarlo. Con un clic la plantilla arma tu plan diario.',
      'Vas marcando tu avance, ves tu progreso en gráficos y cada libro terminado queda guardado en tu biblioteca visual.',
      'Sirve para lectores constantes, estudiantes y clubes de lectura.',
    ],
    incluye: [
      'Plan de lectura diario generado automáticamente',
      'Casillas para marcar el progreso',
      'Gráficos de avance en tiempo real',
      'Biblioteca con los libros que has leído',
    ],
    nota: 'Funciona en Google Sheets desde el computador y necesita que aceptes unos permisos para activar las funciones automáticas. No funciona en celular.',
    disponible: true,
    enlaceCompra: 'https://pay.hotmart.com/R99534261D?bid=1748386248320',
  },
  {
    id: 'python-10-14',
    titulo: 'Videojuegos con Python · 10 a 14 años',
    imagen: '/img/curso-python-10-14.webp',
    resumen: 'Un curso virtual para que niños y niñas aprendan a programar creando sus propios videojuegos.',
    datos: ['Virtual', '3 semanas', '5 clases por semana', 'Sin experiencia previa'],
    detalle: [
      'Aprenden Python desde cero, paso a paso y con proyectos que dan ganas de terminar.',
      'Al final del curso cada estudiante tiene un videojuego hecho por él o ella.',
    ],
    incluye: [
      'Mover personajes con el teclado',
      'Obstáculos, vidas y poderes',
      'Sonidos, música y récords',
      'Un juego completo con niveles y pantallas',
    ],
    disponible: false,
  },
  {
    id: 'python-15-18',
    titulo: 'Videojuegos con Python · 15 a 18 años',
    imagen: '/img/curso-python-15-18.webp',
    resumen: 'Un curso virtual con proyectos más retadores para adolescentes que quieren crear sus propios juegos.',
    datos: ['Virtual', '3 semanas', '5 clases por semana', 'Sin experiencia previa'],
    detalle: [
      'Aprenden Python desde cero con proyectos que suben de nivel cada semana.',
      'La última semana se dedica a un proyecto final: un videojuego propio.',
    ],
    incluye: [
      'Sprites controlados con el teclado',
      'Enemigos, obstáculos, vidas y poderes',
      'Sonidos, música y récords',
      'Un juego completo con niveles y pantallas',
    ],
    disponible: false,
  },
];
