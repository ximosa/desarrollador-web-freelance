import type { Module } from '../../lib/types';

export const module07: Module = {
  slug: 'desarrollo-y-entrega-al-cliente',
  number: '07',
  title: 'Desarrollo y entrega al cliente',
  shortTitle: 'Entrega',
  phase: 'Ejecución y entrega',
  description:
    'Recorre todo el proceso técnico y operativo desde el entorno local hasta la publicación final: Astro, WordPress, dominios, DNS, SSL, QA, accesibilidad, rendimiento y entrega segura.',
  objectives: [
    'Elegir la herramienta técnica adecuada (Astro, WordPress u otros sistemas) según las necesidades del cliente.',
    'Gestionar dominios, hosting, registros DNS y certificados SSL sin caídas.',
    'Aplicar una lista de control profesional de calidad, responsive, accesibilidad y rendimiento.',
    'Entregar credenciales, documentación y formación de forma segura.'
  ],
  estimatedTime: '3 h 05 min',
  level: 'Intermedio',
  lessons: [
    {
      slug: 'organizar-el-proceso-de-desarrollo',
      order: 1,
      title: 'Cómo organizar el proceso de desarrollo',
      summary: 'Trabaja siempre con entorno local, control de versiones y entorno de pruebas antes de tocar el dominio real.',
      duration: '12 min',
      blocks: [
        {
          type: 'paragraph',
          text: 'Nunca diseñes ni hagas cambios directamente sobre la web activa de un cliente que recibe visitas cada día. Separar el desarrollo en tres pasos (local, pruebas y producción) evita cortes de servicio y sustos innecesarios.'
        },
        {
          type: 'list',
          title: 'Flujo técnico ordenado',
          items: [
            'Desarrollo local: donde maquetas y pruebas con tranquilidad.',
            'Control de versiones con Git: historial claro de cambios para volver atrás en segundos.',
            'Entorno de pruebas (staging): enlace privado donde el cliente revisa y aprueba.',
            'Publicación controlada (producción): paso final cuando todo está verificado.'
          ]
        }
      ],
      exercise: {
        title: 'Define tu flujo de ramas',
        instructions: 'Anota qué pasos seguirás con Git y staging en tu próximo proyecto (crear repositorio, rama de desarrollo, despliegue de vista previa y paso a producción).',
        deliverable: 'Guía personal de cuatro pasos.'
      }
    },
    {
      slug: 'trabajar-con-astro-wordpress-y-otros',
      order: 2,
      title: 'Cómo trabajar con Astro, WordPress y otros sistemas',
      summary: 'Elige la herramienta según quién va a mantener la web y qué necesita el negocio, no solo por preferencia personal.',
      duration: '14 min',
      blocks: [
        {
          type: 'table',
          caption: 'Comparativa práctica para decidir la tecnología de un proyecto',
          headers: ['Sistema', 'Ideal para', 'Ventaja principal', 'Cuidado habitual'],
          rows: [
            ['Astro (estático)', 'Webs corporativas, landing pages, portfolios, academias', 'Velocidad excelente, seguridad alta y mantenimiento mínimo', 'Si el cliente edita mucho contenido, añadir CMS o Git'],
            ['WordPress', 'Blogs activos, clínicas o pymes que editan páginas cada semana', 'El cliente ya conoce el panel y hay ecosistema enorme', 'Exige actualizaciones, copias y seguridad continua'],
            ['Shopify / WooCommerce', 'Tiendas online con catálogo, pagos y envíos', 'Pasarelas y gestión de pedidos ya resueltas', 'Revisar comisiones, licencias y rendimiento']
          ]
        },
        {
          type: 'example',
          title: 'Decisión acertada en dos negocios distintos',
          business: 'Asesoría vs. revista local',
          text: 'Una asesoría que cambia sus textos dos veces al año agradece una web ligera en Astro que no se rompe ni pide actualizaciones semanales. Un medio digital que publica tres artículos diarios se beneficia de un CMS visual como WordPress o un CMS headless sencillo.'
        }
      ],
      exercise: {
        title: 'Justifica tu elección técnica',
        instructions: 'Elige tres negocios (restaurante, tienda de ropa con 80 productos y despacho de abogados) y explica en dos líneas qué tecnología recomendarías a cada uno.',
        deliverable: 'Matriz de recomendación técnica.'
      }
    },
    {
      slug: 'gestionar-dominios-y-hosting',
      order: 3,
      title: 'Cómo gestionar dominios y hosting',
      summary: 'La regla de oro: el dominio y el alojamiento deben estar siempre a nombre del cliente.',
      duration: '12 min',
      blocks: [
        {
          type: 'paragraph',
          text: 'Poner el dominio de una empresa a tu nombre personal genera conflictos legales y administrativos cuando la relación termina o si el cliente crece. Es mucho más profesional ayudarle a contratarlo con su propia cuenta y pedir un acceso de colaborador o delegado técnico.'
        },
        {
          type: 'list',
          title: 'Qué revisar al elegir alojamiento',
          items: [
            'Ubicación del servidor cercana al público objetivo (Europa/España para pymes españolas).',
            'Copias de seguridad automáticas diarias y soporte técnico ágil en español.',
            'Certificados SSL incluidos y renovación automática.',
            'Separación clara entre servicio web y correo corporativo cuando el correo es crítico.'
          ]
        }
      ],
      exercise: {
        title: 'Guía rápida para tu cliente',
        instructions: 'Redacta cinco pasos claros para explicar a un cliente no técnico cómo contratar un dominio y añadirte como administrador.',
        deliverable: 'Instructivo breve reutilizable.'
      }
    },
    {
      slug: 'como-configurar-dns',
      order: 4,
      title: 'Cómo configurar DNS',
      summary: 'Entiende los registros esenciales (A, CNAME, MX y TXT) sin romper nunca el correo electrónico de la empresa.',
      duration: '13 min',
      blocks: [
        {
          type: 'paragraph',
          text: 'Los registros DNS son como la agenda de teléfonos de internet: le dicen al navegador en qué servidor está la web y en qué servidor se entrega el correo. Tocarlos sin mirar antes los registros actuales puede dejar a una empresa sin email durante horas.'
        },
        {
          type: 'table',
          caption: 'Registros DNS básicos explicados de forma cotidiana',
          headers: ['Registro', 'Para qué sirve', 'Precaución al cambiarlo'],
          rows: [
            ['A / AAAA', 'Apunta el dominio a la dirección IP del servidor web', 'Anotar el valor anterior antes de editar'],
            ['CNAME', 'Crea un alias (por ejemplo, www apuntando al dominio principal)', 'No mezclar con registros conflictivos en el dominio raíz'],
            ['MX', 'Indica qué servidor recibe el correo electrónico', 'NO modificar al publicar solo la web'],
            ['TXT', 'Verificaciones de dominio y seguridad de correo (SPF, DKIM, DMARC)', 'Mantener intactos los que ya existen para correo']
          ]
        },
        {
          type: 'notice',
          tone: 'caution',
          title: 'Antes de cambiar un solo registro',
          text: 'Haz siempre una captura de pantalla o exporta el archivo de zona DNS original. Si algo falla, podrás restaurarlo en minutos.'
        }
      ],
      exercise: {
        title: 'Protocolo seguro de DNS',
        instructions: 'Escribe una comprobación de 4 puntos antes de cambiar las DNS de una web que ya tiene correo corporativo activo.',
        deliverable: 'Checklist previo de migración DNS.'
      }
    },
    {
      slug: 'gestionar-certificados-ssl',
      order: 5,
      title: 'Cómo gestionar certificados SSL',
      summary: 'Asegura que la web cargue siempre bajo HTTPS y evita advertencias de sitio no seguro.',
      duration: '10 min',
      blocks: [
        {
          type: 'list',
          title: 'Comprobaciones básicas de SSL',
          items: [
            'Activar certificado válido (por ejemplo, Let’s Encrypt o el incluido en el hosting/CDN).',
            'Configurar redirección 301 automática de http:// a https:// y elegir versión canónica (con www o sin www).',
            'Verificar que no existan recursos «mixtos» (imágenes o scripts cargando por http:// en una web https://).',
            'Comprobar que la renovación automática está activa para evitar caducidades inesperadas.'
          ]
        }
      ],
      exercise: {
        title: 'Prueba de redirecciones',
        instructions: 'Comprueba en un proyecto propio o de práctica qué ocurre al escribir http://, https:// y www. antes del dominio.',
        deliverable: 'Verificación de que todas las variantes redirigen a una sola URL principal.'
      }
    },
    {
      slug: 'como-publicar-una-web',
      order: 6,
      title: 'Cómo publicar una web',
      summary: 'El lanzamiento controlado: copia previa, redirecciones de URLs antiguas y comprobación en tiempo real.',
      duration: '12 min',
      blocks: [
        {
          type: 'paragraph',
          text: 'Evita lanzar una web nueva un viernes por la tarde antes de un puente. El mejor momento suele ser de lunes a miércoles por la mañana, cuando tienes margen para atender cualquier incidencia técnica con tranquilidad.'
        },
        {
          type: 'list',
          title: 'Pasos de un lanzamiento sin sustos',
          items: [
            'Guardar copia completa de la web antigua antes de sustituirla.',
            'Preparar redirecciones 301 de las páginas antiguas que ya estaban en Google hacia las nuevas equivalentes.',
            'Quitar la etiqueta de «no indexar» (noindex) que se usa en el entorno de pruebas.',
            'Enviar el formulario de contacto de prueba y verificar que llega a la bandeja real del cliente.'
          ]
        }
      ],
      exercise: {
        title: 'Mapa de redirecciones',
        instructions: 'Imagina una web antigua con /quienes-somos.html y /productos.php que pasa a /sobre-nosotros y /servicios. Escribe qué redirecciones necesitas.',
        deliverable: 'Tabla sencilla de origen a destino (301).'
      }
    },
    {
      slug: 'comprobar-que-todo-funciona',
      order: 7,
      title: 'Cómo comprobar que todo funciona',
      summary: 'Un repaso sistemático de enlaces, formularios, textos y metadatos antes de decir «ya está publicada».',
      duration: '11 min',
      blocks: [
        {
          type: 'checklist',
          title: 'Revisión funcional esencial antes de entregar',
          items: [
            'Todos los enlaces del menú, botones y pie de página llevan a destinos reales.',
            'El formulario valida campos vacíos, muestra mensaje claro de confirmación y envía el correo real.',
            'No quedan textos de prueba, «Lorem ipsum» ni fotos temporales.',
            'El favicon, título de pestaña y meta descripción están configurados correctamente.',
            'Existe una página 404 útil con enlace para volver al inicio.'
          ]
        }
      ],
      exercise: {
        title: 'Auditoría de pre-lanzamiento',
        instructions: 'Usa la plantilla «Lista de comprobación antes de publicar» de la biblioteca de Recursos y pruébala sobre un proyecto tuyo.',
        deliverable: 'Checklist completada con hallazgos corregidos.'
      }
    },
    {
      slug: 'pruebas-responsive',
      order: 8,
      title: 'Cómo realizar pruebas responsive',
      summary: 'Más de la mitad de las visitas locales llegan desde el móvil: pruébalo en pantallas pequeñas reales.',
      duration: '11 min',
      blocks: [
        {
          type: 'list',
          title: 'Puntos críticos que revisar en móvil y tableta',
          items: [
            'Comprobar que no exista desplazamiento horizontal accidental en 360 px y 390 px de ancho.',
            'Verificar que los botones y enlaces sean fáciles de pulsar con el pulgar (altura mínima cómoda de 44 px).',
            'Revisar que el menú móvil se abre, se cierra y permite navegar sin tapar contenido.',
            'Probar formularios desde teclado móvil real (correo, teléfono, selección).'
          ]
        }
      ],
      exercise: {
        title: 'Prueba en tres anchos',
        instructions: 'Revisa una web propia en 375 px (móvil), 768 px (tableta) y 1440 px (escritorio) anotando cualquier salto o texto demasiado apretado.',
        deliverable: 'Lista de correcciones visuales detectadas.'
      }
    },
    {
      slug: 'comprobar-accesibilidad-y-rendimiento',
      order: 9,
      title: 'Cómo comprobar accesibilidad y rendimiento',
      summary: 'Una web rápida y accesible llega a más personas, posiciona mejor y se percibe más profesional.',
      duration: '12 min',
      blocks: [
        {
          type: 'list',
          title: 'Comprobaciones básicas de accesibilidad y velocidad',
          items: [
            'Contraste suficiente entre texto y fondo para leer bien incluso con luz de calle.',
            'Un único H1 claro por página y encabezados ordenados sin saltar niveles al azar.',
            'Textos alternativos (alt) descriptivos en imágenes informativas y etiquetas label en formularios.',
            'Navegación básica con teclado (Tab) con foco visible.',
            'Imágenes redimensionadas y en formatos modernos (WebP o AVIF) con carga diferida bajo el primer pantallazo.'
          ]
        }
      ],
      exercise: {
        title: 'Inspección rápida de rendimiento',
        instructions: 'Pasa una web por las herramientas de auditoría del navegador (Lighthouse) y prioriza las tres mejoras más impactantes.',
        deliverable: 'Resumen de tres optimizaciones concretas.'
      }
    },
    {
      slug: 'entregar-credenciales-de-forma-segura',
      order: 10,
      title: 'Cómo entregar credenciales de forma segura',
      summary: 'Deja de enviar contraseñas definitivas en correos en texto plano.',
      duration: '10 min',
      blocks: [
        {
          type: 'list',
          title: 'Buenas prácticas de seguridad al entregar accesos',
          items: [
            'Utilizar un gestor de contraseñas compartido o enlaces seguros de un solo uso con caducidad.',
            'Crear un usuario propio para el cliente con su correo y recomendarle activar la verificación en dos pasos.',
            'Nunca mezclar usuario y contraseña en el mismo correo de entrega que describe la web.',
            'Eliminar o revocar accesos temporales que ya no vayas a necesitar si no contratan mantenimiento.'
          ]
        }
      ],
      exercise: {
        title: 'Organiza tu inventario de accesos',
        instructions: 'Prepara una plantilla limpia (sin contraseñas reales) con columnas: Servicio, URL de acceso, Correo titular, Dónde se guarda la clave.',
        deliverable: 'Hoja guía de entrega de accesos.'
      }
    },
    {
      slug: 'como-documentar-el-proyecto',
      order: 11,
      title: 'Cómo documentar el proyecto',
      summary: 'Un manual breve de dos páginas evita docenas de llamadas para preguntas básicas.',
      duration: '11 min',
      blocks: [
        {
          type: 'list',
          title: 'Qué incluir en la documentación final',
          items: [
            'Resumen técnico sencillo: dónde está alojada la web, dónde está el dominio y qué tecnología usa.',
            'Qué incluye y qué no incluye el mantenimiento (o cómo pedir cambios puntuales).',
            'Pasos ilustrados para tareas frecuentes (cambiar un horario, publicar una noticia, revisar mensajes).',
            'Copia de seguridad inicial de la versión publicada y fecha de entrega.'
          ]
        }
      ],
      exercise: {
        title: 'Índice de tu manual de entrega',
        instructions: 'Redacta los cinco apartados que incluirás siempre en el documento de entrega al cliente.',
        deliverable: 'Índice adaptado usando la plantilla de Recursos.'
      }
    },
    {
      slug: 'formar-al-cliente-para-usar-su-web',
      order: 12,
      title: 'Cómo formar al cliente para que pueda utilizar su web',
      summary: 'Una sesión práctica de 30–45 minutos grabada en vídeo reduce errores y aumenta muchísimo la satisfacción.',
      duration: '10 min',
      blocks: [
        {
          type: 'paragraph',
          text: 'En vez de explicar veinte botones técnicos que nadie va a usar, enseña exactamente las tres acciones que el cliente sí hará (por ejemplo: cambiar un texto, subir un artículo y comprobar una copia). Graba la pantalla con permiso para que puedan consultarla seis meses después.'
        }
      ],
      exercise: {
        title: 'Guion de formación de 30 minutos',
        instructions: 'Anota las tres tareas prácticas que harías repetir al propio cliente durante la videollamada de formación.',
        deliverable: 'Agenda breve de formación.'
      }
    },
    {
      slug: 'como-cerrar-formalmente-el-trabajo',
      order: 13,
      title: 'Cómo cerrar formalmente el trabajo',
      summary: 'Cierra la entrega por escrito para delimitar el fin del proyecto y el inicio de la garantía o el mantenimiento.',
      duration: '10 min',
      blocks: [
        {
          type: 'template',
          title: 'Mensaje de cierre formal de entrega',
          content: 'Hola, [Nombre]. Tal y como acordamos, la nueva web ([dominio]) ya está publicada, probada y operativa con todos los entregables previstos en la propuesta.\n\nTe adjunto el documento de entrega con la guía de uso y las referencias de acceso. Durante los próximos [30] días tienes cobertura para cualquier fallo técnico relacionado con el trabajo realizado.\n\nA partir de aquí, si queréis delegar actualizaciones, copias y pequeños cambios mensuales, podéis elegir cualquiera de los planes de mantenimiento adjuntos. ¡Ha sido un placer trabajar con vosotros!'
        }
      ],
      exercise: {
        title: 'Adapta tu cierre formal',
        instructions: 'Personaliza el mensaje anterior con tu plazo de garantía técnica y el modo en que presentarás el mantenimiento.',
        deliverable: 'Plantilla definitiva de cierre.'
      }
    }
  ]
};
