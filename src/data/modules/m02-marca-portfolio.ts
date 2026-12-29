import type { Module } from '../../lib/types';

export const module02: Module = {
  slug: 'marca-personal-y-portfolio',
  number: '02',
  title: 'Marca personal y portfolio',
  shortTitle: 'Portfolio',
  phase: 'Fundamentos',
  description:
    'Aprende a presentar tu trabajo de forma clara y creíble para que un potencial cliente entienda qué puedes hacer por su negocio, incluso si acabas de empezar.',
  objectives: [
    'Definir una identidad profesional coherente y fácil de recordar.',
    'Estructurar una web de presentación orientada a generar consultas.',
    'Construir casos de estudio convincentes con proyectos reales o ficticios honestos.',
    'Transmitir confianza sin inventar trayectoria ni inflar resultados.'
  ],
  estimatedTime: '2 h 20 min',
  level: 'Inicial',
  lessons: [
    {
      slug: 'como-construir-una-identidad-profesional',
      order: 1,
      title: 'Cómo construir una identidad profesional',
      summary: 'La identidad profesional es la impresión coherente que dejas en cada punto de contacto: web, correo, presupuesto y reuniones.',
      duration: '12 min',
      blocks: [
        {
          type: 'paragraph',
          text: 'Mucha gente cree que construir una marca personal exige publicar vídeos diarios o diseñar un logotipo complejísimo. En servicios web para empresas, tu identidad se construye sobre algo mucho más sólido: claridad, seriedad, coherencia visual y cumplimiento de tu palabra.'
        },
        {
          type: 'list',
          title: 'Pilares de una identidad que transmite profesionalidad',
          items: [
            'Tono de voz constante: cercano, educado, directo y libre de exageraciones.',
            'Coherencia visual sencilla: una paleta sobria de dos o tres colores, dos tipografías legibles y márgenes cuidados.',
            'Misma presentación en todas partes: foto real nítida, misma propuesta de valor y enlace claro en web, correo y redes.',
            'Documentos alineados: tus presupuestos, facturas y correos de seguimiento deben sentirse parte del mismo estudio.'
          ]
        },
        {
          type: 'example',
          title: 'Detalles que generan confianza silenciosa',
          business: 'Asesoría laboral local',
          text: 'Al recibir dos presupuestos similares, el socio de la asesoría eligió al freelance que envió el correo desde una dirección con dominio propio, firmó con su nombre y teléfono, adjuntó un documento ordenado y respondió al día siguiente.'
        }
      ],
      exercise: {
        title: 'Auditoría de coherencia en 10 minutos',
        instructions: 'Revisa tu correo actual, firma de email, perfil de LinkedIn y web (si la tienes). Anota tres pequeños detalles que hoy no transmiten unidad profesional.',
        deliverable: 'Tres mejoras rápidas para aplicar esta misma semana.'
      }
    },
    {
      slug: 'como-elegir-un-nombre-comercial',
      order: 2,
      title: 'Cómo elegir un nombre comercial',
      summary: 'Decide entre usar tu propio nombre o una marca comercial y comprueba qué conviene según tus objetivos.',
      duration: '10 min',
      blocks: [
        {
          type: 'paragraph',
          text: 'Al empezar es frecuente bloquearse buscando el nombre perfecto durante semanas. La decisión práctica se reduce a dos opciones muy válidas: tu nombre personal o una marca de estudio.'
        },
        {
          type: 'table',
          caption: 'Ventajas de usar tu nombre frente a una marca comercial',
          headers: ['Opción', 'Cuándo conviene más', 'Ventaja principal'],
          rows: [
            ['Nombre y apellido (ej. Laura Méndez)', 'Si trabajas solo y vendes cercanía y criterio personal', 'Más confianza inicial y fácil de posicionar en recomendaciones'],
            ['Nombre de estudio (ej. Taller Norte Web)', 'Si piensas colaborar con otros o crecer a pequeña agencia', 'Más fácil de escalar y no depende solo de tu imagen personal']
          ]
        },
        {
          type: 'list',
          title: 'Criterios prácticos antes de registrar el dominio',
          items: [
            'Que sea fácil de pronunciar y deletrear por teléfono en español.',
            'Que no genere confusión con otras agencias o marcas registradas del mismo sector.',
            'Que el dominio principal (.com o .es) esté disponible sin guiones ni números raros.',
            'No finjas ser una gran agencia de diez personas si eres un profesional independiente: la transparencia genera más respeto.'
          ]
        }
      ],
      exercise: {
        title: 'Selección de nombre y dominio',
        instructions: 'Anota tu nombre profesional y dos alternativas de marca breve. Comprueba disponibilidad de dominio y pronúncialas en voz alta simulando una llamada.',
        deliverable: 'Tu nombre comercial elegido y la dirección de correo profesional prevista.'
      }
    },
    {
      slug: 'como-crear-una-web-de-presentacion',
      order: 3,
      title: 'Cómo crear una web de presentación',
      summary: 'No necesitas un sitio enorme para empezar: una estructura clara de cinco bloques bien pensados vende mucho más que veinte efectos.',
      duration: '15 min',
      blocks: [
        {
          type: 'paragraph',
          text: 'Tu web personal tiene una función comercial muy concreta: demostrar que sabes crear páginas ordenadas, rápidas y fáciles de entender, y facilitar que un interesado te escriba o reserve una conversación.'
        },
        {
          type: 'list',
          title: 'Estructura mínima que funciona',
          items: [
            'Cabecera clara: quién eres, a quién ayudas, qué haces y un botón visible para contactar o pedir presupuesto.',
            'Servicios resumidos: tres bloques claros centrados en beneficios prácticos, no en listas interminables de lenguajes.',
            'Proyectos destacados: dos o tres casos explicados con contexto, problema, solución y capturas limpias.',
            'Sobre mí breve y forma de trabajo: foto natural y explicación en cuatro pasos de cómo es colaborar contigo.',
            'Contacto sin fricción: formulario corto (nombre, email, tipo de proyecto, mensaje) más correo directo y enlace a LinkedIn.'
          ]
        },
        {
          type: 'notice',
          tone: 'info',
          title: 'Consejo de rendimiento',
          text: 'Si vendes desarrollo web, tu propia página es tu primera prueba técnica. Construirla en Astro te permite lograr una carga rapidísima, una accesibilidad cuidada y un mantenimiento muy sencillo.'
        }
      ],
      exercise: {
        title: 'Esquema en papel de tu portada',
        instructions: 'Dibuja en una hoja los cinco bloques de tu página principal, escribiendo el titular principal y el texto exacto del botón de acción.',
        deliverable: 'Wireframe básico de portada listo para maquetar.'
      }
    },
    {
      slug: 'como-explicar-tus-servicios',
      order: 4,
      title: 'Cómo explicar tus servicios',
      summary: 'Traduce características técnicas en beneficios reales que el gerente de un negocio valora y entiende.',
      duration: '12 min',
      blocks: [
        {
          type: 'paragraph',
          text: 'El cliente rara vez pregunta si usas Grid, Flexbox o renderizado estático. Pregunta si su página se verá bien en el móvil, si cargará rápido para quien viene desde Google y si podrá cambiar un horario o publicar un artículo sin depender de nadie.'
        },
        {
          type: 'table',
          caption: 'Traducción de jerga técnica a lenguaje de negocio',
          headers: ['Cómo lo dice el técnico', 'Cómo lo entiende el cliente'],
          rows: [
            ['Arquitectura Astro con HTML estático', 'Web ultrarrápida que carga al instante y evita caídas por actualizaciones innecesarias'],
            ['Diseño responsive mobile-first', 'Tus clientes te ven y te llaman cómodamente desde el móvil sin ampliar la pantalla'],
            ['SEO técnico on-page básico', 'Preparamos la estructura para que Google entienda qué servicios ofreces y en qué ciudad'],
            ['Formulario con validación y antispam', 'Recibes consultas claras en tu correo y reduces el correo basura']
          ]
        },
        {
          type: 'paragraph',
          text: 'Incluye siempre un apartado breve de «Qué incluye», «Para quién es ideal» y «Plazo orientativo». Cuanta menos incertidumbre tenga quien lee, más fácil es que te escriba.'
        }
      ],
      exercise: {
        title: 'Reescribe tus servicios sin tecnicismos',
        instructions: 'Coge un servicio que ofrezcas y sustituye cada término técnico por el beneficio real que percibe el dueño de un comercio o clínica.',
        deliverable: 'Descripción comercial de un servicio en menos de 120 palabras.'
      }
    },
    {
      slug: 'como-mostrar-tus-conocimientos',
      order: 5,
      title: 'Cómo mostrar tus conocimientos',
      summary: 'Enseñar con claridad lo que sabes genera mucha más confianza que afirmar que eres experto.',
      duration: '12 min',
      blocks: [
        {
          type: 'paragraph',
          text: 'Cuando un cliente potencial lee una guía breve tuya sobre «5 errores frecuentes en webs de clínicas dentales» o «Qué revisar antes de contratar un hosting en España», percibe al instante dos cosas: que dominas tu oficio y que sabes explicarte con sencillez.'
        },
        {
          type: 'list',
          title: 'Formatos sencillos y sostenibles para demostrar criterio',
          items: [
            'Pequeñas guías prácticas en tu blog o en publicaciones breves de LinkedIn.',
            'Análisis constructivos de páginas reales (sin criticar con burla, siempre proponiendo mejoras).',
            'Comparativas claras entre opciones: por ejemplo, cuándo conviene Astro frente a WordPress.',
            'Respuestas detalladas a preguntas frecuentes que te hacen en reuniones.'
          ]
        },
        {
          type: 'example',
          title: 'Un artículo corto que trae un presupuesto',
          business: 'Despacho de abogados en Sevilla',
          text: 'Un freelance escribió una guía sencilla de 700 palabras explicando por qué el botón de contacto debía estar visible en móvil sin hacer cuatro clics. Un mes después, un abogado que la encontró en Google le pidió revisar su web actual.'
        }
      ],
      exercise: {
        title: 'Banco de cinco ideas útiles',
        instructions: 'Anota cinco dudas reales que tendría un cliente antes de contratarte una web. Cada una puede convertirse en una guía o publicación profesional.',
        deliverable: 'Cinco títulos concretos listos para redactar.'
      }
    },
    {
      slug: 'como-crear-proyectos-ficticios-para-practicar',
      order: 6,
      title: 'Cómo crear proyectos ficticios para practicar',
      summary: 'Diseña proyectos de muestra realistas e identifícalos con transparencia como propuestas conceptuales.',
      duration: '14 min',
      blocks: [
        {
          type: 'paragraph',
          text: 'Si aún no tienes clientes de pago, un proyecto ficticio bien planteado demuestra mucho mejor tu capacidad que una galería vacía. La clave está en tratarlo como un encargo real: definir un negocio concreto, un objetivo comercial, textos creíbles (nunca «Lorem ipsum») y decisiones justificadas.'
        },
        {
          type: 'list',
          title: 'Tres proyectos ficticios ideales para empezar',
          items: [
            'Restaurante de barrio o bistró mediterráneo: carta HTML accesible, horarios claros, mapa y reserva de mesa.',
            'Clínica de fisioterapia o dental: explicación de tratamientos, equipo profesional, preguntas frecuentes y cita previa.',
            'Empresa local de servicios (reformas, fontanería, asesoría): prueba de confianza, zonas de servicio y formulario rápido de presupuesto.'
          ]
        },
        {
          type: 'notice',
          tone: 'caution',
          title: 'Honestidad profesional',
          text: 'Indica siempre con claridad que se trata de un «Proyecto conceptual» o «Rediseño de demostración». Nunca inventes testimonios ni cifras de ventas falsas: los clientes detectan la falta de sinceridad y destruye tu credibilidad.'
        }
      ],
      exercise: {
        title: 'Briefing de un proyecto conceptual',
        instructions: 'Elige uno de los tres sectores anteriores, inventa un nombre creíble, define su ciudad, su público y el problema que debe resolver su nueva web.',
        deliverable: 'Ficha de una página con objetivos, secciones y textos reales del proyecto de muestra.'
      }
    },
    {
      slug: 'como-preparar-casos-de-estudio',
      order: 7,
      title: 'Cómo preparar casos de estudio',
      summary: 'Una captura bonita muestra cómo quedó la web; un caso de estudio explica por qué tomaste cada decisión.',
      duration: '14 min',
      blocks: [
        {
          type: 'paragraph',
          text: 'La mayoría de portfolios muestran una imagen en un portátil y nada más. Cuando tú cuentas la historia completa en cinco pasos, ayudas al visitante a imaginarse trabajando contigo.'
        },
        {
          type: 'list',
          title: 'Guion de cinco bloques para cualquier caso de estudio',
          items: [
            'Contexto del negocio: qué empresa es, a qué se dedica y a quién atiende.',
            'Problema inicial: qué no funcionaba (lentitud, confusión en móvil, pocas consultas, aspecto anticuado).',
            'Enfoque y solución: qué estructura, tecnología y decisiones visuales aplicaste y por qué.',
            'Detalles clave: dos o tres capturas concretas (portada, móvil, formulario o carta/servicio).',
            'Resultado o aprendizaje: mejora real si es un cliente real, o qué objetivo cumple el diseño si es conceptual.'
          ]
        },
        {
          type: 'example',
          title: 'Ejemplo breve de caso de estudio real',
          business: 'Clínica Dental Sonrisa Clara',
          text: 'Antes: la web tardaba más de 5 segundos en cargar en móvil y el teléfono estaba escondido en el pie. Solución: rediseño ligero con menú simplificado, tratamientos explicados sin jerga y botón fijo de cita en móvil. Resultado tras la publicación: mejor experiencia en teléfonos y mayor claridad en las consultas recibidas.'
        }
      ],
      exercise: {
        title: 'Redacta tu primer caso de estudio',
        instructions: 'Elige un trabajo anterior o un proyecto de práctica y redáctalo siguiendo los cinco bloques anteriores en 300 a 450 palabras.',
        deliverable: 'Texto completo listo para publicar en tu portfolio.'
      }
    },
    {
      slug: 'como-presentar-trabajos-anteriores',
      order: 8,
      title: 'Cómo presentar trabajos anteriores',
      summary: 'Aprovecha con honestidad experiencias de estudios, prácticas, trabajo por cuenta ajena o colaboraciones.',
      duration: '11 min',
      blocks: [
        {
          type: 'paragraph',
          text: 'Si vienes de trabajar en una agencia o empresa, probablemente no puedas atribuirte el proyecto entero ni publicar código privado. Aun así, puedes explicar tu papel concreto siempre que respetes tus acuerdos de confidencialidad.'
        },
        {
          type: 'list',
          title: 'Buenas prácticas al mostrar colaboraciones',
          items: [
            'Especifica siempre tu rol real: «Maquetación frontend y optimización responsive», «Diseño UI de la portada», etc.',
            'Pide permiso por escrito antes de publicar capturas de proyectos internos o aún no lanzados.',
            'Si un cliente antiguo cambió la web años después, guarda capturas limpias de tu entrega original y acláralo.',
            'Prioriza tres trabajos buenos y recientes antes que doce proyectos antiguos o incompletos.'
          ]
        }
      ],
      exercise: {
        title: 'Selección de tus mejores trabajos',
        instructions: 'Haz un inventario de todo lo que has diseñado o desarrollado y selecciona como máximo tres piezas que mejor representen el tipo de cliente al que quieres atraer.',
        deliverable: 'Lista curada de tres trabajos con tu rol exacto en cada uno.'
      }
    },
    {
      slug: 'como-generar-confianza-sin-trayectoria',
      order: 9,
      title: 'Cómo generar confianza sin tener una trayectoria extensa',
      summary: 'Cuando aún no tienes decenas de clientes, la profesionalidad de tu proceso sustituye a la antigüedad.',
      duration: '12 min',
      blocks: [
        {
          type: 'paragraph',
          text: 'Las pequeñas empresas no buscan siempre al profesional con quince años de historia; buscan a alguien fiable que les escuche, responda rápido, explique las cosas con claridad y no desaparezca a mitad del trabajo.'
        },
        {
          type: 'list',
          title: 'Señales reales de confianza desde el primer día',
          items: [
            'Puntualidad y seguimiento: responder correos en menos de un día laborable y llegar preparado a las reuniones.',
            'Proceso transparente: mostrar por escrito los pasos, plazos y qué necesita entregar cada parte.',
            'Demostración tangible: enseñar un prototipo o pequeño análisis aplicado al negocio concreto del cliente.',
            'Garantía de soporte tras el lanzamiento: ofrecer un periodo corto (por ejemplo, 15 o 30 días) para corregir errores técnicos propios.',
            'Reseñas honestas de entornos cercanos: un compañero, profesor o primer cliente que confirme tu seriedad.'
          ]
        }
      ],
      exercise: {
        title: 'Tu hoja de proceso en cuatro pasos',
        instructions: 'Redacta en cuatro puntos sencillos qué ocurre desde que un cliente aprueba tu presupuesto hasta que su web queda publicada y entregada.',
        deliverable: 'Resumen claro de proceso para añadir en tu web y propuestas.'
      }
    },
    {
      slug: 'como-crear-un-portfolio-que-consiga-oportunidades',
      order: 10,
      title: 'Cómo crear un portfolio que consiga oportunidades comerciales',
      summary: 'Convierte tu portfolio de un simple álbum visual en una herramienta que invita a conversar y pedir presupuesto.',
      duration: '13 min',
      blocks: [
        {
          type: 'paragraph',
          text: 'Un portfolio que consigue clientes cumple una regla simple: en cada página el visitante tiene claro qué vio, por qué es relevante para su empresa y cuál es el siguiente paso.'
        },
        {
          type: 'checklist',
          title: 'Lista de comprobación comercial de tu portfolio',
          items: [
            'La portada dice claramente a qué tipo de negocios ayudas.',
            'Cada proyecto enlaza a una llamada a la acción clara («¿Necesitas algo similar? Escríbeme»).',
            'Se carga rápido en un móvil con conexión normal.',
            'Todos los enlaces, formularios y correos de prueba funcionan sin errores.',
            'Incluye datos básicos de contacto visibles y enlaces profesionales actualizados.',
            'No hay proyectos rotos, enlaces caídos ni textos provisionales.'
          ]
        },
        {
          type: 'example',
          title: 'El detalle que duplica respuestas',
          business: 'Estudio freelance de desarrollo web',
          text: 'Al final de cada caso de estudio, añadir un bloque breve con «¿Tienes un negocio parecido y tu web necesita una puesta a punto? Cuéntame qué necesitas y te respondo en 24 horas laborables» facilita muchísimo que el lector dé el primer paso.'
        }
      ],
      exercise: {
        title: 'Revisión final como si fueras cliente',
        instructions: 'Abre tu portfolio en el teléfono durante dos minutos. Intenta responder: ¿qué vende esta persona?, ¿ha hecho algo parecido a lo que necesito?, ¿cómo le escribo sin complicarme?',
        deliverable: 'Lista de tres ajustes finales para publicar o mejorar tu portfolio.'
      }
    }
  ]
};
