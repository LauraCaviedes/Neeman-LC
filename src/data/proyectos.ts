// Proyectos del portafolio, agrupados por área.
// Para agregar uno, copia un bloque { ... } y cambia los datos.
// "enlace" es opcional: si no lo pones, la tarjeta sale sin botón.
// "destacado: true" hace que aparezca también en la página de inicio.

export interface Proyecto {
  titulo: string;
  descripcion: string;
  rol?: string;
  etiquetas: string[];
  enlace?: string;
  textoEnlace?: string;
  estado?: string;
  destacado?: boolean;
}

export interface Grupo {
  id: string;
  titulo: string;
  intro: string;
  proyectos: Proyecto[];
}

export const grupos: Grupo[] = [
  {
    id: 'fisica',
    titulo: 'Física de partículas en ATLAS',
    intro: 'Mi trabajo en la colaboración ATLAS del CERN, durante el pregrado y la maestría.',
    proyectos: [
      {
        titulo: 'Calibración del NN-JVT tagger',
        descripcion: 'Calibré el NN-JVT tagger para los datos del Run 2 y Run 3 de ATLAS usando eventos Z→μμ. Este algoritmo ayuda a separar los jets que vienen de la colisión principal de los que vienen de colisiones simultáneas (pile-up).',
        rol: 'Trabajo técnico aprobado por la colaboración ATLAS',
        etiquetas: ['ATLAS', 'Calibración', 'Análisis de datos'],
        enlace: 'https://repositorio.unal.edu.co/handle/unal/87562',
        textoEnlace: 'Ver documento',
        destacado: true,
      },
      {
        titulo: 'Calibración del tagger X→bb con eventos Z→bb',
        descripcion: 'Optimicé la selección de eventos para calibrar el tagger X→bb y automaticé parte del framework de análisis.',
        rol: 'Aporte a trabajo colaborativo',
        etiquetas: ['ATLAS', 'Calibración', 'Automatización'],
        enlace: 'https://indico.global/event/8701/contributions/83738/',
        textoEnlace: 'Ver presentación',
      },
      {
        titulo: 'Producción VH→qqbb con machine learning',
        descripcion: 'Comparé modelos de machine learning (BDT y MLP) para mejorar la selección de eventos en el canal VH→qqbb.',
        rol: 'Aporte a trabajo colaborativo',
        etiquetas: ['Machine learning', 'BDT', 'MLP'],
        enlace: 'https://indico.global/event/8704/contributions/83901/attachments/38686/72116/Presentacion%20COMHEP%202022.pdf',
        textoEnlace: 'Ver presentación',
        destacado: true,
      },
      {
        titulo: 'Búsqueda del Higgs en el canal H→μμ',
        descripcion: 'Análisis de ATLAS Open Data para encontrar eventos compatibles con el decaimiento del bosón de Higgs en dos muones.',
        rol: 'Trabajo en equipo',
        etiquetas: ['ATLAS Open Data', 'Python'],
        enlace: 'https://github.com/ljcaviedesb/HiggsToMuMu',
        textoEnlace: 'Ver código',
      },
      {
        titulo: 'Publicaciones científicas',
        descripcion: 'Como miembro de ATLAS soy coautora de artículos sobre el bosón de Higgs, búsquedas de nueva física y pruebas del Modelo Estándar. La colaboración recibió el Breakthrough Prize in Fundamental Physics 2025.',
        etiquetas: ['INSPIRE-HEP', 'Breakthrough Prize 2025'],
        enlace: 'https://inspirehep.net/authors/2771261',
        textoEnlace: 'Ver publicaciones',
      },
    ],
  },
  {
    id: 'desarrollo',
    titulo: 'Desarrollo web y herramientas',
    intro: 'Aplicaciones y herramientas que he construido para resolver problemas concretos.',
    proyectos: [
      {
        titulo: 'Aplicación para un evento de Hyrox',
        descripcion: 'Aplicación web que desarrollé para un evento de Hyrox. El código es privado y la aplicación ya cerró; pronto agregaré capturas y detalles del proyecto.',
        etiquetas: ['Desarrollo web'],
        destacado: true,
      },
      {
        titulo: 'Convertidor de BibTeX a normas APA 7.ª edición',
        descripcion: 'Herramienta que convierte archivos BibTeX en citas y referencias con formato APA. La desarrollé con ayuda de Google AI Studio.',
        etiquetas: ['JavaScript', 'LaTeX'],
        estado: 'Próximamente',
      },
      {
        titulo: 'Simulador de espectrómetro de masas',
        descripcion: 'Simulación interactiva para ver cómo se separan los iones según su relación masa/carga.',
        etiquetas: ['Simulación', 'Educación'],
        estado: 'Próximamente',
      },
      {
        titulo: 'Simulador de colisiones de partículas',
        descripcion: 'Simulación interactiva de colisiones subatómicas para explorar lo que se ve en los experimentos del LHC.',
        etiquetas: ['Simulación', 'Educación'],
        estado: 'Próximamente',
      },
    ],
  },
  {
    id: 'simulaciones',
    titulo: 'Simulación y ciencia aplicada',
    intro: 'Proyectos de la carrera en los que usé la física para entender problemas del mundo real.',
    proyectos: [
      {
        titulo: 'Contaminación del aire en Bogotá',
        descripcion: 'Simulación de la dispersión de contaminantes atmosféricos en la ciudad para ubicar las zonas más críticas.',
        rol: 'Trabajo en equipo',
        etiquetas: ['Simulación', 'Python'],
        enlace: 'https://github.com/ljcaviedesb/DistribucionContaminacionAireBogota',
        textoEnlace: 'Ver código',
      },
      {
        titulo: 'Reconocimiento facial con cámaras infrarrojas',
        descripcion: 'Análisis de técnicas de correlación para reconocer rostros con poca luz a partir de imágenes térmicas.',
        rol: 'Trabajo en equipo',
        etiquetas: ['Procesamiento de imágenes'],
        enlace: 'https://github.com/ljcaviedesb/Imagenes-Termicas',
        textoEnlace: 'Ver código',
      },
      {
        titulo: 'Viento solar y campo magnético terrestre',
        descripcion: 'Modelado de las trayectorias de partículas cargadas del viento solar al interactuar con el campo magnético de la Tierra.',
        rol: 'Trabajo en equipo',
        etiquetas: ['Simulación'],
      },
    ],
  },
];
