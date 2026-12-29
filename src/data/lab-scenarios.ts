export interface MeetingOption {
  id: string;
  label: string;
  quality: 'optimal' | 'regular' | 'risky';
  outcome: string;
  feedback: string;
}

export interface MeetingScenario {
  id: string;
  title: string;
  business: string;
  context: string;
  clientQuote: string;
  options: MeetingOption[];
}

export const MEETING_SCENARIOS: MeetingScenario[] = [
  {
    id: 'clinica-precio',
    title: '«Me han pasado otro presupuesto por 500 €»',
    business: 'Clínica de fisioterapia (Madrid)',
    context: 'Acabas de explicar una propuesta de 1.750 € para una web de 5 páginas orientada a citas móviles y preguntas frecuentes.',
    clientQuote: 'Me gusta cómo lo planteas, pero otro chico me dijo que me hace la web por 500 €. ¿Por qué hay tanta diferencia?',
    options: [
      {
        id: 'opt-1',
        label: 'Rebajar tu precio a 850 € ahora mismo para no perder el proyecto.',
        quality: 'risky',
        outcome: 'Pierdes rentabilidad y credibilidad.',
        feedback: 'Bajar el precio a la mitad sin recortar alcance transmite que tu primer presupuesto no era serio y te condena a trabajar por muy poco margen.'
      },
      {
        id: 'opt-2',
        label: 'Explicar qué suele incluir un proyecto de 500 € frente al tuyo y ofrecer ajustar alcance si necesitan una fase inicial.',
        quality: 'optimal',
        outcome: 'El cliente entiende el valor y agradece tu transparencia.',
        feedback: 'Es la respuesta más profesional: no criticas al otro proveedor, justificas tu proceso (estructura, móvil, formularios probados, SEO y soporte) y das una salida honesta reduciendo alcance si el presupuesto actual es limitado.'
      },
      {
        id: 'opt-3',
        label: 'Criticar al otro diseñador diciendo que seguro que hace una chapuza.',
        quality: 'risky',
        outcome: 'Generas incomodidad y desconfianza.',
        feedback: 'Hablar mal de otros profesionales siempre resta elegancia. El cliente prefiere hechos concretos y comparar qué incluye cada propuesta.'
      }
    ]
  },
  {
    id: 'restaurante-moderna',
    title: '«Quiero una web muy moderna, con mucho efecto»',
    business: 'Restaurante Brasa Oliva (Valencia)',
    context: 'Es la primera llamada con el dueño del restaurante. Quiere rehacer su web pero solo habla de estética.',
    clientQuote: 'Necesitamos algo muy moderno, con vídeos de la cocina girando y animaciones llamativas para destacar.',
    options: [
      {
        id: 'opt-1',
        label: 'Decirle que sí a todo y empezar a diseñar una portada llena de animaciones pesadas.',
        quality: 'risky',
        outcome: 'La web carga lento en 4G y cuesta reservar desde el móvil.',
        feedback: 'En un restaurante, la mayoría de visitas busca horario, carta legible y botón de reserva en segundos. Un vídeo enorme frustra al cliente que está en la calle mirando el móvil.'
      },
      {
        id: 'opt-2',
        label: 'Preguntar qué problema quieren resolver primero y explicar cómo equilibrar diseño cuidado con rapidez en móvil.',
        quality: 'optimal',
        outcome: 'Descubres que pierden llamadas por no encontrar la carta ni el horario.',
        feedback: 'Escuchar y diagnosticar te coloca como consultor de confianza. Puedes ofrecer una fotografía editorial potente y sutiles detalles visuales sin sacrificar la velocidad ni las reservas.'
      },
      {
        id: 'opt-3',
        label: 'Decirle directamente que los vídeos no sirven para nada y que tú haces webs minimalistas.',
        quality: 'regular',
        outcome: 'El cliente puede sentirse poco escuchado.',
        feedback: 'La idea técnica es razonable, pero falta empatía y preguntas. Antes de descartar una idea, pregunta qué busca conseguir con ella.'
      }
    ]
  },
  {
    id: 'comercio-cambios',
    title: '«Solo un cambio pequeñito más…»',
    business: 'Tienda de decoración local (Zaragoza)',
    context: 'Ya habéis cerrado las dos rondas de revisión incluidas y falta un día para publicar.',
    clientQuote: 'Antes de publicar, ¿podemos añadir un apartado entero de blog y traducir la web al inglés? Es poco trabajo, ¿no?',
    options: [
      {
        id: 'opt-1',
        label: 'Hacerlo gratis por quedar bien, aunque te lleve tres días extra.',
        quality: 'risky',
        outcome: 'Te quemas, retrasas al siguiente cliente y bajas tu tarifa efectiva.',
        feedback: 'Aceptar extras grandes gratis enseña que el alcance no tiene valor. Además, un blog e inglés implican textos, URLs, menús y mantenimiento.'
      },
      {
        id: 'opt-2',
        label: 'Celebrar la idea, explicar que no estaba en el alcance inicial y ofrecer presupuestarlo como Fase 2 para no retrasar el lanzamiento.',
        quality: 'optimal',
        outcome: 'Publicáis en fecha y puedes facturar la Fase 2 aparte.',
        feedback: 'Es el equilibrio perfecto entre actitud positiva y límite profesional: respetas la fecha acordada y das opción clara de ampliación con presupuesto.'
      },
      {
        id: 'opt-3',
        label: 'Responder secamente que el contrato está cerrado y que no se toca nada.',
        quality: 'regular',
        outcome: 'Se enfría la relación aunque tengas razón técnica.',
        feedback: 'Mantener el alcance es correcto, pero siempre conviene ofrecer el camino para añadirlo mediante presupuesto adicional.'
      }
    ]
  },
  {
    id: 'asesoria-garantia',
    title: '«¿Me garantizas que saldré el primero en Google?»',
    business: 'Asesoría fiscal (Sevilla)',
    context: 'El gerente busca una web nueva para captar pymes y pregunta por resultados de buscadores.',
    clientQuote: 'Si te contrato la web nueva, ¿en un mes aparecemos los primeros cuando busquen asesoría fiscal?',
    options: [
      {
        id: 'opt-1',
        label: 'Prometer que sí para cerrar la venta rápido.',
        quality: 'risky',
        outcome: 'Incumplimiento garantizado y reclamación segura al mes siguiente.',
        feedback: 'Nadie controla el algoritmo de Google ni puede prometer el puesto número uno en un mes. Hacer falsas promesas destruye tu reputación.'
      },
      {
        id: 'opt-2',
        label: 'Explicar con honestidad la diferencia entre base técnica SEO (sí incluida) y estrategia continuada de contenidos y reputación.',
        quality: 'optimal',
        outcome: 'Ganas credibilidad real y abres la puerta a un trabajo periódico.',
        feedback: 'La transparencia desarma falsas expectativas. Aclaras que dejas una base rápida y bien estructurada, y explicas qué acciones adicionales se necesitan a medio plazo.'
      },
      {
        id: 'opt-3',
        label: 'Decir que tú solo haces código y que Google no es asunto tuyo.',
        quality: 'regular',
        outcome: 'Pierdes valor percibido como profesional web.',
        feedback: 'Aunque no vendas una campaña SEO completa, un desarrollador profesional sí debe cuidar estructura semántica, velocidad, títulos y metadatos.'
      }
    ]
  }
];

