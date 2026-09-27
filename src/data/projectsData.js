export const projectsData = [
  {
    id: 1,
    name: "Edificaciones Históricas",
    tagline: "Patrimonio cultural de Arequipa al alcance de la mano",
    shortDesc: "Explora y geolocaliza el patrimonio arquitectónico y cultural de Arequipa con mapas interactivos y persistencia local.",
    fullDesc: "Aplicación móvil Android nativa desarrollada para la puesta en valor y exploración del patrimonio histórico de Arequipa. Presenta información cultural detallada, reseñas históricas, coordenadas georreferenciadas con Google Maps y almacenamiento local en SQLite mediante Room para acceso continuo.",
    category: "Completo",
    categoryLabel: "Proyecto Grupal",
    tech: ["Java", "Android"],
    techList: ["Java", "Android SDK", "Google Maps API", "Room Database", "Material Components", "XML UI"],
    arch: "Activities + Fragments (Patrón Clásico Android)",
    archDesc: "Estructura modular basada en Activities principales y Fragments desacoplados para navegación fluida. Implementa persistencia local con Room DB y comunicación asíncrona para la carga fluida de marcadores sobre Google Maps.",
    features: [
      "Mapa interactivo con Google Maps API y marcadores dinámicos georreferenciados",
      "Catálogo categorizado de monumentos y casonas coloniales con fotos en alta resolución",
      "Ficha técnica con historia, año de construcción y valor patrimonial de cada edificación",
      "Búsqueda por nombre y filtrado por cercanía geográfica",
      "Persistencia de datos sin conexión a internet mediante Room SQLite Database"
    ],
    highlights: ["Google Maps SDK", "Room DB Offline", "Arequipa Heritage"],
    images: [
      "/img/edif_1.jpeg",
      "/img/edif_2.jpeg",
      "/img/edif_3.jpeg",
      "/img/edif_4.jpeg",
      "/img/edif_5.jpeg",
      "/img/edif_6.jpeg"
    ],
    icon: "/img/edif_1.jpeg",
    accentColor: "#D97706",
    badgeColor: "amber",
    heroGrad: "linear-gradient(135deg, rgba(245, 158, 11, 0.15) 0%, rgba(217, 119, 6, 0.3) 100%)",
    platform: "Android (Nativo)",
    status: "Finalizado"
  },
  {
    id: 2,
    name: "Panic Shield 2.0",
    tagline: "Sistema de emergencia y alerta ciudadana con hardware BLE y GPS",
    shortDesc: "Alerta de pánico multicanal en tiempo real ante situaciones de peligro usando BLE, geolocalización y sincronización Supabase.",
    fullDesc: "PanicShield 2.0 es una solución integral de seguridad ciudadana que permite enviar alertas de emergencia inmediatas. Se comunica con pulsadores físicos mediante Bluetooth Low Energy (BLE) y emite notificaciones por SMS de contingencia y sincronización a la nube con Supabase, compartiendo la ubicación en tiempo real con contactos de confianza y cuadrantes de emergencia.",
    category: "Completo",
    categoryLabel: "Proyecto Grupal",
    tech: ["Kotlin", "Supabase"],
    techList: ["Kotlin", "Jetpack Compose", "Hilt (DI)", "Supabase Client", "Bluetooth Low Energy (BLE)", "Fused Location Provider", "Coroutines & Flow"],
    arch: "MVVM + Clean Architecture",
    archDesc: "Arquitectura desacoplada en tres capas (Presentation con Jetpack Compose declarativo, Domain con UseCases aislados, Data con repositorios e inyección de dependencias con Hilt). Flujo reactivo con StateFlow y manejo de estados asíncronos.",
    features: [
      "Disparo de alerta rápida mediante botón físico por Bluetooth Low Energy (BLE)",
      "Transmisión de coordenadas GPS precisas con Fused Location Provider",
      "Envío automático de SMS de socorro ante pérdida de conexión a datos móviles",
      "Backend reactivo en Supabase con historial de incidentes y canal en tiempo real",
      "Interfaz moderna y accesible construida 100% en Jetpack Compose"
    ],
    highlights: ["Bluetooth BLE", "Jetpack Compose", "Clean Architecture", "Supabase Realtime"],
    images: [
      "/img/panic_1.jpg",
      "/img/panic_2.jpg",
      "/img/panic_3.jpg",
      "/img/panic_4.jpg",
      "/img/panic_5.jpg",
      "/img/panic_6.jpg",
      "/img/panic_7.jpg"
    ],
    icon: "/img/panic_1.jpg",
    accentColor: "#EF4444",
    badgeColor: "rose",
    heroGrad: "linear-gradient(135deg, rgba(239, 68, 68, 0.15) 0%, rgba(185, 28, 28, 0.3) 100%)",
    platform: "Android (Nativo)",
    status: "Finalizado"
  },
  {
    id: 3,
    name: "Drive Safe IoT",
    tagline: "Telemetría de conducción responsable con sensores IoT y MQTT",
    shortDesc: "Monitoreo telemático inteligente que detecta maniobras de riesgo y frenazos bruscos con sincronización en la nube.",
    fullDesc: "DriveSafe es un sistema telemático móvil conectado a sensores inerciales IoT que analiza patrones de manejo vehicular. Detecta frenadas intempestivas, aceleraciones peligrosas y giros bruscos, graficando rutas en mapas interactivos y sincronizando la telemetría en tiempo real con Firebase y brokers MQTT.",
    category: "Completo",
    categoryLabel: "Proyecto Grupal",
    tech: ["Flutter", "Firebase", "MQTT"],
    techList: ["Flutter", "Dart", "Firebase Realtime DB", "Mapbox Maps SDK", "MQTT Protocol", "Bloc State Management", "Clean Architecture"],
    arch: "Clean Architecture en 3 Capas (Presentation, Domain, Data)",
    archDesc: "Separación estricta de responsabilidades con BLoC para la gestión del flujo de estados. La capa de datos implementa data sources para MQTT y Firebase, permitiendo una telemetría resiliente y altamente desacoplada de la interfaz.",
    features: [
      "Detección y clasificación de maniobras temerarias (frenazos, giros y aceleraciones)",
      "Integración de Mapbox con renderizado vectorial de rutas y puntos críticos de manejo",
      "Comunicación bidireccional ultraligera con sensores de cabina vía MQTT",
      "Almacenamiento y estadísticas históricas de seguridad vial en Firebase",
      "Puntuación (score) de conducción segura para incentivar hábitos prudentes"
    ],
    highlights: ["MQTT IoT", "Clean 3-Layers", "Mapbox SDK", "BLoC Pattern"],
    images: [
      "/img/drive_1.jpeg",
      "/img/drive_2.jpeg",
      "/img/drive_3.jpeg",
      "/img/drive_4.jpeg"
    ],
    icon: "/img/drive_1.jpeg",
    accentColor: "#3B82F6",
    badgeColor: "sky",
    heroGrad: "linear-gradient(135deg, rgba(59, 130, 246, 0.15) 0%, rgba(37, 99, 235, 0.3) 100%)",
    platform: "Cross-Platform (Flutter)",
    status: "Finalizado"
  },
  {
    id: 4,
    name: "UNSA Credit System",
    tagline: "Gamificación del mérito estudiantil y crédito social universitario",
    shortDesc: "Plataforma de incentivo a la conducta estudiantil con rankings en vivo, tienda de beneficios y dashboard analítico.",
    fullDesc: "Diseñada para la comunidad estudiantil de la Universidad Nacional de San Agustín (UNSA), esta aplicación promueve las conductas cívicas, académicas y extracurriculares ejemplares. A través de un sistema de puntaje transparente, ofrece visualización en gráficos de radar, canje de recompensas y escalafón universitario.",
    category: "Completo",
    categoryLabel: "Proyecto Grupal",
    tech: ["Flutter", "Firebase"],
    techList: ["Flutter", "Firebase Firestore", "Firebase Auth", "Material Design 3", "FL Chart (Radar Graphs)", "Provider"],
    arch: "Arquitectura Modular por Capas + Provider",
    archDesc: "Arquitectura modular estructurada por dominios de negocio (Autenticación, Puntuación, Recompensas y Ranking). Utiliza Firebase Firestore como backend Serverless reactivo con sincronización instantánea.",
    features: [
      "Dashboard dinámico con gráfico de radar analizando dimensiones de conducta",
      "Tienda de recompensas para canje de créditos por beneficios universitarios",
      "Tabla de clasificación (Leaderboard) con ranking por facultades y escuelas",
      "Autenticación segura institucional y registro de méritos con auditoría",
      "Diseño adaptable con Material You (Material 3) y soporte tema dinámico"
    ],
    highlights: ["Radar Charts", "Material 3", "Firestore Serverless", "Gamification"],
    images: [
      "/img/unsa_1.png",
      "/img/unsa_2.png",
      "/img/unsa_3.png",
      "/img/unsa_4.png"
    ],
    icon: "/img/unsa_1.png",
    accentColor: "#10B981",
    badgeColor: "emerald",
    heroGrad: "linear-gradient(135deg, rgba(16, 185, 129, 0.15) 0%, rgba(5, 150, 105, 0.3) 100%)",
    platform: "Cross-Platform (Flutter)",
    status: "Finalizado"
  },
  {
    id: 5,
    name: "Chat IoT con MQTT",
    tagline: "Mensajería en tiempo real ultraliviana para entornos de baja conectividad",
    shortDesc: "Aplicación de mensajería instantánea basada en el protocolo pub/sub MQTT sobre broker HiveMQ con mínimo consumo de ancho de banda.",
    fullDesc: "Desarrollo Android enfocado en la eficiencia de transmisión de datos. Utiliza MQTT (Message Queuing Telemetry Transport) como alternativa de altísimo rendimiento a WebSockets y HTTP tradicional, permitiendo una comunicación bidireccional instantánea ideal para zonas con conectividad celular inestable o limitada.",
    category: "Individual",
    categoryLabel: "Proyecto Individual",
    tech: ["Kotlin", "MQTT"],
    techList: ["Kotlin", "Eclipse Paho MQTT Client", "HiveMQ Cloud Broker", "Android Services", "Coroutines"],
    arch: "Cliente-Broker (Patrón Publicador / Suscriptor)",
    archDesc: "Arquitectura pub/sub desacoplada. El cliente móvil se conecta a un broker MQTT remoto gestionando suscripciones dinámicas a tópicos por sala de chat y manejando reconexión automática en segundo plano con Service persistente.",
    features: [
      "Conexión con cifrado TLS al broker en la nube HiveMQ",
      "Suscripción y publicación dinámica en tópicos y salas privadas",
      "Garantía de entrega de mensajes mediante niveles de calidad de servicio (QoS)",
      "Monitoreo de estado de presencia con mensajes Last Will and Testament (LWT)",
      "Consumo de batería y datos móviles significativamente menor que protocolos REST"
    ],
    highlights: ["MQTT Pub/Sub", "HiveMQ Cloud", "Ultra-low Bandwidth", "Background Service"],
    images: [
      "/img/chat_1.jpeg",
      "/img/chat_2.jpg"
    ],
    icon: "/img/chat_1.jpeg",
    accentColor: "#6366F1",
    badgeColor: "indigo",
    heroGrad: "linear-gradient(135deg, rgba(99, 102, 241, 0.15) 0%, rgba(79, 70, 229, 0.3) 100%)",
    platform: "Android (Nativo)",
    status: "Finalizado"
  },
  {
    id: 6,
    name: "SumaqTec POS",
    tagline: "Punto de venta móvil con arquitectura offline-first y sincronización",
    shortDesc: "Punto de venta y control de inventario con lector de códigos de barras, persistencia Room y sincronización diferida con Supabase.",
    fullDesc: "Solución de facturación e inventario para micro y pequeñas empresas. Su diseño 'Offline-First' garantiza que los comerciantes puedan registrar transacciones y cobros aún sin acceso a internet; al recuperar conectividad, WorkManager sincroniza de manera transparente y atómica todos los registros con la base de datos Supabase en la nube.",
    category: "Individual",
    categoryLabel: "Proyecto Individual",
    tech: ["Kotlin", "Supabase"],
    techList: ["Kotlin", "Jetpack Compose", "Room DB (SQLite)", "Supabase", "Android WorkManager", "CameraX / ML Kit (Barcode Scanner)"],
    arch: "MVVM + Clean Architecture + NetworkBoundResource (Offline-First)",
    archDesc: "Patrón Single Source of Truth (SSOT). La interfaz solo observa la base de datos local Room. Las peticiones a la nube se procesan en background y las sincronizaciones pendientes se encolan con WorkManager para garantizar tolerancia a fallos.",
    features: [
      "Escaneo rápido de códigos de barras con cámara usando ML Kit",
      "Gestión de catálogo de productos, existencias y precios con soporte offline total",
      "Emisión y registro de órdenes de venta con cálculo automático de totales",
      "Sincronización en segundo plano con Supabase mediante tareas diferidas de WorkManager",
      "Reportes de rendimiento comercial y control de stock crítico"
    ],
    highlights: ["Offline-First", "Barcode Scanner", "WorkManager Sync", "Room SSOT"],
    images: [
      "/img/sumaq_1.jpeg",
      "/img/sumaq_2.jpeg",
      "/img/sumaq_3.jpeg"
    ],
    icon: "/img/sumaq_1.jpeg",
    accentColor: "#059669",
    badgeColor: "emerald",
    heroGrad: "linear-gradient(135deg, rgba(5, 150, 105, 0.15) 0%, rgba(4, 120, 87, 0.3) 100%)",
    platform: "Android (Nativo)",
    status: "Finalizado"
  },
  {
    id: 7,
    name: "UNSA Market",
    tagline: "Compra, vende y ofrece servicios dentro de la comunidad UNSA",
    shortDesc: "Marketplace móvil para descubrir productos y servicios, publicar anuncios y gestionar ventas dentro de la comunidad universitaria.",
    fullDesc: "Aplicación móvil desarrollada con React Native y Expo. Permite explorar anuncios de productos y servicios, buscarlos y filtrarlos por categoría, publicar artículos con imágenes, gestionar ventas y compras, consultar perfiles y reseñas, y contactar vendedores por WhatsApp. Usa Firebase Authentication y Cloud Firestore para usuarios y datos, e ImgBB para alojar las imágenes de los anuncios.",
    category: "Completo",
    categoryLabel: "En Google Play",
    tech: ["TypeScript", "React Native", "Firebase"],
    techList: [
      "TypeScript",
      "React Native",
      "Expo SDK",
      "Firebase Authentication",
      "Cloud Firestore",
      "React Navigation",
      "Expo Notifications",
      "Expo Image Picker",
      "ImgBB API"
    ],
    arch: "Pantallas React Native + navegación por tabs y stacks",
    archDesc: "La interfaz se organiza en pantallas y secciones de navegación con React Navigation. Firebase Authentication gestiona el acceso y Firestore almacena usuarios, anuncios, transacciones y reseñas. Las imágenes de los anuncios se suben a ImgBB.",
    features: [
      "Catálogo de productos y servicios con búsqueda por nombre y filtros por categoría",
      "Publicación y gestión de anuncios con hasta cinco imágenes",
      "Registro de ventas, historial de compras y reseñas de vendedores",
      "Perfiles de usuario con reputación y ventas registradas",
      "Contacto con vendedores por WhatsApp y registro de interesados",
      "Notificaciones push mediante Expo Notifications"
    ],
    highlights: [
      "Expo + React Native",
      "Firebase Authentication y Firestore",
      "Marketplace universitario",
      "Publicada en Google Play Store"
    ],
    images: [
      "/img/market_3.png",
      "/img/market_4.png",
      "/img/market_5.png",
      "/img/market_1.png"
    ],
    icon: "/img/market_1.png",
    accentColor: "#5A0028",
    badgeColor: "rose",
    heroGrad: "linear-gradient(135deg, rgba(90, 0, 40, 0.2) 0%, rgba(140, 10, 50, 0.4) 100%)",
    platform: "Android, iOS y Web (Expo)",
    playStore: "https://play.google.com/store/apps/details?id=com.unsa.market&pcampaignid=web_share",
    status: "En Producción (Google Play)"
  },
  {
    id: 8,
    name: "ConoceT — Test Vocacional",
    tagline: "Descubre tus intereses, fortalezas y orientación profesional",
    shortDesc: "Aplicación de orientación vocacional con evaluaciones de preferencias profesionales, personalidad y hábitos de estudio, además de resultados visuales e historial por perfil.",
    fullDesc: "Aplicación multiplataforma desarrollada con Flutter para apoyar a estudiantes en su orientación vocacional. Permite gestionar perfiles, realizar evaluaciones en tres áreas —preferencias profesionales, características de personalidad y hábitos de estudio— y consultar resultados, gráficos e intentos anteriores. Guarda el progreso localmente con Hive y sincroniza resultados con Firebase cuando hay conexión a internet.",
    category: "Individual",
    categoryLabel: "Proyecto Individual · Google Play",
    tech: ["Dart", "Flutter", "Firebase"],
    techList: [
      "Dart",
      "Flutter",
      "Hive",
      "Firebase Core",
      "Cloud Firestore",
      "Shared Preferences",
      "fl_chart",
      "Material Design 3"
    ],
    arch: "Aplicación Flutter organizada por pantallas, servicios y modelos",
    archDesc: "Separa la interfaz en pantallas y widgets, la lógica de evaluaciones y perfiles en servicios, y los datos en modelos. Las respuestas y el progreso se almacenan localmente con Hive; SyncService envía a Firebase los resultados pendientes cuando detecta conexión.",
    features: [
      "Selección y administración de perfiles de usuario",
      "Evaluaciones de preferencias profesionales, personalidad y hábitos de estudio",
      "Guardado del progreso parcial para continuar una evaluación después",
      "Resultados con afinidades profesionales, puntuaciones por dimensiones y gráficos",
      "Historial de intentos por área y resumen general de evaluaciones",
      "Sincronización de resultados con Firebase cuando hay conexión a internet",
      "Información de carreras y recomendaciones asociadas a personalidad y hábitos de estudio"
    ],
    highlights: [
      "Tres áreas de evaluación",
      "Resultados visuales e historial",
      "Persistencia local con sincronización Firebase",
      "Publicada en Google Play (CEPRUNSA)"
    ],
    images: [
      "/img/conocet_3.png",
      "/img/conocet_4.png",
      "/img/conocet_5.png",
      "/img/conocet_6.png",
      "/img/conocet_7.png",
      "/img/conocet_1.png"
    ],
    icon: "/img/conocet_1.png",
    accentColor: "#1A1F44",
    badgeColor: "indigo",
    heroGrad: "linear-gradient(135deg, rgba(26, 31, 68, 0.2) 0%, rgba(112, 13, 33, 0.4) 100%)",
    platform: "Cross-Platform (Flutter)",
    playStore: "https://play.google.com/store/apps/details?id=com.ceprunsa.conocet&pcampaignid=web_share",
    status: "En Producción (Google Play)"
  }
];

export const authorProfile = {
  name: "Carlos T.",
  role: "Desarrollador de Aplicaciones Móviles & Ingeniero de Sistemas",
  institution: "Universidad Nacional de San Agustín (UNSA)",
  location: "Arequipa, Perú",
  tagline: "Especialista en aplicaciones móviles nativas y multiplataforma con arquitecturas limpias, integración de hardware IoT y soluciones Offline-First.",
  stats: [
    { label: "Proyectos Móviles", value: "8+", highlight: "Android, Flutter & React Native" },
    { label: "En Play Store", value: "2", highlight: "Publicadas y en Producción" },
    { label: "Ecosistemas", value: "4", highlight: "Kotlin, Flutter, React Native, Java" },
    { label: "IoT & Cloud", value: "5", highlight: "Firebase, Supabase, MQTT, BLE, GPS" }
  ],
  social: {
    github: "https://github.com/RutbelCarlosTC",
    linkedin: "https://www.linkedin.com/in/carlos-ttito-campos/",
    email: "rttitoca@unsa.edu.pe",
    whatsapp: "https://wa.me/51925295756"
  }
};

