// ===========================================
// PORTFOLIO DATA CONFIGURATION
// ===========================================
// Cambia las URLs de las imágenes y textos aquí
// para actualizar fácilmente todo el portafolio
// ===========================================

export const personalInfo = {
  name: "Anabel Liriano Encarnación",
  title: "Estudiante de Arquitectura",
  email: "anabel0370@gmail.com",
  phone: "809 873 9332",
  location: "República Dominicana",
  university: "PUCMM",
}

export const heroImages = {
  main: "/images/imagen1.jpeg",
  alt: "Arquitectura urbana nocturna - One World Trade Center",
}

export const biographyData = {
  image: "/images/icon4.png",
  paragraphs: [
    "Mi nombre es Anabel Liriano Encarnación, estudiante de Arquitectura en la Pontificia Universidad Católica Madre y Maestra (PUCMM), una estudiante en formación, con un fuerte interés en el desarrollo creativo y técnico.",
    "Destaco en áreas como el dibujo y la pintura, habilidades que me permiten comunicar ideas de manera visual, precisa y expresiva. Mi enfoque combina sensibilidad artística con atención al detalle, buscando siempre soluciones claras y bien estructuradas.",
    "Además, cuento con estudios y habilidades en medicina, auxiliar de enfermería, desarrollo de páginas web, informática avanzada y formación como técnico en ciberseguridad, lo que me ha permitido adquirir una base sólida en tecnología, análisis y resolución de problemas.",
  ],
  tags: ["Arquitectura", "Dibujo", "Pintura", "Diseño Web", "Tecnología"],
}

export const worksData = [
  {
    id: 1,
    title: "Dibujo Arquitectónico - Coliseo",
    category: "Ilustración",
    image: "/images/retrato3.jpg",
    description: "Representación detallada del Coliseo Romano, explorando la arquitectura clásica.",
  },
  {
    id: 2,
    title: "Torres de Cristal",
    category: "Fotografía Urbana",
    image: "/images/4058c74a-31b8-4a2c-8640.jpeg",
    description: "Estudio de torres de cristal y su reflejo en el entorno urbano contemporáneo.",
  },
  {
    id: 3,
    title: "Times Square Nocturno",
    category: "Fotografía Urbana",
    image: "/images/7caa4f94-4f75-47b0-a976.jpeg",
    description: "La energía y el movimiento de la metrópolis capturados en la noche.",
  },
  {
    id: 4,
    title: "Diseño Creativo - Stitch",
    category: "Ilustración",
    image: "/images/retrato1.png",
    description: "Trabajo creativo con personajes animados y composición visual.",
  },
  {
    id: 5,
    title: "Costa Caribeña",
    category: "Fotografía de Paisaje",
    image: "/images/44eb9670-50b3-48c8-8519.jpeg",
    description: "Exploración visual de la línea costera dominicana.",
  },
  {
    id: 6,
    title: "Conchas Marinas",
    category: "Fotografía",
    image: "/images/538a0831-5267-4d17-aef0.jpeg",
    description: "Detalles de conchas marinas sobre madera, una oda a las formas orgánicas.",
  },
]

export const experienceData = [
  {
    period: "2024 - 2025",
    title: "Asistente Fotográfica",
    organization: "Lesky Studio",
    description: "Apoyo en sesiones fotográficas profesionales, edición y postproducción de imágenes.",
  },
]

export const educationData = [
  {
    field: "Técnico en Desarrollo Web y Ciberseguridad",
    institution: "Belisario Peguero Guerrero P.N",
    period: "2015 - 2019",
  },
  {
    field: "Medicina",
    institution: "PUCMM",
    period: "2020 - 2025",
  },
  {
    field: "Arquitectura",
    institution: "PUCMM",
    period: "Actualidad",
  },
]

export const contactImages = {
  main: "/images/retrato2.jpg",
}

// ===========================================
// CONFIGURACIÓN DE MÚSICA - PLAYLIST DE YOUTUBE
// ===========================================
// Ejemplos de formatos válidos:
// - https://www.youtube.com/playlist?list=PLrAXtmErZgOeiKm4sgNOknGvNjby9efdf
// - https://youtube.com/playlist?list=PLrAXtmErZgOeiKm4sgNOknGvNjby9efdf
// - https://www.youtube.com/watch?v=VIDEO_ID&list=PLrAXtmErZgOeiKm4sgNOknGvNjby9efdf
// ===========================================

export const youtubePlaylistUrl = "https://www.youtube.com/playlist?list=PLxA687tYuMWjMdYun6O5eoANl8PWZq1nj"

// Configuración adicional del reproductor
export const musicPlayerConfig = {
  autoplay: true, // true = empieza a sonar automáticamente al cargar la página
  shuffle: false, // true = reproducción aleatoria
  startMuted: false, // false = empieza silenciado
}
