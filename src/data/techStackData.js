export const techStackData = [
  {
    category: "Desarrollo Móvil Nativo & Multiplataforma",
    description: "Dominio de frameworks líderes para Android nativo y experiencias multiplataforma de 60fps.",
    items: [
      { name: "Kotlin", level: "Avanzado", type: "Lenguaje principal Android", icon: "Smartphone" },
      { name: "Jetpack Compose", level: "Avanzado", type: "UI Declarativa moderna", icon: "Layout" },
      { name: "Flutter & Dart", level: "Avanzado", type: "Multiplataforma iOS / Android / Desktop", icon: "Layers" },
      { name: "React Native & Expo", level: "Avanzado", type: "Ecosistema móvil TypeScript", icon: "Smartphone" },
      { name: "Java Android", level: "Intermedio", type: "Arquitectura tradicional y legacy", icon: "Cpu" },
      { name: "Material Design 3", level: "Avanzado", type: "Diseño y accesibilidad UI/UX", icon: "Palette" }
    ]
  },
  {
    category: "Arquitectura de Software & Buenas Prácticas",
    description: "Diseño de código mantenible, escalable y con alta cobertura para entornos de producción.",
    items: [
      { name: "Clean Architecture", level: "Avanzado", type: "Separación estricta en capas", icon: "ShieldCheck" },
      { name: "MVVM & BLoC", level: "Avanzado", type: "Manejo reactivo de estado", icon: "GitBranch" },
      { name: "Dependency Injection (Hilt)", level: "Avanzado", type: "Inyección desacoplada", icon: "Workflow" },
      { name: "Offline-First (Room DB)", level: "Avanzado", type: "Single Source of Truth (SSOT)", icon: "Database" },
      { name: "Coroutines & Flow / Streams", level: "Avanzado", type: "Concurrencia asíncrona reactiva", icon: "Zap" }
    ]
  },
  {
    category: "Hardware, Sensores & Protocolos IoT",
    description: "Integración de hardware externo, sensores embebidos y transmisión ultraligera de telemetría.",
    items: [
      { name: "MQTT (HiveMQ / Paho)", level: "Avanzado", type: "Protocolo Pub/Sub ultraligero", icon: "Radio" },
      { name: "Bluetooth Low Energy (BLE)", level: "Intermedio", type: "Conexión a pulsadores y beacons", icon: "Wifi" },
      { name: "Sensores Inerciales & GPS", level: "Avanzado", type: "Acelerómetros, giroscopio y geolocalización", icon: "Compass" },
      { name: "CameraX & ML Kit", level: "Intermedio", type: "Escaneo de códigos de barra y visión", icon: "Camera" }
    ]
  },
  {
    category: "Cloud, Backend & Bases de Datos",
    description: "Servicios en la nube, autenticación y persistencia relacional y serverless.",
    items: [
      { name: "Supabase", level: "Avanzado", type: "Postgres, Auth y Realtime Channels", icon: "Server" },
      { name: "Firebase (Firestore & Auth)", level: "Avanzado", type: "BaaS Serverless en tiempo real", icon: "Flame" },
      { name: "SQLite / Room DB", level: "Avanzado", type: "Persistencia local estructurada", icon: "HardDrive" },
      { name: "REST APIs & JSON", level: "Avanzado", type: "Integración de servicios externos", icon: "Globe" }
    ]
  }
];

export const architecturePillars = [
  {
    id: "clean-mvvm",
    title: "MVVM + Clean Architecture",
    badge: "Kotlin & Jetpack Compose",
    summary: "Aislamiento de la lógica de negocio del framework de Android para máxima testabilidad y mantenibilidad.",
    layers: [
      { name: "Presentation Layer", desc: "Composables reactivos que observan UiState inmutable emitido por el ViewModel." },
      { name: "Domain Layer", desc: "Reglas de negocio puras (UseCases) sin dependencias del SDK de Android ni de librerías externas." },
      { name: "Data Layer", desc: "Implementación de repositorios que coordinan fuentes locales (Room) y remotas (Supabase/APIs)." }
    ],
    usedIn: ["Panic Shield 2.0", "SumaqTec POS"]
  },
  {
    id: "clean-3-layers",
    title: "Clean 3-Tier Layered Architecture",
    badge: "Flutter & BLoC / Provider",
    summary: "Estructura modular orientada a eventos unidireccionales para aplicaciones multiplataforma escalables.",
    layers: [
      { name: "UI & Widgets", desc: "Árbol de widgets desacoplado que reacciona a estados emitidos por el bloc/cubit." },
      { name: "Domain Contracts", desc: "Entidades de dominio y contratos abstractos de repositorio que protegen la lógica." },
      { name: "Data Sources & Models", desc: "Mapeo de respuestas JSON, sockets MQTT y colecciones Firestore a entidades de dominio." }
    ],
    usedIn: ["Drive Safe IoT", "UNSA Credit System"]
  },
  {
    id: "offline-iot",
    title: "Offline-First & Protocolos IoT",
    badge: "Room + WorkManager + MQTT + BLE",
    summary: "Tolerancia completa a fallas de red con sincronización oportunista y comunicación telemetría de baja latencia.",
    layers: [
      { name: "Single Source of Truth", desc: "La base de datos local SQLite (Room) es siempre la única fuente de verdad para la UI." },
      { name: "Background Sync", desc: "WorkManager garantiza la subida atómica de transacciones pendientes tan pronto hay red." },
      { name: "Lightweight Telemetry", desc: "MQTT y Bluetooth BLE optimizan el consumo energético y el ancho de banda celular." }
    ],
    usedIn: ["SumaqTec POS", "Chat IoT con MQTT", "Panic Shield 2.0"]
  }
];
