import type { Dictionary } from "./en";

const es: Dictionary = {
  meta: {
    name: "Ali Hassan",
    siteTitle: "Ali Hassan, ingeniero de IA y científico de datos | alihassanml",
    titleTemplate: "%s | Ali Hassan, ingeniero de IA",
    shareTitle: "Ali Hassan, ingeniero de IA y científico de datos",
    summary:
      "Ali Hassan es ingeniero de IA en Lahore (Pakistán) y desarrolla sistemas de IA agéntica, agentes de voz con IA, pipelines RAG y modelos de visión artificial que funcionan en producción.",
    ogAlt:
      "Ali Hassan, ingeniero de IA y científico de datos. IA agéntica, agentes de voz, RAG y sistemas de visión artificial.",
    role: "Ingeniero de IA",
    fullRole: "Ingeniero de IA y científico de datos",
    location: "Lahore, Punyab, Pakistán",
    keywords: [
      "Ali Hassan",
      "alihassanml",
      "Ali Hassan ingeniero de IA",
      "ingeniero de inteligencia artificial",
      "ingeniero de IA freelance",
      "contratar ingeniero de IA",
      "desarrollador de IA agéntica",
      "desarrollador de agentes de IA",
      "sistemas multiagente",
      "agentes de voz con IA",
      "desarrollador de agentes de voz",
      "ingeniero de IA generativa",
      "ingeniero de LLM",
      "desarrollador RAG",
      "desarrollador LangChain LangGraph",
      "automatización con IA",
      "automatización con n8n",
      "ingeniero de visión artificial",
      "visión por computadora",
      "detección de objetos YOLO",
      "ingeniero de PLN",
      "ingeniero MLOps",
      "desarrollador full stack de IA",
      "ingeniero de machine learning freelance",
      "científico de datos",
    ],
  },

  common: {
    skip: "Saltar al contenido",
    menu: "Menú",
    close: "Cerrar",
    primaryNav: "Principal",
    language: "Idioma",
    changeLanguage: "Cambiar idioma",
    footerLine: "Ingeniero de IA en Lahore, Punyab, Pakistán",
  },

  nav: {
    home: "Inicio",
    work: "Proyectos",
    projects: "Proyectos",
    services: "Servicios",
    about: "Sobre mí",
    contact: "Contacto",
  },

  contactRoutes: {
    email: "Escríbeme",
    whatsapp: "WhatsApp",
    whatsappDetail: "Chat directo",
    call: "Agenda una llamada",
    callDetail: "30 minutos, gratis",
  },

  floating: {
    whatsapp: "Habla con Ali Hassan por WhatsApp",
    email: "Escribe a Ali Hassan por Gmail a {email}",
  },

  messages: {
    whatsappGreeting: "Hola Ali, he visto tu portafolio y me gustaría hablar contigo sobre un proyecto.",
    emailSubject: "Consulta de proyecto desde {site}",
  },

  hero: {
    before: "Construyo IA que",
    words: ["ve", "escucha", "decide"],
    joins: [", ", " y ", "."],
    lead: "Modelos de visión artificial entrenados con imágenes reales, agentes de voz que responden en un solo turno y sistemas multiagente que reparten el trabajo entre especialistas. Diseñados, desplegados y funcionando en producción.",
    seeWork: "Ver proyectos",
    startProject: "Empezar un proyecto",
  },

  phynxa: {
    label: "Mi proyecto principal.",
    body: "Agentes de voz y de WhatsApp con IA para empresas: el agente atiende cada llamada, reserva la cita y registra la conversación en el CRM, en siete idiomas, entre ellos inglés, árabe y urdu.",
    video:
      "Vídeo de Phynxa: un agente de IA atiende la llamada de una clínica dental, reserva la cita y sincroniza el registro con el CRM",
    visit: "Visitar phynxa.com",
    facts: [
      { title: "Ninguna llamada sin respuesta", body: "De día, de noche y en fin de semana. Las citas van directamente al calendario." },
      { title: "WhatsApp, en tu propio número", body: "El mismo agente responde a mensajes de texto y notas de voz en la línea de la empresa." },
      { title: "Todo registrado en el CRM", body: "Cada llamada se convierte en un registro: intención, resultado y siguiente paso." },
    ],
  },

  story: {
    heading: "Tres cosas que construyo, funcionando en directo.",
    chapters: [
      {
        title: "Modelos que ven.",
        body: "Detectores YOLOv11 entrenados con imágenes propias e integrados en un servicio de streaming que la cámara puede alimentar de verdad. Emociones, lengua de signos, seguridad laboral y robos, sobre el CCTV que ya existe.",
        notes: ["31 estrellas", "26 estrellas", "40 clases"],
      },
      {
        title: "Agentes que escuchan.",
        body: "Asistentes de voz que transcriben, razonan, llaman a una herramienta y responden en un solo turno de conversación, optimizados en latencia para que quien llama nunca espere en silencio.",
        notes: ["producto en vivo", "turnos en tiempo real", "memoria a largo plazo"],
      },
      {
        title: "Sistemas que deciden.",
        body: "Pipelines multiagente en los que un planificador reparte el trabajo entre especialistas con herramientas reales, recuperación sobre documentos privados y grafos de conocimiento, y un presupuesto de costes que aguanta el tráfico de producción.",
        notes: ["multiagente", "traspaso entre agentes", "Neo4j"],
      },
    ],
    demoLabels: [
      "Detección de objetos animada: cuadros y puntuaciones de confianza que siguen a personas y objetos en una imagen de cámara",
      "Turno animado de un agente de voz: quien llama pide cambiar una reserva, se ejecuta una herramienta de calendario y el agente lo confirma",
      "Grafo multiagente animado: una pregunta pasa del planificador a los agentes de investigación, análisis y redacción",
    ],
  },

  home: {
    description:
      "Ali Hassan (alihassanml) es ingeniero de IA en Lahore (Pakistán) y desarrolla sistemas de IA agéntica, agentes de voz, pipelines RAG y modelos de visión artificial.",
    workHeading: "Proyectos destacados",
    allProjects: "Los {n} proyectos",
    recordLabel: "Trayectoria",
    record: [
      { text: "{repos} repositorios públicos", strong: true },
      { text: " y ", strong: false },
      { text: "{stars} estrellas", strong: true },
      { text: " en GitHub, ", strong: false },
      { text: "más de 40 sistemas de IA", strong: true },
      { text: " en producción y ", strong: false },
      { text: "más de 12", strong: true },
      { text: " entregados a clientes a través de Upwork.", strong: false },
    ],
    processHeading: "Cómo funciona un proyecto",
    process: [
      { title: "Llamada inicial", body: "Treinta minutos sobre el problema, los datos que tienes y cómo se medirá el éxito." },
      { title: "Propuesta", body: "Un enfoque por escrito, con hitos y un calendario cerrado antes de empezar." },
      { title: "Desarrollo", body: "Demos semanales con tus datos reales, para que las correcciones lleguen en la segunda semana y no en la entrega." },
      { title: "Entrega", body: "Código, pesos del modelo, documentación y un despliegue funcionando en tus propias cuentas." },
    ],
  },

  closing: {
    title: "¿Tienes un modelo que debe funcionar en producción?",
    lead: "Cuéntame el problema, los datos que tienes y el plazo. Recibirás una respuesta clara sobre si la IA es la herramienta adecuada, normalmente el mismo día.",
  },

  projectsPage: {
    title: "Proyectos de IA y machine learning",
    shareTitle: "Proyectos de IA y machine learning de Ali Hassan",
    description:
      "Proyectos de IA de Ali Hassan (alihassanml): los agentes de voz de Phynxa, IA agéntica, pipelines RAG y modelos de visión artificial con YOLOv11, con el código abierto en GitHub.",
    heading: "Todo lo que he construido.",
    introBefore:
      "Visión artificial, voz, lenguaje y sistemas agénticos: modelos entrenados, servicios desplegados y el código que hay detrás. Primero Phynxa y después {open} proyectos de código abierto seleccionados entre {repos} repositorios públicos en ",
    introLink: "GitHub",
    introAfter: ".",
    indexLabel: "Índice de proyectos",
    filterLabel: "Filtrar proyectos por área",
    all: "Todos",
    showing: "Mostrando {shown} de {total} proyectos.",
    listName: "Proyectos de IA y machine learning de Ali Hassan",
    closingTitle: "¿Tienes en mente algo que necesitas construir?",
  },

  categories: {
    "Computer Vision": "Visión artificial",
    "Agents & LLMs": "Agentes y LLM",
    "RAG & NLP": "RAG y PLN",
    "MLOps & Data": "MLOps y datos",
    "Applied Products": "Productos aplicados",
  },

  projects: {
    phynxa: {
      blurb: "Agentes de voz y de WhatsApp con IA para empresas: atienden cada llamada de día y de noche, reservan citas en el calendario y registran cada conversación en el CRM.",
    },
    "yolo11-face-emotion-detection": {
      title: "Detección de emociones faciales",
      blurb: "Un detector YOLOv11 entrenado con un dataset facial propio que lee las emociones directamente de un vídeo en directo, clase a clase y fotograma a fotograma.",
    },
    "smoking-detection-yolo11": {
      title: "Detección de fumadores",
      blurb: "Monitorización de seguridad laboral que detecta a personas fumando en cámaras en tiempo real, pensada para lugares donde una detección perdida supone un incumplimiento normativo.",
    },
    "self-driving-deep-learning": {
      title: "Modelo de dirección autónoma",
      blurb: "Una red convolucional que predice el ángulo de dirección directamente a partir de imágenes de la carretera, entrenada de extremo a extremo con grabaciones de conducción.",
    },
    "sign-language-detection": {
      title: "Reconocimiento de lengua de signos",
      blurb: "Un modelo YOLOv11 de 40 clases que interpreta signos con las manos en tiempo real, para que las personas sordas tengan un intérprete que funciona con la cámara de un portátil.",
    },
    "agentic-ai-stock-analysis": {
      title: "Análisis bursátil agéntico",
      blurb: "Un sistema multiagente en el que agentes de investigación, análisis y recomendación se reparten una pregunta sobre el mercado y responden con su razonamiento.",
    },
    smartsurv: {
      blurb: "Una capa de seguridad autónoma que convierte el CCTV existente en un sistema que vigila, clasifica y escala incidentes por sí solo.",
    },
    "researchmind-ai": {
      blurb: "Un asistente de investigación basado en el patrón de traspaso programático entre agentes: la pregunta pasa por agentes especialistas en lugar de que un solo modelo adivine.",
    },
    "knowledge-graph-rag": {
      title: "RAG con grafo de conocimiento",
      blurb: "Recuperación lista para producción que primero construye un grafo de conocimiento, para que las respuestas sigan las relaciones del material original y no la suerte del vecino más cercano.",
    },
    "claude-code-monitor": {
      blurb: "Un panel local sobre tu propio uso de agentes: tokens, coste, prompts, sesiones, llamadas a herramientas y los fallos que nadie registra.",
    },
    "federated-learning-nlp": {
      title: "Aprendizaje federado para RAG",
      blurb: "Entrenamiento entre instituciones separadas sin mover un solo documento original, mediante promediado federado sobre nodos distribuidos.",
    },
    "fedsearch-rag-qa": {
      blurb: "Un backend con FastAPI para búsqueda documental y preguntas y respuestas en la empresa, dimensionado para corpus en los que la búsqueda vectorial ingenua no basta.",
    },
    "linkedin-followup-n8n": {
      title: "Motor de seguimiento en LinkedIn",
      blurb: "Secuencias de seguimiento con n8n, PhantomBuster y Sheets, para que la prospección siga funcionando aunque nadie esté delante del teclado.",
    },
    "ai-avatar-video": {
      title: "Pipeline de vídeo con avatar de IA",
      blurb: "Un pipeline que detecta un tema en tendencia, escribe el guion, genera un presentador avatar y publica el vídeo sin intervención humana.",
    },
    "adaptive-llm-chat": {
      title: "IA conversacional adaptativa",
      blurb: "Un chatbot con un LLM local que adapta sus respuestas a la personalidad del usuario, mantiene memoria a largo plazo y sigue el sentimiento a lo largo de la conversación.",
    },
    "illegal-activity-detection": {
      title: "Detección de actividades ilícitas",
      blurb: "Un servicio de detección con FastAPI que vigila un stream en busca de actividad sospechosa y devuelve los fotogramas anotados junto con la alerta.",
    },
    "voice-ai-deepseek": {
      title: "Agente de voz con IA",
      blurb: "Un agente de voz en tiempo real que conecta el razonamiento de DeepSeek-R1 con la transcripción de AssemblyAI y la voz de ElevenLabs, ajustado para reducir la latencia de cada turno.",
    },
    "resume-screening": {
      title: "Cribado de currículums con IA",
      blurb: "Emparejamiento semántico entre currículums y ofertas de empleo, con extracción de habilidades y una puntuación que un reclutador puede auditar de verdad.",
    },
    "halify-proposal-intelligence": {
      blurb: "Una plataforma full stack que rastrea el mercado, interpreta las señales con GPT y redacta la propuesta comercial que se deriva de ellas.",
    },
    "iot-dual-auth-access": {
      title: "Control de acceso IoT con doble autenticación",
      blurb: "RFID y reconocimiento facial juntos en una puerta con Arduino, porque un solo factor en una puerta nunca ha sido suficiente.",
    },
    "text-to-sign-language": {
      title: "Asistente bidireccional para personas sordas",
      blurb: "Un sistema con Flask y MediaPipe que traduce la voz a lengua de signos y los signos a texto, cubriendo la conversación en ambos sentidos.",
    },
    "food-recommendation-agent": {
      title: "Agente de recomendación de comida",
      blurb: "Un pequeño agente con FastAPI y LangChain que responde bien a una sola pregunta: qué deberías comer ahora mismo.",
    },
    "theft-detection": {
      title: "Detección de robos",
      blurb: "YOLOv11 entrenado con conductas de robo en tiendas, que detecta el patrón de movimiento en lugar de esperar a que falte stock en el inventario.",
    },
    "rock-paper-scissors-yolo": {
      title: "Reconocimiento de gestos",
      blurb: "Un modelo de gestos YOLOv11 entrenado con un dataset propio de piedra, papel o tijera, lo bastante rápido para seguir una partida real.",
    },
    "credit-risk-automl": {
      title: "Riesgo crediticio con AutoML",
      blurb: "Predicción de impagos sobre un gran conjunto de préstamos, combinada con IA explicable para poder justificar punto por punto una solicitud rechazada.",
    },
    "ml-pipeline-dvc": {
      title: "Pipeline de ML versionado",
      blurb: "Un pipeline de clasificación de emociones gestionado con DVC, para que cada experimento tenga un camino reproducible hasta sus datos.",
    },
    "mental-health-transformers": {
      title: "Detección de riesgos de salud mental",
      blurb: "Un clasificador basado en transformers para señales multiclase de salud mental y riesgo de suicidio, desarrollado con la cautela que exige el tema.",
    },
    "arxiv-mcp-server": {
      title: "Servidor MCP de arXiv",
      blurb: "Un servidor y un cliente MCP que dan a cualquier agente una herramienta limpia para obtener artículos científicos bajo demanda.",
    },
    "stock-transformer": {
      title: "Previsión bursátil con transformers",
      blurb: "Previsión de series temporales sobre datos de mercado con una arquitectura transformer, comparada con las referencias estadísticas habituales.",
    },
  },

  services: {
    title: "Servicios de ingeniería de IA",
    shareTitle: "Servicios de ingeniería de IA | Ali Hassan",
    description:
      "Contrata a Ali Hassan (alihassanml), ingeniero de IA en Lahore (Pakistán), para IA agéntica, agentes de voz, RAG, visión artificial y MLOps. Freelance y por contrato.",
    heading: "Ingeniería de IA que termina en un sistema desplegado.",
    intro:
      "Mi trabajo empieza donde termina el paper: un modelo entrenado con tus datos reales, integrado en un servicio y funcionando donde están tus usuarios. Trabajo desde {location} con equipos de cualquier parte del mundo.",
    sectionLabel: "Servicios",
    youGet: "Recibes:",
    items: [
      {
        title: "IA agéntica y sistemas multiagente",
        body: "Agentes que usan herramientas, llaman a tus API y se pasan el trabajo entre sí, en lugar de un único prompt que intenta hacerlo todo. Incluye servidores MCP y la evaluación necesaria para saber que un agente se comporta como debe.",
        deliverables: "Arquitectura de agentes, orquestación con LangGraph, integración de herramientas, entorno de evaluación, presupuesto de coste y latencia.",
      },
      {
        title: "Agentes de voz con IA",
        body: "Asistentes de voz que escuchan, razonan y responden en un solo turno, con llamadas a herramientas en mitad de la conversación. Para líneas de soporte, flujos de reserva e interfaces manos libres.",
        deliverables: "Pipeline de voz en tiempo real, lógica del agente, integración telefónica o web, transcripciones de llamadas.",
      },
      {
        title: "RAG e inteligencia documental",
        body: "Corpus privados (contratos, tickets, manuales, investigación) convertidos en fuentes que responden, con una recuperación medida en lugar de supuesta, incluidos grafos de conocimiento y configuraciones federadas cuando los datos no pueden moverse.",
        deliverables: "Pipeline de ingesta, almacén vectorial o de grafos, evaluación de la recuperación, API de respuestas.",
      },
      {
        title: "Sistemas de visión artificial",
        body: "Modelos de detección y clasificación entrenados con tus propias imágenes, en pipelines que procesan vídeo en directo sin quedarse atrás: streams RTSP, dispositivos edge o archivos grabados.",
        deliverables: "Estrategia de etiquetado, pesos entrenados, informe de evaluación, servicio de inferencia con FastAPI.",
      },
      {
        title: "MLOps y despliegue",
        body: "Entrenamiento e inferencia en contenedores, cada experimento registrado, y el CI/CD y la monitorización que permiten publicar la siguiente versión sin reescribirlo todo.",
        deliverables: "Imágenes Docker, despliegue en AWS, CI/CD, seguimiento con DVC y MLflow, monitorización.",
      },
      {
        title: "Ingeniería de productos de IA",
        body: "La aplicación completa alrededor del modelo, de principio a fin, para que lances un solo producto en lugar de coordinar a tres proveedores.",
        deliverables: "Front end con Next.js, backend con FastAPI, PostgreSQL, autenticación, paneles, hosting.",
      },
    ],
    formatsHeading: "Tres formas de trabajar juntos",
    formats: [
      { name: "Proyecto", body: "Un desarrollo definido, con alcance acordado, precio cerrado y fecha de entrega." },
      { name: "Bolsa de horas", body: "Un bloque de tiempo recurrente para equipos con modelos en producción: reentrenamiento, nuevas capacidades, correcciones." },
      { name: "Consultoría", body: "Un encargo breve para revisar una arquitectura y elegir entre distintos enfoques." },
    ],
    areaServed: "Todo el mundo",
    closingTitle: "Cuéntame qué quieres construir.",
  },

  about: {
    title: "Sobre Ali Hassan | Ingeniero de IA y científico de datos en Lahore",
    description:
      "Ali Hassan (alihassanml) es ingeniero de IA y científico de datos en Lahore (Pakistán) y desarrolla IA agéntica, agentes de voz, RAG y sistemas de visión artificial.",
    heading: "Un ingeniero de IA que va más allá del notebook.",
    bioLabel: "Biografía",
    p1Lead: "Soy Ali Hassan, ingeniero de IA y científico de datos en Lahore.",
    p1Rest:
      "Dedico la mayor parte de la semana a sistemas agénticos: agentes que manejan herramientas, se reparten el trabajo y se mantienen dentro de un presupuesto de latencia. Ahora mismo eso incluye agentes de voz, donde el modelo tiene que escuchar, razonar y responder en un solo turno.",
    p2: "Mi trabajo público suma {repos} repositorios y {stars} estrellas en GitHub: sistemas multiagente con LangGraph, Pydantic AI y MCP; recuperación de información, incluido RAG federado y basado en grafos de conocimiento; visión artificial con YOLOv11; automatización con n8n; y el MLOps que lo mantiene todo bajo control.",
    p3Before: "Los proyectos con más estrellas son ",
    p3After:
      ". Escribo sobre todo en Python, y en TypeScript cuando un producto de IA necesita una interfaz que la gente vaya a usar. Lo que entrego es un sistema en funcionamiento.",
    listSep: ", ",
    listLast: " y ",
    facts: {
      basedIn: "Ubicación",
      github: "GitHub",
      githubDetail: "{handle} · {repos} repositorios · {stars} estrellas",
      focus: "Especialidad",
      focusDetail: "Agentes, IA de voz, RAG, visión artificial",
      clients: "Clientes a través de",
    },
    principlesHeading: "Cuatro reglas que deciden qué construyo y qué rechazo.",
    principles: [
      { title: "Si no está en producción, no está terminado.", body: "Un modelo que solo funciona en un notebook todavía no está construido. Llevo el trabajo hasta un endpoint, un contenedor y tráfico real." },
      { title: "Medir, no prometer.", body: "Experimentos registrados, datos versionados y un resultado que puedes reproducir desde el repositorio. Si una cifra no se puede comprobar, no se afirma." },
      { title: "Los datos, donde deben estar.", body: "Los modelos locales con Ollama, la inferencia on-premise y los entornos federados existen por algo. Cuando los datos no pueden salir, el modelo va hacia ellos." },
      { title: "El modelo más pequeño que funcione.", body: "La pregunta útil rara vez es qué modelo es el más grande, sino cuál funciona con la latencia y el coste que el sistema realmente tiene." },
    ],
    stackHeading: "Tecnologías",
    stack: [
      { discipline: "IA agéntica", tools: "LangGraph, Pydantic AI, MCP, sistemas multiagente, agentes de voz, n8n" },
      { discipline: "LLM", tools: "OpenAI, Claude, Gemini, Hugging Face, Ollama, Groq, DeepSeek, LangChain" },
      { discipline: "RAG y PLN", tools: "Bases de datos vectoriales, grafos de conocimiento con Neo4j, Transformers, aprendizaje federado" },
      { discipline: "Visión artificial", tools: "YOLOv11, Ultralytics, OpenCV, MediaPipe, CNN, Vision Transformers" },
      { discipline: "Machine learning", tools: "PyTorch, TensorFlow, Scikit-learn, Pandas, NumPy" },
      { discipline: "MLOps y nube", tools: "Docker, AWS, DVC, MLflow, CI/CD, PostgreSQL" },
      { discipline: "Full stack", tools: "Next.js, React, TypeScript, FastAPI, Tailwind CSS, Flask, Django" },
    ],
    closingTitle: "Si tiene que funcionar de verdad, y no solo en una demo, hablemos.",
  },

  contact: {
    title: "Contacto",
    shareTitle: "Contacta con Ali Hassan, ingeniero de IA",
    description:
      "Contacta con Ali Hassan (alihassanml), ingeniero de IA en Lahore (Pakistán), para proyectos de IA agéntica, agentes de voz, RAG o visión artificial.",
    heading: "Empecemos un proyecto.",
    lead: "Cuéntame el problema, los datos que ya tienes y tus plazos. Leo todos los mensajes y respondo en menos de un día.",
    basedIn: "Con base en {location}",
    form: {
      name: "Nombre",
      namePlaceholder: "Tu nombre",
      email: "Correo electrónico",
      emailPlaceholder: "tu@empresa.com",
      projectType: "Tipo de proyecto",
      projectTypes: [
        "Agentes o LLM",
        "IA de voz",
        "RAG o IA documental",
        "Visión artificial",
        "MLOps o despliegue",
        "Desarrollo de un producto de IA",
        "Otra cosa",
      ],
      message: "Mensaje",
      messagePlaceholder: "¿Qué estás construyendo, qué datos tienes y para cuándo lo necesitas?",
      send: "Enviar mensaje",
      sending: "Enviando…",
      successTitle: "Mensaje recibido.",
      successBody: "Gracias por escribir. Ali Hassan te responderá en menos de un día, normalmente el mismo.",
      networkError:
        "No se pudo enviar el mensaje. Revisa tu conexión e inténtalo de nuevo, o escribe directamente a {email}.",
      serviceError:
        "El servicio del formulario no pudo entregar el mensaje{reason}. Escribe directamente a {email}; llega a la misma bandeja de entrada.",
    },
  },

  notFound: {
    metaTitle: "Página no encontrada",
    heading: "No hay nada en este encuadre.",
    body: "Esta página no existe. Puede que el enlace sea antiguo o tenga una errata.",
    home: "Volver al inicio",
    projects: "Ver todos los proyectos",
  },
};

export default es;
