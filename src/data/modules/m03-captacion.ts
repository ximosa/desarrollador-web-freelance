import type { Module } from '../../lib/types';

export const module03: Module = {
  slug: 'captacion-de-clientes',
  number: '03',
  title: 'Captación de clientes',
  shortTitle: 'Captación',
  phase: 'Captación y ventas',
  description:
    'Aprende a detectar empresas con necesidades reales, contactar con educación y método, preparar reuniones iniciales y descartar clientes problemáticos.',
  objectives: [
    'Dominar canales realistas de captación para negocios locales y empresas de servicios.',
    'Analizar una empresa antes de contactarla para ofrecer un mensaje relevante y personalizado.',
    'Utilizar plantillas de primer contacto y seguimiento sin sonar agresivo ni spam.',
    'Reconocer señales de alerta que indican cuándo conviene declinar un proyecto.'
  ],
  estimatedTime: '3 h 10 min',
  level: 'Intermedio',
  lessons: [
    {
      slug: 'como-conseguir-los-primeros-clientes',
      order: 1,
      title: 'Cómo conseguir los primeros clientes',
      summary: 'Combina canales rápidos (red cercana y prospección directa) con canales de medio plazo (SEO y contenido).',
      duration: '14 min',
      blocks: [
        {
          type: 'paragraph',
          text: 'Los canales de captación funcionan a distintas velocidades. Si necesitas tus primeros ingresos en semanas, depender exclusivamente del posicionamiento en Google te desesperará. Si dependes solo de mandar correos fríos, te agotarás. La estrategia sana mezcla dos ritmos.'
        },
        {
          type: 'table',
          caption: 'Velocidad y esfuerzo de los principales canales de captación',
          headers: ['Canal', 'Tiempo hasta primeros resultados', 'Esfuerzo habitual'],
          rows: [
            ['Contactos cercanos y excompañeros', '1 a 4 semanas', 'Bajo y de alta confianza'],
            ['Negocios locales y prospección directa', '2 a 6 semanas', 'Constante y personalizable'],
            ['Colaboración con agencias y diseñadores', '2 a 8 semanas', 'Relacional, ideal para llenar agenda'],
            ['LinkedIn y redes profesionales', '1 a 3 meses', 'Constancia semanal'],
            ['SEO local y artículos útiles', '3 a 9 meses', 'Inversión inicial con retorno duradero']
          ]
        },
        {
          type: 'paragraph',
          text: 'Durante los primeros meses dedica alrededor del 70 % de tu esfuerzo comercial a canales rápidos (red cercana, colaboraciones y negocios concretos) y el 30 % a construir activos que trabajen a medio plazo.'
        }
      ],
      exercise: {
        title: 'Elige tus dos canales principales',
        instructions: 'Selecciona un canal de resultado rápido y uno de medio plazo que se adapten a tu carácter y horario semanal.',
        deliverable: 'Compromiso comercial semanal con una meta concreta (p. ej. 10 análisis enviados y 1 publicación útil).'
      }
    },
    {
      slug: 'como-identificar-empresas-que-necesitan-una-web',
      order: 2,
      title: 'Cómo identificar empresas que necesitan una web',
      summary: 'No basta con que una web sea fea: busca empresas donde mejorarla tenga impacto económico real.',
      duration: '13 min',
      blocks: [
        {
          type: 'paragraph',
          text: 'Un error clásico es escribir a negocios que no tienen dinero o a los que la web no les aporta clientes. Busca señales claras de que una empresa ya invierte en crecer y valora una imagen profesional.'
        },
        {
          type: 'list',
          title: 'Señales de buena oportunidad comercial',
          items: [
            'Negocios con buenas reseñas en Google y actividad reciente, pero con una web antigua o sin adaptar a móvil.',
            'Empresas que ofrecen servicios de ticket medio o alto (clínicas, reformas, asesorías, formación, instalaciones).',
            'Comercios que solo usan Instagram o Facebook y pierden búsquedas de personas que no usan esas redes.',
            'Pymes que acaban de abrir una nueva sede, ampliar servicios o contratar personal.'
          ]
        },
        {
          type: 'example',
          title: 'Ejemplo de oportunidad evidente',
          business: 'Empresa de climatización y calderas',
          text: 'Tiene 85 reseñas positivas en Google Maps y furgonetas rotuladas nuevas, pero su web tiene texto minúsculo en móvil, un certificado SSL caducado y un formulario que da error al enviar. Una mejora ahí tiene retorno directo.'
        }
      ],
      exercise: {
        title: 'Crea tu radar de 10 oportunidades',
        instructions: 'Busca en Google Maps empresas de un sector concreto en tu ciudad con más de 20 reseñas y revisa sus webs desde el móvil.',
        deliverable: 'Tabla con 10 empresas y el fallo principal observado en cada una.'
      }
    },
    {
      slug: 'como-buscar-oportunidades-en-negocios-locales',
      order: 3,
      title: 'Cómo buscar oportunidades en negocios locales',
      summary: 'El trato cercano y la proximidad siguen siendo una ventaja enorme frente a plataformas baratas masivas.',
      duration: '12 min',
      blocks: [
        {
          type: 'paragraph',
          text: 'El propietario de una clínica, un restaurante o una academia suele preferir hablar con alguien que entiende su ciudad y a quien puede poner cara, antes que contratar a un desconocido en otro continente por internet.'
        },
        {
          type: 'list',
          title: 'Dónde encontrar oportunidades locales cada semana',
          items: [
            'Google Maps y directorios de cámara de comercio o asociaciones de comerciantes.',
            'Eventos locales de emprendimiento, ferias de barrio y desayunos empresariales.',
            'Negocios vecinos que visitas habitualmente (siempre con respeto, sin interrumpir en horas punta).',
            'Estudios de fotografía, imprentas y gestorías locales: atienden a los mismos clientes y pueden recomendarte.'
          ]
        },
        {
          type: 'notice',
          tone: 'info',
          title: 'Consejo práctico al visitar en persona',
          text: 'No intentes vender en el mostrador mientras atienden clientes. Pregunta quién lleva el tema de la web, deja tu ficha o correo con un apunte concreto y ofrece enviarle un breve resumen por email.'
        }
      ],
      exercise: {
        title: 'Mapa de aliados locales',
        instructions: 'Identifica tres negocios complementarios en tu entorno (p. ej. fotógrafo, imprenta, asesoría o community manager) que no hagan diseño web pero sí traten con empresas.',
        deliverable: 'Lista de tres posibles aliados y un mensaje breve para presentaros.'
      }
    },
    {
      slug: 'como-utilizar-linkedin-y-redes-profesionales',
      order: 4,
      title: 'Cómo utilizar LinkedIn y otras redes profesionales',
      summary: 'Convierte tu perfil en una página de presentación clara y usa la red para conversar, no para vender en frío.',
      duration: '14 min',
      blocks: [
        {
          type: 'paragraph',
          text: 'LinkedIn funciona muy bien si tu perfil responde en segundos qué problema resuelves y si participas con aportes prácticos. Evita enviar propuestas comerciales en el primer mensaje tras aceptar una invitación.'
        },
        {
          type: 'list',
          title: 'Cómo optimizar tu perfil de LinkedIn en una tarde',
          items: [
            'Titular orientado a valor: «Diseño y desarrollo web rápido para pymes y clínicas · Astro y WordPress».',
            'Extracto breve: a quién ayudas, cómo trabajas y enlace directo a tu portfolio.',
            'Sección Destacados: dos casos de estudio claros y una guía práctica.',
            'Publicación semanal constante: casos explicados, errores comunes que detectas o consejos claros sin humo.'
          ]
        },
        {
          type: 'template',
          title: 'Mensaje natural al conectar en LinkedIn',
          note: 'Úsalo solo cuando exista un motivo real (publicación, sector o contacto en común).',
          content: 'Hola, [Nombre]. He visto tu perfil y el trabajo que hacéis en [Empresa]. Me dedico al diseño y desarrollo web para negocios de [sector] y me gusta seguir a profesionales de la zona. Encantado de conectar por aquí.'
        }
      ],
      exercise: {
        title: 'Reescribe tu titular de LinkedIn',
        instructions: 'Redacta tu titular profesional combinando especialidad, tipo de cliente y tecnología principal sin superar los 120 caracteres.',
        deliverable: 'Titular actualizado y borrador de tu primera publicación educativa.'
      }
    },
    {
      slug: 'como-conseguir-clientes-mediante-recomendaciones',
      order: 5,
      title: 'Cómo conseguir clientes mediante recomendaciones',
      summary: 'El boca a boca no ocurre solo por suerte: se facilita con entregas impecables y peticiones oportunas.',
      duration: '11 min',
      blocks: [
        {
          type: 'paragraph',
          text: 'Un cliente recomendado suele llegar con mucha menos desconfianza, menos regateo y más disposición a respetar tu método. El mejor momento para pedir una recomendación es justo cuando acabas de entregar una web y el cliente te dice que está muy contento.'
        },
        {
          type: 'template',
          title: 'Mensaje para pedir una recomendación con naturalidad',
          content: 'Hola, [Nombre]. Me alegro mucho de que estés contento con la nueva web. Si conoces a algún otro negocio o compañero que necesite actualizar su página o mejorar su velocidad, estaré encantado de que le pases mi contacto. Y si te apetece dejar una breve reseña sincera sobre cómo fue trabajar juntos, me ayuda muchísimo a llegar a nuevos proyectos. ¡Gracias de nuevo!'
        },
        {
          type: 'paragraph',
          text: 'Hazlo fácil: envía el enlace directo donde dejar la reseña y recuerda brevemente qué servicio te contrataron. También puedes ofrecer a agencias o diseñadores gráficos un acuerdo claro de colaboración si te derivan proyectos.'
        }
      ],
      exercise: {
        title: 'Prepara tu mensaje de solicitud de reseña',
        instructions: 'Adapta la plantilla anterior a tu tono personal y guarda el enlace directo a tu perfil profesional o ficha de Google.',
        deliverable: 'Mensaje listo para enviar al cerrar cada proyecto.'
      }
    },
    {
      slug: 'como-utilizar-seo-para-atraer-clientes',
      order: 6,
      title: 'Cómo utilizar SEO para atraer clientes',
      summary: 'Aprende a aparecer cuando un negocio busca exactamente los servicios que ofreces en tu ciudad o sector.',
      duration: '14 min',
      blocks: [
        {
          type: 'paragraph',
          text: 'El SEO (posicionamiento en buscadores) te permite atraer clientes que ya están buscando una solución. En lugar de competir por términos imposibles como «diseño web», empieza por búsquedas específicas con intención comercial.'
        },
        {
          type: 'table',
          caption: 'Ejemplos de búsquedas específicas con mejor conversión',
          headers: ['Búsqueda genérica (muy difícil)', 'Búsqueda concreta (mayor oportunidad)'],
          rows: [
            ['diseño web', 'diseñador web freelance en Zaragoza'],
            ['crear página web', 'diseño web para clínicas de fisioterapia'],
            ['mantenimiento web', 'mantenimiento WordPress para pymes'],
            ['desarrollador astro', 'crear web rápida en Astro para empresa']
          ]
        },
        {
          type: 'list',
          title: 'Acciones SEO esenciales para tu propia web',
          items: [
            'Crea una página dedicada a cada servicio principal y, si atiendes localmente, una página clara con tu zona de trabajo.',
            'Cuida títulos, meta descripciones, encabezados H1–H2 y tiempos de carga.',
            'Optimiza tu Perfil de Empresa en Google con horarios, fotos reales y reseñas auténticas.',
            'Publica artículos que respondan dudas reales de compra: precios orientativos, procesos y comparativas.'
          ]
        }
      ],
      exercise: {
        title: 'Lista de seis páginas clave para tu web',
        instructions: 'Define seis búsquedas reales que escribiría tu cliente ideal en Google y asigna una página o artículo concreto a cada una.',
        deliverable: 'Mapa básico de contenidos SEO.'
      }
    },
    {
      slug: 'como-realizar-prospeccion-comercial',
      order: 7,
      title: 'Cómo realizar prospección comercial',
      summary: 'Un método sencillo, ético y repetible para abrir conversaciones con empresas sin parecer un robot.',
      duration: '13 min',
      blocks: [
        {
          type: 'paragraph',
          text: 'La prospección comercial no consiste en mandar 500 correos iguales con un enlace. Consiste en seleccionar pocos negocios adecuados, aportarles una observación útil y ofrecer una conversación breve.'
        },
        {
          type: 'list',
          title: 'Sistema semanal sostenible de prospección',
          items: [
            'Elige 10 empresas bien filtradas por semana (menos volumen, mucha más calidad).',
            'Revisa cada web durante 5 minutos y apunta dos mejoras concretas que afecten a sus clientes.',
            'Envía un mensaje personalizado por email o formulario de contacto profesional.',
            'Registra fecha, contacto, observación y próxima acción en una hoja de cálculo sencilla.',
            'Haz un máximo de uno o dos seguimientos educados si no responden.'
          ]
        },
        {
          type: 'notice',
          tone: 'caution',
          title: 'Respeto legal en comunicaciones comerciales',
          text: 'En España, las comunicaciones electrónicas comerciales están reguladas (LSSI y normativa de protección de datos). Evita envíos masivos automatizados, usa solo direcciones profesionales públicas y facilita siempre que no te contacten más si no les interesa.'
        }
      ],
      exercise: {
        title: 'Crea tu hoja de seguimiento comercial',
        instructions: 'Prepara una tabla con columnas: Empresa, Sector, Web, Persona de contacto, Problema detectado, Fecha de primer contacto, Estado y Próximo paso.',
        deliverable: 'Registro operativo con tus primeras 5 empresas.'
      }
    },
    {
      slug: 'como-analizar-una-empresa-antes-de-contactar',
      order: 8,
      title: 'Cómo analizar una empresa antes de contactar con ella',
      summary: 'Una revisión rápida de cinco minutos te permite hablar el idioma del negocio y diferenciarte al instante.',
      duration: '12 min',
      blocks: [
        {
          type: 'paragraph',
          text: 'Cuando mencionas algo específico de la web de un cliente («al entrar desde el móvil el botón de reserva queda cortado»), demuestras de inmediato que no estás enviando un texto copiado.'
        },
        {
          type: 'checklist',
          title: 'Auditoría exprés de 5 minutos',
          items: [
            'Carga en el móvil: ¿tarda demasiado?, ¿se lee el texto sin ampliar?, ¿el menú se entiende?',
            'Objetivo claro: en 5 segundos, ¿queda claro qué venden y cómo contactar?',
            'Confianza: ¿hay certificado HTTPS, dirección, teléfono, fotos reales y aviso legal?',
            'Fricciones: ¿funciona el botón de llamada, WhatsApp o formulario?, ¿hay enlaces rotos?',
            'Google: ¿aparece bien su ficha de empresa con horario actualizado?'
          ]
        },
        {
          type: 'example',
          title: 'Auditoría en tres líneas',
          business: 'Restaurante Brasa Oliva',
          text: '«He visto que vuestra carta está en un PDF de 14 MB que tarda bastante en abrirse desde el móvil, y el botón de reserva no aparece hasta bajar al final. Con una carta ligera en HTML y un acceso directo a reservar arriba, los clientes llegarían mucho antes.»'
        }
      ],
      exercise: {
        title: 'Realiza dos auditorías exprés',
        instructions: 'Analiza la web de un restaurante y la de una clínica de tu ciudad con la lista anterior y apunta un máximo de dos mejoras prácticas por negocio.',
        deliverable: 'Dos notas claras de auditoría listas para usar en un mensaje comercial.'
      }
    },
    {
      slug: 'como-escribir-un-primer-mensaje-comercial',
      order: 9,
      title: 'Cómo escribir un primer mensaje comercial',
      summary: 'Modelos cortos, educados y centrados en el cliente que invitan a responder sin presionar.',
      duration: '14 min',
      blocks: [
        {
          type: 'paragraph',
          text: 'El primer mensaje no sirve para vender una web de 2.000 €. Sirve únicamente para abrir una conversación. Cuanto más corto, claro y honesto sea, más probabilidades hay de que lo lean completo.'
        },
        {
          type: 'template',
          title: 'Plantilla 1: Email personalizado con observación real',
          note: 'Máximo 120 palabras. Sin adjuntos pesados.',
          content: 'Asunto: Una pequeña mejora en la web de [Nombre del negocio]\n\nHola, [Nombre / equipo de Nombre del negocio]:\n\nEstaba revisando vuestra web ([dominio]) y me llamó la atención que [observación real y concreta: p. ej., desde el móvil cuesta encontrar el botón para pedir cita / la carta en PDF tarda bastante en cargar].\n\nTrabajo como diseñador y desarrollador web freelance ayudando a [tipo de negocio] a tener páginas más rápidas y fáciles de usar para conseguir más consultas.\n\nSi os resulta útil, puedo grabaros un vídeo de 2 minutos enseñando esa mejora sin ningún compromiso. ¿Os viene bien que os lo envíe?\n\nUn saludo,\n[Tu nombre]\n[Tu web] · [Teléfono opcional]'
        },
        {
          type: 'template',
          title: 'Plantilla 2: Mensaje a un conocido o antiguo contacto',
          content: 'Hola, [Nombre]. ¿Qué tal todo? Te escribo rápido porque ahora estoy trabajando como diseñador y desarrollador web freelance (principalmente para negocios locales y empresas de servicios). Si conoces a alguien que esté pensando en renovar su web o mejorar cómo se ve en móvil, te agradezco mucho si me tienes en mente. ¡Un abrazo!'
        }
      ],
      exercise: {
        title: 'Adapta un mensaje a una empresa real',
        instructions: 'Usa una de tus auditorías exprés para escribir un email personalizado de menos de 120 palabras sin tecnicismos.',
        deliverable: 'Email listo para revisar y enviar.'
      }
    },
    {
      slug: 'como-realizar-una-reunion-inicial',
      order: 10,
      title: 'Cómo realizar una reunión inicial',
      summary: 'Guion sencillo de 25 minutos para escuchar primero, entender el negocio y decidir si tiene sentido preparar propuesta.',
      duration: '15 min',
      blocks: [
        {
          type: 'paragraph',
          text: 'Una reunión inicial no es una clase técnica ni un monólogo sobre tus herramientas. Tu objetivo es escuchar el 70 % del tiempo y confirmar tres cosas: qué problema quieren resolver, cuándo lo necesitan y si hay un rango de presupuesto razonable.'
        },
        {
          type: 'table',
          caption: 'Estructura de una primera reunión de 25 minutos',
          headers: ['Bloque', 'Minutos', 'Objetivo'],
          rows: [
            ['Apertura cordial', '3 min', 'Agradecer el tiempo y proponer el guion de la charla'],
            ['Entender el negocio', '8 min', 'Servicios rentables, tipo de clientes y situación actual'],
            ['Objetivos y prioridades', '8 min', 'Qué debe lograr la nueva web y para cuándo la necesitan'],
            ['Encaje y siguientes pasos', '6 min', 'Explicar tu rango orientativo y fijar fecha para enviar propuesta']
          ]
        },
        {
          type: 'dialogue',
          title: 'Situación simulada: primera llamada con un restaurante',
          context: 'El propietario quiere «una web moderna» pero no ha explicado todavía qué problema real tiene.',
          turns: [
            { speaker: 'Cliente', text: 'Queremos rehacer la página porque la actual se ve antigua.' },
            { speaker: 'Freelance', text: 'Entiendo. Antes de hablar de diseño, ¿qué es lo que más os preocupa hoy: recibir más reservas, que la gente vea la carta rápido desde el móvil o aparecer mejor cuando buscan restaurantes por la zona?' },
            { speaker: 'Cliente', text: 'Sobre todo las reservas. Mucha gente nos llama para preguntar el horario o si hay menú de fin de semana porque no lo encuentra en la web.' },
            { speaker: 'Freelance', text: 'Perfecto, entonces el objetivo principal está clarísimo: ahorraros llamadas repetidas y facilitar la reserva en dos toques desde el teléfono. Con eso puedo preparar una propuesta muy centrada en vuestro caso.' }
          ]
        }
      ],
      exercise: {
        title: 'Prepara tu guion de llamada',
        instructions: 'Escribe seis preguntas abiertas que harías en una primera reunión con un comercio o clínica.',
        deliverable: 'Guion breve de una hoja para tener delante durante las reuniones.'
      }
    },
    {
      slug: 'como-hacer-seguimiento-de-oportunidades',
      order: 11,
      title: 'Cómo hacer seguimiento de oportunidades',
      summary: 'La mayoría de proyectos no se pierden por falta de interés, sino porque el cliente se lía con su día a día y nadie vuelve a escribir.',
      duration: '11 min',
      blocks: [
        {
          type: 'paragraph',
          text: 'Hacer seguimiento con educación no es resultar pesado. El gerente de una pyme tiene proveedores, empleados y clientes urgentes; tu propuesta puede quedarse enterrada en su bandeja de entrada.'
        },
        {
          type: 'list',
          title: 'Cadencia respetuosa tras enviar una propuesta',
          items: [
            'Día 3 laborable: confirmación amable de recepción por si quedó en correo no deseado.',
            'Día 8 laborable: preguntar si ha surgido alguna duda sobre el alcance o las fases de pago.',
            'Día 15 laborable: mensaje de cierre cordial dejando la puerta abierta para más adelante.'
          ]
        },
        {
          type: 'template',
          title: 'Email de seguimiento sin presión',
          content: 'Hola, [Nombre]. Te escribo brevemente para saber si pudiste revisar la propuesta que te envié el [día]. Si tienes cualquier duda sobre las fases, los plazos o prefieres ajustar el alcance inicial, lo vemos en diez minutos cuando te venga bien. ¡Un saludo!'
        }
      ],
      exercise: {
        title: 'Define tu regla de seguimiento',
        instructions: 'Anota las tres fechas en tu calendario donde harías seguimiento de una propuesta enviada hoy.',
        deliverable: 'Plantilla de seguimiento lista para tu hoja comercial.'
      }
    },
    {
      slug: 'como-detectar-clientes-poco-adecuados',
      order: 12,
      title: 'Cómo detectar clientes poco adecuados',
      summary: 'Aprender a decir «no, gracias» a tiempo te ahorra meses de desgaste, impagos y estrés innecesario.',
      duration: '12 min',
      blocks: [
        {
          type: 'paragraph',
          text: 'Aceptar a un mal cliente ocupa exactamente el hueco que podría ocupar un buen proyecto. No se trata de desconfiar de todo el mundo, sino de prestar atención a señales tempranas.'
        },
        {
          type: 'list',
          title: 'Señales de alerta habituales',
          items: [
            'Desprecia tu trabajo antes de empezar («esto lo hace un sobrino en dos horas»).',
            'Exige empezar inmediatamente pero se niega a pagar un anticipo ni firmar una hoja de condiciones.',
            'Habla mal de todos los diseñadores o agencias anteriores con los que ha trabajado.',
            'Promete «mucho trabajo en el futuro» para que rebajes el precio hoy.',
            'Cambia de opinión constantemente durante la conversación inicial y no quiere definir un alcance.'
          ]
        },
        {
          type: 'template',
          title: 'Cómo declinar un proyecto con elegancia',
          content: 'Hola, [Nombre]. Muchas gracias por haber pensado en mí para el proyecto. Revisando los plazos y el tipo de trabajo que necesitáis, ahora mismo no puedo garantizaros la dedicación que merece, así que prefiero ser honesto y no comprometerme. Os deseo mucho éxito con la web.'
        }
      ],
      exercise: {
        title: 'Tu semáforo de clientes',
        instructions: 'Escribe tres señales verdes (clientes con los que sí quieres trabajar) y tres señales rojas que te harían declinar o exigir pago por fases más estricto.',
        deliverable: 'Criterio personal para evaluar cada nueva oportunidad.'
      }
    }
  ]
};
