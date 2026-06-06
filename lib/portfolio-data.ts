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
      'E-commerce completo con gestión de usuarios, inicio de sesión y precios mayoristas personalizados según el tipo de cliente. Integración de pasarela de pagos, carrito dinámico y panel de administración para productos, stock y ventas.',
    tags: ['Next.js', 'TypeScript', 'SQL Server', 'Stripe'],
    image: '/proyectos/cop-recubrimientos.png',
    mobileImage: '/proyectos/cop-recubrimientos-mobile.png',
    liveUrl: 'https://www.coprecubrimientos.com.ar/',
  },
  {
    id: 'grupo-a',
    index: '02',
    title: 'Grupo A',
    category: 'Landing Page',
    description:
      'Landing page minimalista para una marca de diseño, construcción e instalación, con enfoque en espacios modernos y funcionales.',
    tags: ['Next.js', 'JavaScript', 'Tailwind CSS', 'GSAP'],
    image: '/proyectos/grupo-a.png',
    mobileImage: '/proyectos/grupo-a-mobile.png',
    liveUrl: 'https://grupo-a.netlify.app/',
  },
  {
    id: 'inventario',
    index: '03',
    title: 'Sistema de Gestión de Inventario',
    category: 'Software',
    description:
      'Sistema completo de gestión de inventario con funcionalidades avanzadas: gestión de productos, filtros y búsqueda, importación/exportación CSV y estadísticas en tiempo real.',
    tags: ['Python', 'Flask', 'SQL', 'HTML/CSS'],
    image: '/proyectos/inventario.png',
    liveUrl: 'https://sistema-de-gestion-1-791o.onrender.com/',
  },
  {
    id: 'wentzelpharma',
    index: '04',
    title: 'WentzelPharma',
    category: 'Corporativo',
    description:
      'Sitio web corporativo para empresa farmacéutica con diseño moderno, animaciones fluidas y una experiencia de usuario optimizada.',
    tags: ['Next.js', 'JavaScript', 'Tailwind CSS', 'GSAP'],
    image: '/proyectos/wentzelpharma.png',
    mobileImage: '/proyectos/wentzelpharma-mobile.png',
    liveUrl: 'https://wentzelpharma.com/',
  },
  {
    id: 'haras-chimpay',
    index: '05',
    title: 'Haras Chimpay',
    category: 'Corporativo',
    description:
      'Sitio web corporativo para empresa equina con diseño responsivo, galería de imágenes y sistema de contacto integrado.',
    tags: ['Vue.js', 'Nuxt.js', 'Tailwind CSS', 'Firebase'],
    image: '/proyectos/haras-chimpay.png',
    liveUrl: 'https://haraschimpay.com/',
  },
  {
    id: 'protonature',
    index: '06',
    title: 'Web ProtoNature',
    category: 'E-commerce',
    description:
      'E-commerce completo desarrollado en React con gestión de productos, carrito de compras, pagos integrados y autenticación de usuarios.',
    tags: ['React', 'Next.js', 'TypeScript', 'Stripe'],
    image: '/proyectos/protonature.png',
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
    image: '/proyectos/dashboard.png',
    mobileImage: '/proyectos/dashboard-mobile.png',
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
    image: '/proyectos/clima.png',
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