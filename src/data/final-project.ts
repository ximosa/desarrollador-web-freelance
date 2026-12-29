import type { FinalProjectStage, RubricCriterion } from '../lib/types';

export const FINAL_PROJECT_CASE = {
  clientName: 'Restaurante Brasa Oliva',
  location: 'Barrio de Ruzafa, Valencia',
  sector: 'Hostelería local / Restaurante mediterráneo',
  currentSituation:
    'Tienen una web antigua hecha hace 7 años. La carta está en un PDF de 14 MB muy incómodo de abrir en el móvil, los horarios de verano siguen desactualizados y no queda claro si hace falta reservar. Reciben unas 30 llamadas semanales solo para preguntar horarios, alérgenos o ubicación.',
  goals: [
    'Reducir las llamadas repetidas mostrando carta ligera en HTML, horarios reales y mapa claro.',
    'Facilitar la reserva de mesa desde el móvil en dos toques.',
    'Transmitir el ambiente cuidado y honesto del restaurante con fotografía real.',
    'Preparar la base para que puedan actualizar menús de temporada sin depender siempre de terceros.'
  ],
  constraints: [
    'Presupuesto orientativo aproximado del cliente: 1.400 € – 1.900 € (+ impuestos).',
    'Plazo deseado: 4 a 5 semanas antes del inicio de temporada de terrazas.',
    'El propietario tiene poco tiempo durante los turnos de comida y cena.'
  ]
};

