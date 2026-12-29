import type { Module } from '../../lib/types';

export const module01: Module = {
  slug: 'empezar-como-freelance',
  number: '01',
  title: 'Empezar como freelance',
  shortTitle: 'Empezar',
  phase: 'Fundamentos',
  description:
    'Comprende qué implica trabajar por cuenta propia en diseño y desarrollo web, qué servicios tienen demanda real y cómo dar tus primeros pasos con criterio y sin improvisar.',
  objectives: [
    'Distinguir con claridad entre freelance, autónomo, empleado y agencia.',
    'Identificar qué servicios puedes ofrecer desde el primer día según tu nivel actual.',
    'Definir una especialización inicial y una propuesta de valor comprensible para clientes reales.',
    'Evitar los errores típicos que frenan la rentabilidad durante el primer año.'
  ],
  estimatedTime: '2 h 15 min',
  level: 'Inicial',
  lessons: [
    {
      slug: 'que-significa-trabajar-como-freelance',
      order: 1,
      title: 'Qué significa trabajar como freelance',
      summary: 'Ser freelance no consiste solo en programar o diseñar sin jefe: significa dirigir una microempresa de servicios digitales.',
      duration: '14 min',
      blocks: [
        {
          type: 'paragraph',
          text: 'Cuando trabajas como empleado en una empresa, alguien busca al cliente, negocia el precio, define la fecha de entrega, revisa el trabajo y se ocupa de cobrar. Tú te centras principalmente en ejecutar una parte concreta: maquetar, diseñar o mantener código. Como freelance asumes todo ese circuito completo.'
        },
        {
          type: 'paragraph',
          text: 'Puedes imaginarlo como la diferencia entre ser cocinero en un restaurante ajeno y abrir tu propia cocina de encargos. Saber cocinar bien es imprescindible, pero si no compras ingredientes a buen precio, no contestas a tiempo a quien reserva y no llevas las cuentas, la cocina no sobrevive.'
        },
        {
          type: 'list',
          title: 'Las cinco funciones reales de un web freelance',
          items: [
            'Producción técnica y visual: diseñar interfaces, maquetar, configurar CMS, optimizar rendimiento y publicar.',
            'Captación comercial: explicar qué haces, conversar con negocios y generar oportunidades constantes.',
            'Venta y presupuestos: detectar necesidades, calcular horas y márgenes y defender tus precios con serenidad.',
            'Gestión de proyectos: pedir materiales, organizar entregas, controlar revisiones y cumplir plazos.',
            'Administración y soporte: facturar, registrar gastos, cuidar contratos y atender el mantenimiento posterior.'
          ]
        },
        {
          type: 'example',
          title: 'Una semana realista frente a la expectativa habitual',
          business: 'Estudio unipersonal de diseño web',
          text: 'En una semana de 40 horas, un freelance equilibrado no pasa las 40 horas escribiendo código. Suele dedicar entre 20 y 24 horas a trabajo facturable de proyecto, 6 horas a captación y propuestas, 4 horas a reuniones y soporte, 3 horas a administración y 3 horas a formación o mejora de procesos.'
        },
        {
          type: 'notice',
          tone: 'info',
          title: 'Idea clave para empezar',
          text: 'No necesitas ser un experto mundial en todas las áreas desde el primer día. Basta con reservar un bloque fijo en tu semana para cada función y no abandonar la captación cuando estás ocupado con un proyecto.'
        }
      ],
      exercise: {
        title: 'Tu reparto semanal de tiempo',
        instructions: 'Escribe en una hoja cuántas horas reales tienes disponibles a la semana y distribúyelas entre producción, captación, reuniones, administración y aprendizaje.',
        deliverable: 'Un horario semanal orientativo con bloques concretos de mañana y tarde.'
      }
    },
    {
      slug: 'diferencias-freelance-autonomo-empleado-agencia',
      order: 2,
      title: 'Diferencias entre freelance, autónomo, empleado y agencia',
      summary: 'Aclara los términos laborales y de negocio que suelen mezclarse en España cuando alguien empieza.',
      duration: '12 min',
      blocks: [
        {
          type: 'paragraph',
          text: 'Es muy común confundir «freelance» con «autónomo», aunque no significan exactamente lo mismo. «Freelance» describe una forma de trabajar (colaborar de manera independiente por proyectos o encargos). «Autónomo» es la figura administrativa y fiscal en España (estar dado de alta en el Régimen Especial de Trabajadores Autónomos y en Hacienda para facturar legalmente).'
        },
        {
          type: 'table',
          caption: 'Comparativa práctica entre modalidades de trabajo en el sector web',
          headers: ['Modalidad', 'Quién busca al cliente', 'Estructura de ingresos', 'Riesgo y control'],
          rows: [
            ['Empleado', 'La empresa empleadora', 'Salario fijo mensual con pagas y vacaciones', 'Menor riesgo, menor control sobre proyectos y horarios'],
            ['Freelance / Autónomo', 'Tú mismo o colaboraciones', 'Facturación por proyecto, bolsa de horas o cuotas mensuales', 'Riesgo medio-alto, control total sobre clientes y tarifas'],
            ['Agencia pequeña', 'Equipo comercial o dirección', 'Facturación recurrente y proyectos de mayor tamaño', 'Mayor capacidad y estructura, mayores costes fijos y gestión de equipo']
          ]
        },
        {
          type: 'paragraph',
          text: 'También existe una situación intermedia muy habitual al empezar: trabajar por cuenta ajena mientras se realizan los primeros proyectos externos compatibles con tu contrato, o colaborar como freelance para agencias que necesitan apoyo puntual en picos de trabajo.'
        },
        {
          type: 'notice',
          tone: 'caution',
          title: 'Nota informativa',
          text: 'Antes de facturar de manera habitual en España, comprueba los requisitos de alta en Seguridad Social y Agencia Tributaria o consulta con una gestoría. En el módulo 10 tienes los enlaces oficiales y una explicación didáctica.'
        }
      ],
      exercise: {
        title: 'Define tu punto de partida',
        instructions: 'Evalúa tu situación actual (estudios, empleo actual, ahorros y disponibilidad) y escribe qué modalidad tiene sentido para los próximos seis meses.',
        deliverable: 'Un párrafo con tu punto de partida, el tiempo disponible y tu objetivo realista a seis meses.'
      }
    },
    {
      slug: 'ventajas-y-dificultades-del-trabajo-independiente',
      order: 3,
      title: 'Ventajas y dificultades del trabajo independiente',
      summary: 'Una mirada honesta a lo mejor y lo más exigente de vivir del diseño y desarrollo web por tu cuenta.',
      duration: '11 min',
      blocks: [
        {
          type: 'paragraph',
          text: 'Trabajar por tu cuenta ofrece libertad real, pero no elimina el esfuerzo ni la disciplina. Quien empieza con expectativas irreales suele frustrarse en cuanto llega el primer mes con pocos ingresos o un cliente complicado.'
        },
        {
          type: 'table',
          caption: 'Balance realista del día a día freelance',
          headers: ['Ventajas reales', 'Dificultades que debes prever'],
          rows: [
            ['Elegir qué proyectos y clientes aceptas', 'Ingresos variables al principio si no tienes cuotas recurrentes'],
            ['Aprender negocio, ventas y estrategia directamente', 'Dificultad para desconectar fuera del horario laboral'],
            ['Techo de ingresos más flexible que un salario fijo', 'Asumes vacaciones, bajas y equipos por tu cuenta'],
            ['Organizar tus horarios según tu productividad', 'Soledad profesional si no cultivas comunidad o colaboradores']
          ]
        },
        {
          type: 'example',
          title: 'El colchón de tranquilidad',
          business: 'Planificación financiera básica',
          text: 'Lucía pasó de trabajar en una consultora a ser freelance con cuatro meses de gastos básicos ahorrados. Durante el primer trimestre solo facturó 1.100 €, pero no tuvo que aceptar un proyecto mal pagado de 350 € por desesperación. En el quinto mes cerró dos webs de servicios y un mantenimiento mensual.'
        },
        {
          type: 'list',
          title: 'Cómo suavizar las dificultades desde el inicio',
          items: [
            'Mantén un horario de cierre claro y evita responder mensajes comerciales a medianoche.',
            'Crea un fondo de reserva para gastos fijos e impuestos antes de gastar todo lo cobrado.',
            'Construye ingresos recurrentes mediante mantenimiento, soporte o mejoras continuas.',
            'Habla con otros profesionales del sector para contrastar presupuestos y dudas.'
          ]
        }
      ],
      exercise: {
        title: 'Tu red de seguridad mínima',
        instructions: 'Calcula tus gastos personales básicos mensuales y multiplícalos por cuatro para estimar tu colchón de tranquilidad. Anota también qué dos reglas de horario vas a proteger.',
        deliverable: 'Cifra de colchón objetivo y dos normas de jornada laboral.'
      }
    },
    {
      slug: 'que-conocimientos-necesitas-para-comenzar',
      order: 4,
      title: 'Qué conocimientos necesitas para comenzar',
      summary: 'Aprende a distinguir lo imprescindible para entregar tu primera web profesional de lo que puedes aprender más adelante.',
      duration: '15 min',
      blocks: [
        {
          type: 'paragraph',
          text: 'Uno de los mayores frenos al empezar es la sensación de «todavía me falta estudiar otro framework». La mayoría de negocios locales y pymes no te pagan por usar la tecnología más exótica del mercado, sino por resolver un problema concreto: tener una web clara, rápida, fiable, adaptada a móvil y fácil de gestionar.'
        },
        {
          type: 'list',
          title: 'Base técnica mínima para vender con garantías',
          items: [
            'HTML semántico y accesibilidad básica (encabezados ordenados, contraste, etiquetas de formulario).',
            'CSS moderno y diseño responsive real (pensar primero en móvil y probar varios tamaños).',
            'Dominio de al menos una herramienta de construcción web: Astro para webs rápidas y estáticas, o WordPress bien configurado para clientes que necesitan editar contenidos.',
            'Gestión básica de dominios, DNS, hosting, correo profesional y certificados SSL.',
            'Rendimiento básico: optimización de imágenes, pesos ligeros y carga rápida.'
          ]
        },
        {
          type: 'list',
          title: 'Base no técnica que multiplica tus resultados',
          items: [
            'Saber explicar conceptos sencillos sin tecnicismos innecesarios.',
            'Redactar mensajes claros y ordenar la información de una página según el objetivo del negocio.',
            'Tomar notas en reuniones y confirmar acuerdos por escrito.',
            'Organizar archivos, copias de seguridad y contraseñas de forma ordenada.'
          ]
        },
        {
          type: 'notice',
          tone: 'info',
          title: 'La regla del nivel suficiente',
          text: 'Si ya sabes diseñar y publicar una web de cinco páginas que carga rápido, se ve bien en el móvil y envía un formulario sin fallos, ya tienes base suficiente para atender a tus primeros clientes.'
        }
      ],
      exercise: {
        title: 'Autoevaluación honesta de habilidades',
        instructions: 'Puntúa del 1 al 5 tu nivel en HTML/CSS, responsive, Astro o WordPress, DNS/hosting, redacción de contenidos, ventas y organización. Identifica las dos áreas más débiles.',
        deliverable: 'Lista priorizada con tus dos puntos fuertes actuales y tus dos prioridades de mejora para este mes.'
      }
    },
    {
      slug: 'servicios-que-puede-ofrecer-un-freelance-web',
      order: 5,
      title: 'Qué servicios puede ofrecer un diseñador o desarrollador web',
      summary: 'Descubre un catálogo de servicios reales que resuelven problemas cotidianos de empresas y autónomos.',
      duration: '14 min',
      blocks: [
        {
          type: 'paragraph',
          text: 'Muchos profesionales escriben en su web «Hago diseño y desarrollo web a medida». Al dueño de una clínica o de un taller eso le resulta demasiado abstracto. Los clientes compran soluciones concretas a necesidades que ya reconocen.'
        },
        {
          type: 'table',
          caption: 'Catálogo habitual de servicios con demanda estable',
          headers: ['Servicio', 'Qué resuelve para el cliente', 'Complejidad inicial'],
          rows: [
            ['Landing page de captación', 'Recibir contactos o reservas para una campaña o servicio concreto', 'Baja'],
            ['Web corporativa o de servicios', 'Transmitir confianza, explicar qué hace la empresa y facilitar el contacto', 'Baja - Media'],
            ['Rediseño web', 'Modernizar una web antigua, lenta o mal adaptada al móvil', 'Media'],
            ['Tienda online (e-commerce)', 'Vender productos o bonos de servicio con pagos y envíos claros', 'Media - Alta'],
            ['Optimización técnica y velocidad', 'Mejorar tiempos de carga, Core Web Vitals y errores visibles', 'Media'],
            ['Mantenimiento mensual', 'Tranquilidad, actualizaciones, copias de seguridad y pequeños cambios', 'Baja (recurrente)']
          ]
        },
        {
          type: 'paragraph',
          text: 'Al principio es preferible ofrecer dos o tres servicios bien definidos que intentar abarcar aplicaciones móviles, branding completo, publicidad de pago, redes sociales y comercio electrónico complejo al mismo tiempo.'
        },
        {
          type: 'example',
          title: 'Empaquetar un servicio sencillo',
          business: 'Comercio local de muebles',
          text: 'En lugar de vender «desarrollo en Astro», ofrece: «Web de catálogo para mostrar tus productos con botón directo de consulta por WhatsApp, ficha en Google y adaptación completa a móvil».'
        }
      ],
      exercise: {
        title: 'Tu menú inicial de servicios',
        instructions: 'Elige exactamente tres servicios que ya podrías ejecutar con seguridad: uno de entrada (más rápido y económico), uno principal (tu proyecto tipo) y uno recurrente (mantenimiento o soporte).',
        deliverable: 'Tres fichas breves con nombre del servicio, problema que resuelve y qué incluye.'
      }
    },
    {
      slug: 'como-elegir-una-especializacion',
      order: 6,
      title: 'Cómo elegir una especialización',
      summary: 'Especializarte te permite presupuestar mejor, trabajar más rápido y destacar frente a generalistas que compiten solo por precio.',
      duration: '12 min',
      blocks: [
        {
          type: 'paragraph',
          text: 'Cuando empiezas temes que especializarte te haga perder clientes. En la práctica suele ocurrir lo contrario: cuando una clínica dental ve un diseñador que ya conoce qué dudas tiene un paciente, qué textos necesita y cómo integrar un sistema de citas, siente que no tiene que educarte desde cero.'
        },
        {
          type: 'list',
          title: 'Tres formas prácticas de especializarte',
          items: [
            'Por sector de cliente: clínicas, restaurantes, despachos profesionales, academias, reformas o comercios locales.',
            'Por tipo de problema o entregable: webs ultrarrápidas con Astro, optimización de rendimiento en WordPress o landing pages de conversión.',
            'Por fase del negocio: primera web para negocios nuevos o rediseños completos para empresas consolidadas.'
          ]
        },
        {
          type: 'paragraph',
          text: 'La especialización no es un contrato de por vida. Puedes elegir una hipótesis de enfoque durante seis meses, probar si te gusta trabajar con ese perfil y si hay presupuesto suficiente, y ajustar después con datos reales.'
        },
        {
          type: 'example',
          title: 'Especialización por necesidad concreta',
          business: 'Restaurantes y cafeterías de barrio',
          text: 'Sergio empezó haciendo webs para todo tipo de negocios. Después de diseñar tres webs para restaurantes descubrió que todos necesitaban lo mismo: carta digital legible sin descargar PDF pesados, botón visible de reserva, horarios actualizados y mapa claro. Creó una metodología propia que redujo sus horas por proyecto a la mitad.'
        }
      ],
      exercise: {
        title: 'Cruza afinidad y mercado',
        instructions: 'Escribe tres tipos de negocios que entiendas bien o a los que tengas acceso cercano y responde: ¿tienen web mejorable?, ¿ganan dinero con cada cliente nuevo?, ¿saben valorar una solución profesional?',
        deliverable: 'Tu especialización candidata para los próximos seis meses y una razón de peso.'
      }
    },
    {
      slug: 'como-encontrar-una-propuesta-de-valor',
      order: 7,
      title: 'Cómo encontrar una propuesta de valor',
      summary: 'Redacta en una sola frase qué haces, para quién lo haces y qué resultado práctico obtiene el cliente.',
      duration: '12 min',
      blocks: [
        {
          type: 'paragraph',
          text: 'Una propuesta de valor no es un eslogan grandilocuente como «Transformamos ideas en experiencias digitales innovadoras». Eso no dice nada concreto y podría estar en la web de mil competidores. Una buena propuesta de valor se entiende en cinco segundos.'
        },
        {
          type: 'template',
          title: 'Fórmula clara de propuesta de valor',
          note: 'Rellena los corchetes con lenguaje cotidiano, sin tecnicismos.',
          content: 'Ayudo a [tipo de negocio o cliente] a [resultado concreto o problema resuelto] mediante [servicio principal], sin [fricción o preocupación habitual].'
        },
        {
          type: 'table',
          caption: 'Comparación entre mensajes genéricos y propuestas concretas',
          headers: ['Mensaje vago', 'Propuesta de valor comprensible'],
          rows: [
            ['Diseñador web creativo y apasionado', 'Diseño webs rápidas y claras para clínicas de fisioterapia que necesitan recibir más citas desde el móvil'],
            ['Soluciones integrales de desarrollo frontend', 'Creo webs corporativas ligeras con Astro para empresas de servicios que quieren cargar al instante y dejar de perder consultas'],
            ['Hago tiendas online y páginas a medida', 'Ayudo a comercios locales a vender por internet con tiendas sencillas de actualizar y formación incluida']
          ]
        },
        {
          type: 'notice',
          tone: 'info',
          title: 'Prueba de lectura en voz alta',
          text: 'Léela en voz alta a alguien que no trabaje en tecnología. Si entiende al instante a qué te dedicas y a quién podrías recomendarle, vas por buen camino.'
        }
      ],
      exercise: {
        title: 'Redacta tres versiones de tu frase',
        instructions: 'Escribe tres versiones de tu propuesta de valor usando la fórmula anterior: una orientada al sector, otra al problema y otra al tipo de entregable.',
        deliverable: 'La versión final elegida para tu web, correo y perfil de LinkedIn.'
      }
    },
    {
      slug: 'como-empezar-sin-tener-clientes',
      order: 8,
      title: 'Cómo empezar sin tener clientes',
      summary: 'Construye impulso, credibilidad y tus primeras conversaciones comerciales partiendo de cero.',
      duration: '14 min',
      blocks: [
        {
          type: 'paragraph',
          text: 'Todo freelance ha tenido exactamente cero clientes el primer día. El error habitual es quedarse meses preparando el logotipo, la tipografía de la web propia y una tarjeta de visita perfecta antes de hablar con una sola empresa.'
        },
        {
          type: 'list',
          title: 'Hoja de ruta práctica para tus primeros 30 días',
          items: [
            'Semana 1: elige tus tres servicios, escribe tu propuesta de valor y prepara dos proyectos de muestra bien presentados.',
            'Semana 2: publica una web sencilla de presentación (una sola página bien estructurada basta al principio) y actualiza tu perfil profesional.',
            'Semana 3: elabora una lista de 25 negocios reales con webs mejorables y 10 contactos cercanos (conocidos, excompañeros, pequeños comercios del entorno).',
            'Semana 4: inicia conversaciones honestas ofreciendo un análisis breve y útil, sin presionar ni enviar mensajes idénticos en masa.'
          ]
        },
        {
          type: 'example',
          title: 'El primer encargo nace de tu círculo próximo',
          business: 'Despacho de arquitectura pequeño',
          text: 'En vez de esperar un mes a que Google posicionara su web nueva, Marta envió un mensaje directo a cinco antiguos compañeros de clase y familiares con negocios. El primo de una amiga necesitaba actualizar la web de su estudio de reformas. No fue un proyecto gigante (950 €), pero le dio su primer caso real y un testimonio auténtico.'
        },
        {
          type: 'paragraph',
          text: 'Si colaboras con un negocio cercano o una asociación para ganar tu primer caso de estudio, deja siempre claro el alcance, el plazo y la posibilidad de publicar el trabajo y pedir una reseña sincera si quedan satisfechos.'
        }
      ],
      exercise: {
        title: 'Lista de tus primeros 15 contactos',
        instructions: 'Haz dos columnas: 5 contactos de confianza que conocen tu seriedad y 10 negocios reales de tu ciudad cuya web actual tenga algún fallo visible (lenta, no adaptada a móvil, datos confusos).',
        deliverable: 'Una tabla con nombre del negocio, enlace a su web y un punto concreto de mejora.'
      }
    },
    {
      slug: 'errores-habituales-de-los-principiantes',
      order: 9,
      title: 'Errores habituales de los principiantes',
      summary: 'Aprende a reconocer con antelación los tropiezos que más dinero y energía hacen perder al empezar.',
      duration: '12 min',
      blocks: [
        {
          type: 'paragraph',
          text: 'Casi todos los problemas serios de un primer año freelance tienen el mismo origen: miedo a decir que no, falta de acuerdos por escrito y optimismo exagerado al estimar tiempos.'
        },
        {
          type: 'table',
          caption: 'Errores frecuentes y alternativa profesional',
          headers: ['Error habitual', 'Consecuencia real', 'Qué hacer en su lugar'],
          rows: [
            ['No cobrar anticipo', 'El cliente desaparece o retrasa el proyecto meses', 'Solicitar 40 % o 50 % al confirmar el inicio'],
            ['Revisiones ilimitadas', 'El proyecto se alarga sin fin y cae tu tarifa por hora', 'Incluir 2 rondas cerradas y presupuestar extras'],
            ['Presupuestar «a ojo»', 'Trabajas el doble de las horas cobradas', 'Desglosar tareas, añadir margen y revisiones'],
            ['Empezar sin briefing ni textos', 'Semanas paradas esperando fotos o información', 'Acordar fechas de entrega de material antes de arrancar'],
            ['Hablar solo en jerga técnica', 'El cliente no entiende el valor y compara solo precios', 'Traducir cada tarea a beneficios de negocio'],
            ['Abandonar la captación al tener trabajo', 'Terminas el proyecto y llegan dos meses en blanco', 'Reservar cada semana un bloque breve de visibilidad']
          ]
        },
        {
          type: 'notice',
          tone: 'caution',
          title: 'Regla de oro',
          text: 'Un proyecto barato con condiciones difusas suele dar muchos más problemas y menos referencias que un proyecto bien presupuestado con límites claros desde el primer día.'
        }
      ],
      exercise: {
        title: 'Tu lista de límites no negociables',
        instructions: 'Elige cuatro condiciones de trabajo que aplicarás en todos tus proyectos desde ahora (por ejemplo: anticipo, número de rondas de revisión, canal de comunicación y entrega de materiales).',
        deliverable: 'Un documento breve con tus cuatro reglas básicas de trabajo.'
      }
    }
  ]
};
