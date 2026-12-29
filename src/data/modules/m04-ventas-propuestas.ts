import type { Module } from '../../lib/types';

export const module04: Module = {
  slug: 'ventas-y-propuestas-comerciales',
  number: '04',
  title: 'Ventas y propuestas comerciales',
  shortTitle: 'Ventas',
  phase: 'Captación y ventas',
  description:
    'Vende servicios web con naturalidad y sin presionar: aprende a diagnosticar problemas, estructurar propuestas claras, responder objeciones y cerrar acuerdos rentables.',
  objectives: [
    'Adoptar un enfoque consultivo basado en escuchar y diagnosticar.',
    'Elaborar propuestas comerciales ordenadas, editables y fáciles de aprobar.',
    'Responder con serenidad ante objeciones de precio, tiempo o competencia.',
    'Negociar recortando alcance antes que regalar tu margen.'
  ],
  estimatedTime: '2 h 40 min',
  level: 'Intermedio',
  lessons: [
    {
      slug: 'vender-servicios-web-sin-presionar',
      order: 1,
      title: 'Cómo vender servicios web sin presionar al cliente',
      summary: 'Vender bien se parece mucho más a pasar consulta como un buen médico que a insistir como un vendedor agresivo.',
      duration: '12 min',
      blocks: [
        {
          type: 'paragraph',
          text: 'A muchos diseñadores y programadores les incomoda «vender» porque imaginan a alguien intentando convencer a la fuerza. En servicios profesionales ocurre justo al revés: si el cliente siente que le ayudas a entender su problema y le planteas una solución sensata, la venta llega de forma natural.'
        },
        {
          type: 'list',
          title: 'Principios de la venta consultiva',
          items: [
            'Diagnosticar antes de recetar: no hables de precio ni de tecnología hasta entender qué necesitan.',
            'Ser transparente con los límites: decir qué no incluye el proyecto evita decepciones.',
            'Recomendar con honestidad: si una empresa aún no necesita una tienda online compleja, díselo; ganarás su confianza.',
            'Dar espacio para decidir: un «sin prisa, dime si tienes dudas» respeta al cliente y refleja seguridad.'
          ]
        }
      ],
      exercise: {
        title: 'Cambia el enfoque de una frase',
        instructions: 'Convierte tres frases centradas en ti («Yo domino Astro y CSS») en frases centradas en el beneficio del cliente.',
        deliverable: 'Tres frases comerciales de tono consultivo.'
      }
    },
    {
      slug: 'detectar-necesidades-reales-de-una-empresa',
      order: 2,
      title: 'Cómo detectar las necesidades reales de una empresa',
      summary: 'Distingue entre lo que el cliente pide en la superficie y el problema de negocio que realmente quiere resolver.',
      duration: '13 min',
      blocks: [
        {
          type: 'paragraph',
          text: 'Cuando un cliente dice «necesito cambiar el color de mi web», casi nunca es un capricho estético. Suele esconder algo concreto: le da vergüenza enviarla a clientes nuevos, recibe consultas de personas que no entiende su servicio o pierde ventas desde el móvil.'
        },
        {
          type: 'table',
          caption: 'De la petición superficial a la necesidad real',
          headers: ['Lo que pide el cliente', 'Lo que suele haber detrás'],
          rows: [
            ['«Quiero una web más moderna»', 'No transmite el nivel de calidad que cobra por sus servicios'],
            ['«Quiero salir primero en Google»', 'Necesita un flujo estable de nuevos contactos cada mes'],
            ['«Quiero una tienda online»', 'Quiere ahorrar tiempo gestionando pedidos por WhatsApp'],
            ['«Necesito un blog»', 'Quiere educar a sus clientes o responder dudas repetidas']
          ]
        }
      ],
      exercise: {
        title: 'Ejercicio de traducción de necesidades',
        instructions: 'Piensa en el último negocio que visitaste y deduce qué necesidad real podría cubrir una web bien hecha.',
        deliverable: 'Un problema de negocio formulado en dos líneas.'
      }
    },
    {
      slug: 'preguntas-clave-durante-una-reunion',
      order: 3,
      title: 'Cómo realizar preguntas durante una reunión',
      summary: 'Un repertorio de preguntas sencillas para obtener toda la información necesaria antes de presupuestar.',
      duration: '13 min',
      blocks: [
        {
          type: 'paragraph',
          text: 'Las preguntas abiertas (las que no se responden con un simple «sí» o «no») te dan contexto real sobre objetivos, prioridades, materiales y expectativas.'
        },
        {
          type: 'list',
          title: 'Preguntas esenciales agrupadas por área',
          items: [
            'Contexto: ¿Qué servicio os deja mejor margen y queréis potenciar más con la web?',
            'Situación actual: ¿Qué es lo que hoy no funciona o más tiempo os hace perder con vuestra página?',
            'Objetivo: Cuando alguien entre en la web, ¿qué acción concreta queréis que haga? (llamar, reservar, pedir presupuesto, comprar).',
            'Materiales: ¿Tenéis ya logotipo, fotos reales y textos, o necesitaréis ayuda con eso?',
            'Plazo y decisión: ¿Tenéis una fecha objetivo real (campaña, apertura, feria) y quién participará en la aprobación?',
            'Inversión: ¿Tenéis un rango de inversión aproximado previsto para este proyecto?'
          ]
        }
      ],
      exercise: {
        title: 'Guion de descubrimiento',
        instructions: 'Selecciona las ocho preguntas que nunca dejarías de hacer antes de enviar un presupuesto.',
        deliverable: 'Plantilla de notas de reunión en ocho puntos.'
      }
    },
    {
      slug: 'como-presentar-una-propuesta-profesional',
      order: 4,
      title: 'Cómo presentar una propuesta profesional',
      summary: 'Si puedes, explica tu propuesta en una llamada breve de 15 minutos en lugar de enviar solo un PDF frío.',
      duration: '12 min',
      blocks: [
        {
          type: 'paragraph',
          text: 'Cuando mandas un presupuesto por correo sin contexto, el ojo del cliente se va directo a la última página para mirar el número. Si la presentas en una videollamada corta, primero repasas sus objetivos, enseñas cómo tu solución los resuelve y el precio aparece como consecuencia lógica.'
        },
        {
          type: 'list',
          title: 'Reglas para una presentación impecable',
          items: [
            'Personaliza siempre el documento con el nombre de la empresa y sus objetivos reales.',
            'Usa lenguaje claro y evita párrafos enormes: tablas y viñetas breves se leen mejor.',
            'Indica siempre validez de la propuesta (por ejemplo, 30 días naturales).',
            'Deja un siguiente paso concreto: cómo aceptar la propuesta y qué día empezaríais.'
          ]
        }
      ],
      exercise: {
        title: 'Ensayo de presentación',
        instructions: 'Practica en voz alta durante 3 minutos cómo explicarías una propuesta de 1.500 € sin disculparte por el precio.',
        deliverable: 'Resumen de los cuatro puntos clave que dirás en la llamada.'
      }
    },
    {
      slug: 'como-estructurar-una-oferta-de-servicios',
      order: 5,
      title: 'Cómo estructurar una oferta de servicios',
      summary: 'Dos plantillas editables listas para adaptar a proyectos de web corporativa o rediseño.',
      duration: '15 min',
      blocks: [
        {
          type: 'paragraph',
          text: 'Una buena propuesta comercial es corta, clara y completa. Normalmente entre tres y cinco páginas bien aireadas bastan para que cualquier pyme la entienda y decida con seguridad.'
        },
        {
          type: 'template',
          title: 'Plantilla editable: Propuesta de web corporativa / servicios',
          note: 'Sustituye los datos entre corchetes. En el Laboratorio Freelance tienes además el generador interactivo.',
          content: 'PROPUESTA COMERCIAL — [Nombre del Cliente]\nPreparada por: [Tu nombre / Estudio] · Fecha: [Fecha] · Validez: 30 días\n\n1. Situación actual y objetivos\nSegún nuestra conversación del [fecha], el objetivo principal es [objetivo concreto: p. ej., renovar la imagen, acelerar la carga en móvil y facilitar solicitudes de cita].\n\n2. Solución propuesta\nDiseño y desarrollo de una web de [número] páginas orientada a móvil, rápida y clara:\n- Inicio\n- Servicios / Especialidades\n- Sobre nosotros / Equipo\n- Preguntas frecuentes / Casos\n- Contacto y mapa + páginas legales (textos aportados por el cliente o asesoría)\n\n3. Qué incluye\n- Diseño responsive adaptado a móvil, tableta y escritorio\n- Maquetación en [Astro / WordPress]\n- Configuración de formulario de contacto y comprobación de envíos\n- SEO técnico básico (títulos, descripciones, estructura de encabezados)\n- 2 rondas de revisiones agrupadas\n- Publicación en dominio del cliente y sesión de formación de 45 min\n\n4. Qué NO incluye\n- Redacción comercial completa desde cero (salvo acuerdo aparte)\n- Sesión fotográfica presencial o licencias de pago externas\n- Nuevas secciones o funcionalidades añadidas tras aprobar el alcance\n\n5. Plazo estimado y calendario\nDuración estimada: [4 a 5 semanas] desde la recepción de los materiales y el anticipo.\n\n6. Inversión y forma de pago\n- Importe total (base imponible): [X.XXX] € (+ impuestos aplicables según corresponda)\n- 40 % al aprobar e iniciar el proyecto\n- 30 % al validar el diseño/estructura\n- 30 % antes de la publicación definitiva\n\n7. Siguiente paso\nSi estás de acuerdo, responde confirmando esta propuesta para enviarte el documento de inicio y la factura del anticipo.'
        },
        {
          type: 'template',
          title: 'Plantilla editable: Opción doble (Esencial vs. Completa)',
          note: 'Presentar dos opciones bien pensadas ayuda al cliente a elegir cómo avanzar en lugar de decidir solo sí o no.',
          content: 'OPCIÓN A — Esencial ([1.150] € + impuestos)\nWeb clara de 4 secciones clave, formulario, adaptación móvil, SEO técnico básico y publicación. Ideal para salir rápido con una base profesional.\n\nOPCIÓN B — Completa ([1.850] € + impuestos)\nTodo lo incluido en Esencial + ayuda en estructura de textos comerciales, página adicional por cada servicio principal, configuración de analítica básica y 30 días de soporte prioritario tras el lanzamiento.'
        }
      ],
      exercise: {
        title: 'Adapta tu propuesta base',
        instructions: 'Usa la plantilla anterior o abre el Generador de Propuestas del Laboratorio para crear tu documento base para una empresa ficticia.',
        deliverable: 'Una propuesta comercial completa guardada o impresa en PDF.'
      }
    },
    {
      slug: 'como-explicar-los-beneficios-del-proyecto',
      order: 6,
      title: 'Cómo explicar los beneficios del proyecto',
      summary: 'Conecta cada partida de tu propuesta con ahorro de tiempo, confianza o nuevas oportunidades de negocio.',
      duration: '11 min',
      blocks: [
        {
          type: 'paragraph',
          text: 'Una lista fría de tareas («instalar plugins», «configurar CSS», «optimizar DOM») hace que el proyecto parezca un gasto técnico. Explicar para qué sirve cada bloque ayuda a percibirlo como una inversión.'
        },
        {
          type: 'table',
          caption: 'Cómo conectar entregables con beneficios tangibles',
          headers: ['Entregable', 'Beneficio real para el negocio'],
          rows: [
            ['Optimización de imágenes y velocidad', 'Menos visitantes abandonan la página antes de ver tus servicios'],
            ['Botón visible de cita o llamada en móvil', 'Más consultas directas sin obligar al usuario a buscar'],
            ['Textos ordenados y preguntas frecuentes', 'Menos llamadas repetidas sobre horarios, precios o ubicación'],
            ['Copia de seguridad y SSL', 'Tranquilidad y confianza para quienes navegan o rellenan formularios']
          ]
        }
      ],
      exercise: {
        title: 'Justifica cada línea',
        instructions: 'Coge tres entregables de tu propuesta y escribe una frase breve explicando qué gana el cliente con cada uno.',
        deliverable: 'Tres bloques de entregable + beneficio.'
      }
    },
    {
      slug: 'como-responder-a-objeciones',
      order: 7,
      title: 'Cómo responder a objeciones',
      summary: 'Una objeción no es un rechazo: suele ser una duda pendiente que el cliente necesita resolver.',
      duration: '13 min',
      blocks: [
        {
          type: 'paragraph',
          text: 'Cuando un cliente dice «tengo que pensarlo» o «ahora no tenemos tiempo para preparar los textos», rara vez te está atacando. Está expresando una preocupación real que tú puedes ayudarle a despejar con calma.'
        },
        {
          type: 'dialogue',
          title: 'Objeción: «No tenemos tiempo para escribir los textos»',
          turns: [
            { speaker: 'Cliente', text: 'Me interesa, pero ahora estamos desbordados y no voy a poder sentarme a redactar toda la web.' },
            { speaker: 'Freelance', text: 'Es totalmente normal, le pasa a casi todos los negocios. Si os viene mejor, hacemos una entrevista de 30 minutos donde me contáis cómo trabajáis y yo preparo un primer borrador claro para que solo tengáis que revisarlo y validar datos.' }
          ]
        },
        {
          type: 'dialogue',
          title: 'Objeción: «Me lo voy a pensar»',
          turns: [
            { speaker: 'Cliente', text: 'Gracias, le echo un vistazo y me lo pienso.' },
            { speaker: 'Freelance', text: 'Por supuesto, sin ninguna prisa. ¿Hay algún punto concreto sobre el alcance, los plazos o la inversión que te genere dudas y quieras que te aclare ahora?' }
          ]
        }
      ],
      exercise: {
        title: 'Prepara tres respuestas tranquilas',
        instructions: 'Escribe tu respuesta respetuosa para: «Ahora no es buen momento», «Mi sobrino usa una plantilla gratis» y «Necesito consultarlo con mi socio».',
        deliverable: 'Tres respuestas breves en un tono sereno y profesional.'
      }
    },
    {
      slug: 'clientes-que-consideran-caro-un-presupuesto',
      order: 8,
      title: 'Cómo gestionar clientes que consideran demasiado caro un presupuesto',
      summary: 'Aprende a mantener tu dignidad profesional y a distinguir entre falta de presupuesto y falta de percepción de valor.',
      duration: '13 min',
      blocks: [
        {
          type: 'paragraph',
          text: '«Es caro» puede significar tres cosas distintas: que no ven qué incluye, que han recibido un presupuesto mucho más bajo (y probablemente con mucho menos alcance) o que simplemente no disponen de ese dinero ahora mismo.'
        },
        {
          type: 'dialogue',
          title: 'Cómo responder sin rebajar automáticamente tu precio',
          turns: [
            { speaker: 'Cliente', text: 'La verdad es que 1.800 € se nos va un poco, otro presupuesto nos pedía 600 €.' },
            { speaker: 'Freelance', text: 'Entiendo perfectamente que miréis el presupuesto. Por 600 € suele incluirse una plantilla básica sin estrategia, optimización ni seguimiento cercano. Si ahora mismo queréis ajustar la inversión, podemos reducir el alcance inicial a una landing page enfocada en vuestro servicio principal por 950 € y ampliar más adelante cuando os encaje.' }
          ]
        },
        {
          type: 'notice',
          tone: 'info',
          title: 'Regla de oro',
          text: 'Si bajas el precio pero mantienes exactamente las mismas horas y entregables, estás enseñando al cliente que tu primer presupuesto estaba inflado.'
        }
      ],
      exercise: {
        title: 'Diseña una versión reducida',
        instructions: 'Partiendo de una web completa de 1.800 €, define qué recortarías para poder ofrecer una fase inicial honesta por 950 €.',
        deliverable: 'Tabla comparativa de alcance completo frente a fase inicial.'
      }
    },
    {
      slug: 'negociar-sin-perder-rentabilidad',
      order: 9,
      title: 'Cómo negociar sin perder rentabilidad',
      summary: 'Toda concesión comercial debe tener una contraprestación clara: menos alcance, pago más rápido o menor urgencia.',
      duration: '12 min',
      blocks: [
        {
          type: 'paragraph',
          text: 'Negociar es normal en el mundo empresarial. El error es conceder descuentos unilaterales por miedo a perder el proyecto.'
        },
        {
          type: 'list',
          title: 'Intercambios sanos al negociar',
          items: [
            'Menor alcance: mantenemos tu tarifa por hora quitando páginas o extras secundarios.',
            'Desarrollo por fases: empezamos por el núcleo necesario y dejamos blog o integraciones para una segunda fase.',
            'Facilidad de pago a cambio de estabilidad: pago inicial mayor o compromiso de mantenimiento anual.',
            'Plazo flexible: si no es urgente, puedes encajar el proyecto entre entregas prioritarias.'
          ]
        }
      ],
      exercise: {
        title: 'Define tus tres palancas de negociación',
        instructions: 'Escribe qué concederías y qué pedirías a cambio en una negociación real.',
        deliverable: 'Lista de tres intercambios justos.'
      }
    },
    {
      slug: 'como-cerrar-una-operacion-comercial',
      order: 10,
      title: 'Cómo cerrar una operación comercial',
      summary: 'Convierte un «sí, adelante» verbal en un proyecto oficialmente arrancado con anticipo y calendario.',
      duration: '11 min',
      blocks: [
        {
          type: 'paragraph',
          text: 'Un proyecto no está cerrado cuando el cliente dice «me parece bien por teléfono». Está cerrado cuando existe confirmación escrita, contrato o aceptación de propuesta firmada y el anticipo inicial está abonado.'
        },
        {
          type: 'checklist',
          title: 'Pasos de cierre profesional',
          items: [
            'Enviar el resumen final de alcance acordado sin ambigüedades.',
            'Adjuntar condiciones o contrato orientativo para firma o aceptación expresa.',
            'Emitir la factura del anticipo acordado (habitualmente 40 % – 50 %).',
            'Reservar la fecha de inicio en tu calendario solo al confirmar el pago.',
            'Enviar el correo de bienvenida con el briefing y la carpeta compartida para materiales.'
          ]
        }
      ],
      exercise: {
        title: 'Correo de arranque de proyecto',
        instructions: 'Redacta el email que enviarías el día que un cliente aprueba tu propuesta, indicando claramente los tres primeros pasos.',
        deliverable: 'Plantilla de bienvenida reutilizable.'
      }
    }
  ]
};
