import type { Module } from '../../lib/types';

export const module08: Module = {
  slug: 'revisiones-y-gestion-de-clientes',
  number: '08',
  title: 'Revisiones y gestión de clientes',
  shortTitle: 'Clientes',
  phase: 'Ejecución y entrega',
  description:
    'Aprende a mantener relaciones serenas y profesionales cuando surgen cambios, retrasos, bloqueos de materiales o desacuerdos, apoyándote en conversaciones reales simuladas.',
  objectives: [
    'Poner límites amables y firmes en las rondas de diseño.',
    'Distinguir con justicia entre un error propio y un cambio de alcance.',
    'Responder con temple ante clientes indecisos, reclamaciones o falta de materiales.',
    'Evitar conflictos mediante comunicación preventiva y escrita.'
  ],
  estimatedTime: '2 h 25 min',
  level: 'Intermedio',
  lessons: [
    {
      slug: 'gestionar-revisiones-de-diseno',
      order: 1,
      title: 'Cómo gestionar las revisiones de diseño',
      summary: 'Guía las revisiones con preguntas concretas para recibir feedback accionable y no opiniones vagas.',
      duration: '12 min',
      blocks: [
        {
          type: 'paragraph',
          text: 'Si preguntas «¿te gusta?», recibirás opiniones personales y cambios arbitrarios. Si preguntas «¿queda claro el servicio principal?, ¿ves algún dato incorrecto?, ¿falta alguna duda habitual de tus clientes?», obtendrás comentarios mucho más útiles.'
        }
      ],
      exercise: {
        title: 'Tres preguntas para cada revisión',
        instructions: 'Prepara el correo breve que acompaña tu enlace de pruebas para dirigir el feedback del cliente.',
        deliverable: 'Guía de revisión reutilizable.'
      }
    },
    {
      slug: 'establecer-limites-de-modificaciones',
      order: 2,
      title: 'Cómo establecer límites de modificaciones',
      summary: 'Los límites claros no alejan a buenos clientes: les dan seguridad y previsibilidad.',
      duration: '11 min',
      blocks: [
        {
          type: 'dialogue',
          title: 'Conversación simulada: tercera ronda de cambios no incluida',
          turns: [
            { speaker: 'Cliente', text: 'Estaba mirando la web con mi pareja y nos gustaría cambiar toda la paleta de colores y rehacer el orden de la portada.' },
            { speaker: 'Freelance', text: 'Entiendo que queráis darle una vuelta. Como ya completamos las dos rondas de revisión incluidas y el diseño anterior estaba aprobado, puedo hacer ese nuevo enfoque sin problema: serían unas 6 horas de trabajo (270 € + impuestos) y desplazaría la publicación cuatro días. ¿Preferís aprobar ese extra o mantenemos la versión actual para salir en fecha?' }
          ]
        }
      ],
      exercise: {
        title: 'Practica el tono firme y amable',
        instructions: 'Reescribe la frase «Esto ya no entra, te lo tengo que cobrar» en un tono profesional que dé dos opciones claras al cliente.',
        deliverable: 'Respuesta alternativa de dos opciones.'
      }
    },
    {
      slug: 'distinguir-errores-de-cambios-de-alcance',
      order: 3,
      title: 'Cómo distinguir entre errores y cambios de alcance',
      summary: 'Asume rápido y sin excusas los errores propios; presupuesta siempre lo nuevo o modificado tras aprobar.',
      duration: '11 min',
      blocks: [
        {
          type: 'table',
          caption: 'Criterio claro y justo para clasificar cualquier petición',
          headers: ['Error técnico o propio (sin coste)', 'Cambio de alcance (se presupuesta)'],
          rows: [
            ['El formulario no envía el correo o da error', 'Añadir un nuevo formulario de reserva con pagos'],
            ['Un botón se descuadra en el móvil', 'Rediseñar toda una sección ya aprobada'],
            ['Una errata en un texto que te pasaron bien', 'Cambiar textos tres veces o añadir una página nueva']
          ]
        }
      ],
      exercise: {
        title: 'Clasifica cuatro situaciones',
        instructions: 'Clasifica si son error o cambio de alcance: a) enlace roto al mapa, b) añadir inglés a la web, c) imagen que no carga en Safari, d) añadir sección de testimonios que no estaba en la propuesta.',
        deliverable: 'Clasificación justificada en una línea cada una.'
      }
    },
    {
      slug: 'gestionar-clientes-indecisos',
      order: 4,
      title: 'Cómo gestionar clientes indecisos',
      summary: 'Demasiadas opciones paralizan: presenta como máximo dos alternativas claras con tu recomendación razonada.',
      duration: '11 min',
      blocks: [
        {
          type: 'paragraph',
          text: 'Cuando alguien no logra decidirse entre tonos, tipografías o estructuras, ayúdale acotando el abanico y explicando qué opción cumple mejor el objetivo de sus propios usuarios.'
        },
        {
          type: 'dialogue',
          title: 'Conversación simulada: cliente dudando sobre la portada',
          turns: [
            { speaker: 'Cliente', text: 'No sé si me convence más poner un vídeo de fondo, tres fotos o el texto grande.' },
            { speaker: 'Freelance', text: 'Para vuestro público que entra casi siempre desde el móvil, un vídeo pesado ralentiza la carga y distrae del botón de reserva. Te recomiendo una foto nítida principal con titular claro y botón arriba. Si queréis, comparamos la versión con foto única frente a la composición con dos fotos pequeñas y elegís.' }
          ]
        }
      ],
      exercise: {
        title: 'Técnica de las dos opciones',
        instructions: 'Redacta cómo guiarías a un cliente que pide «cinco versiones distintas de logotipo o cabecera para ir viendo».',
        deliverable: 'Respuesta diplomática orientando la decisión.'
      }
    },
    {
      slug: 'comunicar-problemas-tecnicos',
      order: 5,
      title: 'Cómo comunicar problemas técnicos',
      summary: 'Habla de impacto y solución en lugar de esconderte detrás de excusas o jerga incomprensible.',
      duration: '11 min',
      blocks: [
        {
          type: 'list',
          title: 'Fórmula de tres pasos ante cualquier incidencia',
          items: [
            'Qué está pasando en lenguaje sencillo (sin culpar ni dramatizar).',
            'Qué estás haciendo ahora mismo para resolverlo o qué solución propones.',
            'Cuándo volverás a dar una actualización concreta.'
          ]
        }
      ],
      exercise: {
        title: 'Redacta un aviso de incidencia',
        instructions: 'Imagina que el proveedor de hosting ha tenido una caída temporal de 40 minutos. Escribe el mensaje tranquilizador para tu cliente.',
        deliverable: 'Mensaje de 5 líneas claro y honesto.'
      }
    },
    {
      slug: 'responder-ante-retrasos',
      order: 6,
      title: 'Cómo responder ante retrasos',
      summary: 'Gestiona tanto los retrasos propios como los provocados por falta de respuesta del cliente.',
      duration: '11 min',
      blocks: [
        {
          type: 'dialogue',
          title: 'Conversación simulada: el cliente pide entregar antes pese al retraso en materiales',
          turns: [
            { speaker: 'Cliente', text: 'Acabo de mandarte las fotos que faltaban. ¿Seguimos manteniendo la publicación para este viernes?' },
            { speaker: 'Freelance', text: 'Gracias por enviarlas, ya las he descargado. Como necesitamos editarlas, optimizar su peso, integrarlas y probarlas en móvil, no llegamos con garantías a este viernes. La nueva fecha segura para publicar con todo revisado es el miércoles próximo a las 12:00. ¿Te parece bien?' }
          ]
        }
      ],
      exercise: {
        title: 'Prepara tu respuesta de reprogramación',
        instructions: 'Escribe un correo respetuoso que proteja tu fin de semana sin culpar al cliente.',
        deliverable: 'Plantilla breve de ajuste de calendario.'
      }
    },
    {
      slug: 'como-gestionar-reclamaciones',
      order: 7,
      title: 'Cómo gestionar reclamaciones',
      summary: 'Baja la tensión primero, escucha con objetividad y apóyate en hechos y acuerdos escritos.',
      duration: '12 min',
      blocks: [
        {
          type: 'list',
          title: 'Pasos para resolver una queja sin escalar el conflicto',
          items: [
            'No respondas en caliente: lee dos veces y respira antes de contestar.',
            'Reconoce el malestar del cliente sin asumir culpas falsas («entiendo que te preocupe ver esto»).',
            'Revisa el alcance aprobado y diferencia hechos objetivos de sensaciones.',
            'Propón una salida concreta en una llamada breve si el correo empieza a alargarse.'
          ]
        }
      ],
      exercise: {
        title: 'Respuesta de desescalada',
        instructions: 'Imagina que un cliente escribe enfadado diciendo «la web no trae clientes y lleva una semana publicada». Redacta una respuesta calmada explicando cómo se genera tráfico y qué revisaréis.',
        deliverable: 'Respuesta constructiva de un párrafo.'
      }
    },
    {
      slug: 'clientes-que-no-entregan-materiales',
      order: 8,
      title: 'Cómo trabajar con clientes que no entregan los materiales',
      summary: 'Evita proyectos zombis abiertos durante medio año con fechas límite y cláusula de pausa.',
      duration: '12 min',
      blocks: [
        {
          type: 'paragraph',
          text: 'El retraso más común en diseño web no es de código: es esperar textos, fotos y aprobaciones. Para no quedarte atrapado, ofrece ayuda práctica (por ejemplo, una entrevista breve para redactar borradores) y establece una cláusula clara de pausa si el proyecto se detiene más de 30 días.'
        },
        {
          type: 'template',
          title: 'Recordatorio amable de materiales pendientes',
          content: 'Hola, [Nombre]. Te escribo para recordar que tenemos en pausa la fase de [maquetación / publicación] a la espera de [lista exacta: 4 fotos del equipo y textos de servicios]. Cuando los tengas me los subes a la carpeta compartida y retomamos. Si prefieres que prepare yo un borrador a partir de una llamada de 20 minutos, dímelo y lo agendamos.'
        }
      ],
      exercise: {
        title: 'Cláusula de proyecto en pausa',
        instructions: 'Redacta tres líneas para añadir a tus presupuestos explicando qué ocurre si el cliente no entrega material durante más de 30 días.',
        deliverable: 'Cláusula respetuosa de reactivación.'
      }
    },
    {
      slug: 'mantener-una-comunicacion-profesional',
      order: 9,
      title: 'Cómo mantener una comunicación profesional',
      summary: 'Pequeñas reglas de escritura y trato que elevan la percepción de todo tu trabajo.',
      duration: '10 min',
      blocks: [
        {
          type: 'list',
          title: 'Claves de estilo profesional',
          items: [
            'Asuntos de correo descriptivos: «Web Clínica Alborada — Enlace de revisión fase 1».',
            'Un tema principal por correo y preguntas numeradas para facilitar respuestas rápidas.',
            'Confirmar siempre por escrito lo que se acordó de palabra.',
            'Evitar ironía, prisas o frases defensivas.'
          ]
        }
      ],
      exercise: {
        title: 'Reescribe un correo desordenado',
        instructions: 'Convierte un párrafo largo con cuatro dudas mezcladas en un correo limpio con asunto claro y lista numerada.',
        deliverable: 'Versión mejorada de lectura en 20 segundos.'
      }
    },
    {
      slug: 'como-evitar-conflictos',
      order: 10,
      title: 'Cómo evitar conflictos',
      summary: 'La mayoría de conflictos no nacen por maldad, sino por expectativas no alineadas desde el inicio.',
      duration: '10 min',
      blocks: [
        {
          type: 'checklist',
          title: 'Prevención real de conflictos',
          items: [
            'Alcance y exclusiones siempre por escrito antes de cobrar el anticipo.',
            'Expectativas honestas sobre resultados (una web no garantiza ventas mágicas por sí sola).',
            'Revisiones, plazos y propiedad del dominio aclarados desde el primer día.',
            'Comunicación proactiva antes de que el cliente tenga que preguntar «¿cómo vamos?».'
          ]
        }
      ],
      exercise: {
        title: 'Tu revisión preventiva',
        instructions: 'Repasa tus últimos acuerdos o prácticas y señala qué punto concreto deberías aclarar antes en el próximo proyecto.',
        deliverable: 'Regla preventiva para añadir a tu reunión inicial.'
      }
    }
  ]
};
