export type Project = {
  id: string
  index: string
  title: string
  category: string
  description: string
  tags: string[]
  image: string
  mobileImage?: string
  liveUrl?: string
  codeUrl?: string
}

export const projects: Project[] = [
  {
    id: 'cop-recubrimientos',
    index: '01',
    title: 'Cop Recubrimientos',
    category: 'E-commerce',
    description:
      'E-commerce a medida para una empresa de recubrimientos industriales. Incluye sistema de precios mayoristas por tipo de cliente, carrito dinámico, pasarela de pagos con Stripe y panel de administración para gestionar productos, stock y ventas en tiempo real.',
    tags: ['Next.js', 'TypeScript', 'SQL Server', 'Stripe'],
    image: '/proyectos/cop-recubrimientos-mockup.png',
    liveUrl: 'https://www.coprecubrimientos.com.ar/',
  },
  {
    id: 'grupo-a',
    index: '02',
    title: 'Grupo A',
    category: 'Landing Page',
    description:
      'Landing page para una empresa de diseño, construcción e instalación de espacios. Diseño minimalista con animaciones fluidas en GSAP, enfocado en transmitir modernidad y generar consultas de nuevos clientes.',
    tags: ['Next.js', 'JavaScript', 'Tailwind CSS', 'GSAP'],
    image: '/proyectos/grupo-a-mockup.png',
    liveUrl: 'https://grupo-a.netlify.app/',
  },
  {
    id: 'inventario',
    index: '03',
    title: 'Sistema de Gestión de Inventario',
    category: 'Software',
    description:
      'Sistema web de gestión de inventario desarrollado para uso empresarial. Permite administrar productos con filtros avanzados, búsqueda en tiempo real, importación y exportación CSV, y un dashboard de estadísticas para tomar decisiones rápidas.',
    tags: ['Python', 'Flask', 'SQL', 'HTML/CSS'],
    image: '/proyectos/inventario-mockup.png',
    liveUrl: 'https://sistema-de-gestion-1-791o.onrender.com/',
  },
  {
    id: 'wentzelpharma',
    index: '04',
    title: 'WentzelPharma',
    category: 'Corporativo',
    description:
      'Sitio corporativo para empresa farmacéutica. El desafío era transmitir confianza y profesionalismo: se logró con un diseño limpio, animaciones GSAP cuidadas y una arquitectura de contenido pensada para captar clientes del sector salud.',
    tags: ['Next.js', 'JavaScript', 'Tailwind CSS', 'GSAP'],
    image: '/proyectos/wentzelpharma-mockup.png',
    liveUrl: 'https://wentzelpharma.com/',
  },
  {
    id: 'haras-chimpay',
    index: '05',
    title: 'Haras Chimpay',
    category: 'Corporativo',
    description:
      'Sitio para un haras de Chimpay con galería de caballos, información institucional y sistema de contacto integrado. Desarrollado en Nuxt.js con Firebase para gestión de contenido, completamente responsivo y optimizado para mobile.',
    tags: ['Vue.js', 'Nuxt.js', 'Tailwind CSS', 'Firebase'],
    image: '/proyectos/haras-chimpay-mockup.png',
    liveUrl: 'https://haraschimpay.com/',
  },
  {
    id: 'protonature',
    index: '06',
    title: 'Web ProtoNature',
    category: 'E-commerce',
    description:
      'E-commerce completo para una marca de suplementos naturales. Incluye catálogo de productos, carrito de compras, integración con Stripe y autenticación de usuarios. Diseño orientado a conversión con foco en la experiencia de compra.',
    tags: ['React', 'Next.js', 'TypeScript', 'Stripe'],
    image: '/proyectos/protonature-mockup.png',
    liveUrl: 'https://protonature.com/',
  },
  {
    id: 'dashboard',
    index: '07',
    title: 'Dashboard Administrativo',
    category: 'Aplicación',
    description:
      'Dashboard completo con sistema de autenticación, gráficos interactivos y gestión de datos en tiempo real para administración empresarial.',
    tags: ['React', 'Node.js', 'MongoDB', 'Chart.js'],
    image: '/proyectos/dashboard-mockup.png',
    liveUrl: 'https://dashboard-three-sooty-78.vercel.app/dashboard',
  },
  {
    id: 'clima',
    index: '08',
    title: 'Aplicación del Clima',
    category: 'Aplicación',
    description:
      'Aplicación meteorológica que permite consultar el pronóstico en tiempo real de cualquier ciudad del mundo con una interfaz limpia y fácil de usar.',
    tags: ['React', 'JavaScript', 'API Integration', 'CSS3'],
    image: '/proyectos/clima-mockup.png',
    liveUrl: 'https://widget-puce-nu.vercel.app/',
  },
]

export type Service = {
  title: string
  description: string
}

export const services: Service[] = [
  {
    title: 'Prototipado y Diseño',
    description:
      'Creación de prototipos y diseños UI/UX profesionales. Planificación completa de la estructura y experiencia antes del desarrollo.',
  },
  {
    title: 'Desarrollo Frontend',
    description:
      'Interfaces modernas y responsivas con React, Vue.js, Angular y Next.js. Código limpio, optimizado y escalable.',
  },
  {
    title: 'Desarrollo Backend',
    description:
      'APIs robustas y bases de datos con .NET/C#, Node.js, Python y SQL Server. Arquitectura escalable y segura.',
  },
  {
    title: 'Dominio y Hosting',
    description:
      'Configuración completa de dominio, hosting y despliegue. Gestión de DNS, SSL y optimización del rendimiento.',
  },
  {
    title: 'Optimización y SEO',
    description:
      'Optimización de rendimiento, velocidad de carga y posicionamiento SEO. Mejora continua de la visibilidad.',
  },
  {
    title: 'Mantenimiento y Soporte',
    description:
      'Soporte técnico continuo, actualizaciones de seguridad, backups y monitoreo. Tu sitio siempre al 100%.',
  },
]

export const tools: string[] = [
  'React',
  'Vue.js',
  'Angular',
  'Next.js',
  'JavaScript',
  'TypeScript',
  'HTML5',
  'Tailwind CSS',
  '.NET / C#',
  'Node.js',
  'Python',
  'PHP',
  'SQL Server',
  'MySQL',
  'MongoDB',
  'Git',
  'Docker',
  'AWS',
  'Figma',
  'Firebase',
]