export interface ProjectTask {
  id: string;
  label: string;
  idealPhase: 1 | 2 | 3 | 4;
  hours: number;
  trapNote: string;
}

export const PROJECT_SIMULATOR_TASKS: ProjectTask[] = [
  {
    id: 't-briefing',
    label: 'Cerrar briefing, alcance y recibir anticipo',
    idealPhase: 1,
    hours: 3,
    trapNote: 'Nunca empieces a diseñar ni maquetar sin objetivos definidos y anticipo confirmado.'
  },
  {
    id: 't-materiales',
    label: 'Recopilar textos, logotipo y fotografías reales',
    idealPhase: 1,
    hours: 2,
    trapNote: 'Diseñar con textos inventados obliga a rehacer maquetación cuando llegan los reales.'
  },
  {
    id: 't-diseno',
    label: 'Presentar estructura y diseño visual (Revisión 1)',
    idealPhase: 2,
    hours: 9,
    trapNote: 'Validar el diseño antes de programar evita cambios caros en el código.'
  },
  {
    id: 't-desarrollo',
    label: 'Maquetación responsive en Astro/WordPress y formulario',
    idealPhase: 3,
    hours: 14,
    trapNote: 'El desarrollo funciona mucho más rápido cuando el diseño y los textos ya están aprobados.'
  },
  {
    id: 't-qa',
    label: 'Pruebas en móvil, accesibilidad, SEO y Revisión 2',
    idealPhase: 3,
    hours: 5,
    trapNote: 'No se debe publicar sin comprobar formularios, enlaces y comportamiento móvil.'
  },
  {
    id: 't-publicacion',
    label: 'Copia previa, DNS, SSL, publicación y formación',
    idealPhase: 4,
    hours: 3,
    trapNote: 'La publicación y el traspaso ocurren al final tras cobrar el hito de cierre.'
  }
];