export const FINAL_PROJECT_STAGES: FinalProjectStage[] = [
  {
    id: 's1-necesidades',
    number: '01',
    title: 'Análisis de necesidades',
    objective: 'Identifica qué problema real de negocio resolverá la web (más allá de «que sea bonita»).',
    guidance: [
      'Distingue entre petición superficial y necesidad real (ahorro de llamadas + facilidad de reserva).',
      'Señala qué usuario visita la web (persona en el móvil caminando por el barrio o buscando dónde cenar).',
      'Enumera 3 errores críticos de la situación actual.'
    ],
    exampleSnippet: 'Necesidad prioritaria: facilitar la consulta rápida de carta/alérgenos y la reserva desde móvil para liberar tiempo de sala y no perder clientes impacientes.',
    promptQuestion: 'Resume tu análisis de necesidades del cliente en 4–6 líneas:',
    checkpoint: '¿Has conectado cada problema actual con su impacto real en el negocio?'
  },
  {
    id: 's2-briefing',
    number: '02',
    title: 'Preparación del briefing',
    objective: 'Redacta las preguntas clave que enviarás o plantearás en la reunión de arranque.',
    guidance: [
      'Pregunta por sistema de reservas (enlace externo, teléfono o formulario).',
      'Confirma idiomas necesarios, alérgenos, horarios reales y política de grupos.',
      'Revisa qué fotos reales existen y quién redactará los textos finales.'
    ],
    exampleSnippet: 'Preguntas clave: ¿Qué días cerráis?, ¿qué enlace externo usáis para reservas?, ¿necesitáis la carta también en inglés?, ¿disponéis de fotos recientes en alta resolución?',
    promptQuestion: 'Escribe tus preguntas y datos recogidos en el briefing:',
    checkpoint: '¿El briefing evita malentendidos antes de empezar a diseñar?'
  },
  {
    id: 's3-servicios',
    number: '03',
    title: 'Definición de servicios y alcance',
    objective: 'Define exactamente qué páginas y funcionalidades entran y qué queda excluido.',
    guidance: [
      'Incluye: Inicio, Carta HTML con alérgenos, Nosotros/Filosofía, Reservas/Grupos y Contacto con mapa.',
      'Excluye explícitamente: sesión fotográfica, traducción adicional si no se acuerda o sistema propio de pagos.'
    ],
    exampleSnippet: 'Alcance cerrado: 5 secciones, botón de reserva en móvil, 2 rondas de revisión agrupadas, SEO local básico y formación de 30 min. No incluye fotografía ni segundo idioma.',
    promptQuestion: 'Redacta tu definición de servicios incluidos y exclusiones:',
    checkpoint: '¿Queda claro qué es extra y qué sí entra en el precio?'
  },
  {
    id: 's4-propuesta',
    number: '04',
    title: 'Propuesta comercial',
    objective: 'Estructura una oferta clara orientada a beneficios y fácil de aprobar.',
    guidance: [
      'Usa lenguaje cercano, sin jerga técnica innecesaria.',
      'Explica qué mejora lograrán (velocidad en móvil, menos llamadas repetidas, imagen coherente).',
      'Indica validez de la oferta y el siguiente paso exacto.'
    ],
    exampleSnippet: 'En lugar de «maquetaremos con Astro y HTML semántico», explica «vuestra carta se abrirá al instante desde cualquier móvil sin descargar archivos pesados».',
    promptQuestion: 'Escribe el resumen ejecutivo de tu propuesta comercial:',
    checkpoint: '¿Un propietario sin perfil técnico entendería por qué merece la inversión?'
  },
  {
    id: 's5-presupuesto',
    number: '05',
    title: 'Presupuesto y condiciones de pago',
    objective: 'Calcula horas, tarifa, margen y forma de pago por hitos en euros.',
    guidance: [
      'Desglosa planificación, diseño, desarrollo, pruebas, revisiones y publicación.',
      'Añade un margen de seguridad del 15 %–20 %.',
      'Define anticipo (40 % o 50 %) y momentos de facturación.'
    ],
    exampleSnippet: 'Ejemplo orientativo: 34 h × 45 €/h = 1.530 € + 15 % margen = 1.759 € → propuesta cerrada en 1.750 € (+ impuestos). Pago: 40 % inicio / 30 % diseño / 30 % antes de publicar.',
    promptQuestion: 'Anota tu desglose de horas, total orientativo y hitos de pago:',
    checkpoint: '¿Tu presupuesto cubre horas de gestión, revisiones y margen real?'
  },
  {
    id: 's6-planificacion',
    number: '06',
    title: 'Planificación y calendario',
    objective: 'Organiza el proyecto en 4–5 semanas considerando la poca disponibilidad del dueño.',
    guidance: [
      'Evita reuniones en horas punta de cocina o sala (p. ej. propón martes por la mañana).',
      'Condiciona las fechas a la recepción completa de carta y fotos.'
    ],
    exampleSnippet: 'Semana 1: Briefing y fotos · Semana 2: Diseño y Revisión 1 · Semana 3: Desarrollo · Semana 4: Pruebas y Revisión 2 · Semana 5: Publicación (lunes–miércoles) y formación.',
    promptQuestion: 'Define tu calendario semanal e hitos clave:',
    checkpoint: '¿Incluye margen para las revisiones del cliente?'
  },
  {
    id: 's7-tareas',
    number: '07',
    title: 'Organización de tareas',
    objective: 'Prepara un tablero de trabajo con tareas claras y una columna de «Esperando al cliente».',
    guidance: [
      'Separa tareas de diseño, contenido, código, QA y publicación.',
      'Deja visibilidad sobre qué materiales dependen del restaurante.'
    ],
    exampleSnippet: 'Pendiente: pruebas Safari · Esperando al cliente: listado final de alérgenos · En curso: sección Carta HTML · Completado: briefing y anticipo.',
    promptQuestion: 'Enumera tus tareas principales divididas por estado:',
    checkpoint: '¿Puedes saber en 10 segundos qué bloquea el avance?'
  },
  {
    id: 's8-revisiones',
    number: '08',
    title: 'Gestión de revisiones',
    objective: 'Responde a un cambio fuera de alcance de forma cordial y firme.',
    guidance: [
      'Supón que tras aprobar la portada te piden añadir traducción al inglés y tienda de vinos.',
      'Ofrece dos opciones: mantener fecha/precio actual o añadir Fase 2 presupuestada.'
    ],
    exampleSnippet: '«¡Gran idea para una segunda fase! Para no retrasar la apertura de terrazas, publicamos esta versión en fecha y te paso aparte el presupuesto de traducción y tienda de vinos.»',
    promptQuestion: 'Redacta tu respuesta exacta al cliente ante esa petición extra:',
    checkpoint: '¿Mantienes una relación cordial sin regalar trabajo?'
  },
  {
    id: 's9-entrega',
    number: '09',
    title: 'Entrega del proyecto',
    objective: 'Prepara el cierre técnico, formación y transferencia segura de accesos.',
    guidance: [
      'Verifica carta en móvil, mapa, reservas, SSL, redirecciones 301 y formulario.',
      'Graba un vídeo corto de 10 minutos mostrando cómo actualizar el menú o un horario.',
      'Entrega accesos mediante gestor o enlace seguro, nunca en texto plano.'
    ],
    exampleSnippet: 'Checklist final: copia previa guardada, DNS revisadas sin tocar correo MX, formulario probado, guía de uso entregada y garantía técnica de 30 días explicada.',
    promptQuestion: 'Escribe los puntos clave de tu correo y documento de entrega:',
    checkpoint: '¿El cliente sabe qué recibe, dónde están sus accesos y qué garantía tiene?'
  },
  {
    id: 's10-mantenimiento',
    number: '10',
    title: 'Propuesta de mantenimiento',
    objective: 'Presenta una cuota recurrente opcional para cuidar la web todo el año.',
    guidance: [
      'Conecta el plan con necesidades reales de un restaurante (cambios de carta de temporada, horarios de festivos, copias y revisión de reservas).',
      'Ofrece al menos dos opciones claras sin permanencias forzadas.'
    ],
    exampleSnippet: 'Plan Profesional (85 €/mes + impuestos): monitorización, copias externas, revisión mensual de enlaces/reservas y hasta 1 hora al mes para actualizar carta o festivos.',
    promptQuestion: 'Redacta tu oferta de mantenimiento mensual para Brasa Oliva:',
    checkpoint: '¿El cliente percibe tranquilidad y ahorro de tiempo en tu cuota?'
  }
];

export const FINAL_RUBRIC: RubricCriterion[] = [
  {
    id: 'r-enfoque',
    area: 'Diagnóstico y enfoque de negocio',
    weight: 20,
    levels: [
      { label: 'Inicial', points: 1, description: 'Se centra solo en gustos estéticos o herramientas técnicas.' },
      { label: 'Competente', points: 2, description: 'Identifica objetivos del restaurante pero faltan métricas o prioridades.' },
      { label: 'Profesional', points: 3, description: 'Traduce problemas cotidianos (llamadas, carta móvil, reservas) en soluciones claras.' }
    ]
  },
  {
    id: 'r-alcance',
    area: 'Alcance y propuesta comercial',
    weight: 20,
    levels: [
      { label: 'Inicial', points: 1, description: 'Alcance ambiguo y sin exclusiones.' },
      { label: 'Competente', points: 2, description: 'Enumera páginas pero con tono excesivamente técnico.' },
      { label: 'Profesional', points: 3, description: 'Propuesta clara en lenguaje cercano, con incluidos, exclusiones y validez.' }
    ]
  },
  {
    id: 'r-precio',
    area: 'Presupuesto y rentabilidad',
    weight: 20,
    levels: [
      { label: 'Inicial', points: 1, description: 'Cifra puesta a ojo sin desglose ni margen.' },
      { label: 'Competente', points: 2, description: 'Desglosa horas pero olvida revisiones o pagos por fases.' },
      { label: 'Profesional', points: 3, description: 'Cubre todas las tareas reales, incluye margen, anticipo e impuestos aclarados.' }
    ]
  },
  {
    id: 'r-gestion',
    area: 'Planificación y gestión de cambios',
    weight: 20,
    levels: [
      { label: 'Inicial', points: 1, description: 'Plazos irreales o aceptación de extras gratis.' },
      { label: 'Competente', points: 2, description: 'Calendario aceptable pero sin plan claro para revisiones.' },
      { label: 'Profesional', points: 3, description: 'Fases condicionadas a materiales, tablero ordenado y respuesta diplomática a extras.' }
    ]
  },
  {
    id: 'r-entrega',
    area: 'Entrega y recurrencia',
    weight: 20,
    levels: [
      { label: 'Inicial', points: 1, description: 'Sin lista de comprobación ni propuesta postventa.' },
      { label: 'Competente', points: 2, description: 'Entrega funcional pero sin formación ni seguridad de accesos.' },
      { label: 'Profesional', points: 3, description: 'Entrega documentada, accesos seguros, garantía clara y plan de mantenimiento acorde.' }
    ]
  }
];
