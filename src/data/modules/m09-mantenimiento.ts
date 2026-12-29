import type { Module } from '../../lib/types';

export const module09: Module = {
  slug: 'mantenimiento-y-servicios-recurrentes',
  number: '09',
  title: 'Mantenimiento y servicios recurrentes',
  shortTitle: 'Mantenimiento',
  phase: 'Negocio y crecimiento',
  description:
    'Construye ingresos estables cada mes ofreciendo tranquilidad técnica, actualizaciones, copias, seguridad y evolución continua a los clientes cuyas webs diseñas.',
  objectives: [
    'Entender por qué una web viva necesita cuidado continuo y cómo explicarlo sin meter miedo.',
    'Dominar las tareas técnicas de mantenimiento, copias, seguridad y monitorización.',
    'Diseñar paquetes escalonados con precios sostenibles en euros.',
    'Convertir un proyecto único en una relación recurrente de largo plazo.'
  ],
  estimatedTime: '2 h 45 min',
  level: 'Intermedio',
  lessons: [
    {
      slug: 'por-que-el-mantenimiento-es-una-oportunidad',
      order: 1,
      title: 'Por qué el mantenimiento web es una oportunidad de negocio',
      summary: 'Los ingresos recurrentes estabilizan tu calendario y te quitan la presión de empezar de cero cada mes.',
      duration: '12 min',
      blocks: [
        {
          type: 'paragraph',
          text: 'Imagina tener que vender dos webs nuevas cada mes solo para cubrir gastos: unas vacaciones o un mes flojo se convierten en estrés inmediato. Ahora imagina empezar cada día 1 con 15 clientes de mantenimiento a una media de 85 €/mes (1.275 € base antes de vender un solo proyecto nuevo).'
        },
        {
          type: 'paragraph',
          text: 'Para el cliente también es una ventaja real: tiene un responsable de confianza que conoce su web, responde si algo falla y evita que un problema pequeño se convierta en una caída grave en plena campaña.'
        }
      ],
      exercise: {
        title: 'Tu meta de ingresos recurrentes',
        instructions: 'Calcula tus gastos fijos mensuales y divídelos entre una cuota media de 85 €/mes para saber cuántos clientes de mantenimiento cubren tu base.',
        deliverable: 'Número objetivo de clientes recurrentes para el primer año.'
      }
    },
    {
      slug: 'servicios-mensuales-que-puedes-ofrecer',
      order: 2,
      title: 'Qué servicios se pueden ofrecer mensualmente',
      summary: 'Panorama claro de tareas preventivas, evolutivas y de soporte que aportan valor continuo.',
      duration: '11 min',
      blocks: [
        {
          type: 'list',
          title: 'Servicios habituales dentro de una cuota mensual',
          items: [
            'Actualizaciones técnicas controladas (CMS, plugins, dependencias y versiones de PHP/Node).',
            'Copias de seguridad periódicas externas y pruebas de restauración.',
            'Medidas preventivas de seguridad y revisión de accesos.',
            'Monitorización automática de disponibilidad y certificado SSL.',
            'Revisión de formularios y comprobación de entrega de correos.',
            'Optimización puntual de velocidad e imágenes.',
            'Bolsa de tiempo para cambios de contenido y soporte técnico prioritario.'
          ]
        }
      ],
      exercise: {
        title: 'Separa preventivo de cambios',
        instructions: 'Divide los servicios anteriores en tareas técnicas preventivas (se hacen aunque el cliente no pida nada) y tareas bajo demanda.',
        deliverable: 'Tabla sencilla en dos columnas.'
      }
    },
    {
      slug: 'actualizaciones-controladas',
      order: 3,
      title: 'Actualizaciones',
      summary: 'Actualizar a ciegas en producción rompe webs: realiza siempre copia previa y verificación visual.',
      duration: '10 min',
      blocks: [
        {
          type: 'paragraph',
          text: 'En sistemas como WordPress, pulsar «actualizar todo» sin copia previa puede provocar un error visual o una incompatibilidad entre plugins. Una actualización profesional sigue un orden: copia de seguridad, actualización escalonada (en entorno de pruebas si el cambio es grande), comprobación de portada y formularios.'
        }
      ],
      exercise: {
        title: 'Protocolo mensual de actualización',
        instructions: 'Escribe una lista de 5 pasos antes y después de actualizar un WordPress o proyecto Astro.',
        deliverable: 'Checklist operativa de actualizaciones.'
      }
    },
    {
      slug: 'copias-de-seguridad',
      order: 4,
      title: 'Copias de seguridad',
      summary: 'Una copia que nunca se ha probado ni se guarda fuera del servidor no te garantiza nada.',
      duration: '10 min',
      blocks: [
        {
          type: 'paragraph',
          text: 'Sigue una lógica sencilla: guarda copias automáticas de archivos y base de datos en un almacenamiento externo al servidor principal (por ejemplo, nube cifrada o repositorio aparte). Al menos una vez cada trimestre comprueba que realmente se pueden descargar y restaurar.'
        }
      ],
      exercise: {
        title: 'Política de copias por tipo de web',
        instructions: 'Define con qué frecuencia harías copias para una web estática, un blog corporativo y una tienda online con pedidos diarios.',
        deliverable: 'Tabla de frecuencias y retención recomendada.'
      }
    },
    {
      slug: 'seguridad-web-basica',
      order: 5,
      title: 'Seguridad',
      summary: 'Prevención práctica: contraseñas únicas, usuarios mínimos, actualizaciones y límite de intentos de acceso.',
      duration: '11 min',
      blocks: [
        {
          type: 'list',
          title: 'Medidas básicas que evitan la mayoría de incidencias',
          items: [
            'Eliminar plugins, temas o usuarios antiguos que ya no se utilizan.',
            'Activar autenticación en dos pasos en paneles administrativos y cuentas de hosting.',
            'Usar contraseñas únicas generadas por gestor y no compartir el usuario «admin».',
            'Limitar intentos de inicio de sesión y mantener siempre SSL vigente.'
          ]
        }
      ],
      exercise: {
        title: 'Checklist de higiene de seguridad',
        instructions: 'Revisa tus propias cuentas de dominio, hosting y panel web y apunta qué accesos carecen de verificación en dos pasos.',
        deliverable: 'Lista de mejoras aplicadas.'
      }
    },
    {
      slug: 'monitorizacion-web',
      order: 6,
      title: 'Monitorización',
      summary: 'Entérate antes que tu cliente si su web se cae o su certificado está a punto de caducar.',
      duration: '9 min',
      blocks: [
        {
          type: 'paragraph',
          text: 'Existen herramientas gratuitas y de bajo coste que comprueban cada pocos minutos si una página responde correctamente (código HTTP 200) y avisan por correo si ocurre una caída o el SSL va a caducar. Ese aviso temprano permite actuar antes de que el negocio pierda ventas o confianza.'
        }
      ],
      exercise: {
        title: 'Configura tu sistema de alertas',
        instructions: 'Define qué tres indicadores vigilarías automáticamente en cada web con contrato de mantenimiento.',
        deliverable: 'Ficha de monitorización estándar.'
      }
    },
    {
      slug: 'optimizacion-de-rendimiento',
      order: 7,
      title: 'Optimización de rendimiento',
      summary: 'Evita que la web se vuelva lenta con el paso de los meses por subir fotos de 8 MB sin comprimir.',
      duration: '10 min',
      blocks: [
        {
          type: 'paragraph',
          text: 'Es habitual entregar una web muy rápida y descubrir seis meses después que tarda el doble porque el cliente subió imágenes enormes desde el móvil. Una revisión trimestral de pesos, caché y Core Web Vitals mantiene el rendimiento sano.'
        }
      ],
      exercise: {
        title: 'Guía rápida para clientes',
        instructions: 'Redacta tres reglas sencillas para que un cliente sepa preparar una imagen antes de subirla a su blog o galería.',
        deliverable: 'Mini guía de 5 líneas.'
      }
    },
    {
      slug: 'actualizacion-de-contenidos',
      order: 8,
      title: 'Actualización de contenidos',
      summary: 'Incluye una pequeña bolsa mensual no acumulable para cambios de horarios, precios, fotos o banners.',
      duration: '10 min',
      blocks: [
        {
          type: 'paragraph',
          text: 'Las bolsas de tiempo pequeñas (por ejemplo, 30 o 60 minutos al mes) resuelven la mayoría de peticiones rápidas de una pyme. Aclara siempre por escrito que los minutos incluidos no se acumulan de un mes a otro ni sirven para construir nuevas secciones grandes.'
        }
      ],
      exercise: {
        title: 'Define qué entra en una bolsa de 1 hora',
        instructions: 'Enumera tres tareas que sí caben en una bolsa mensual de 1 hora y dos que requieren presupuesto aparte.',
        deliverable: 'Nota aclaratoria para tu hoja de planes.'
      }
    },
    {
      slug: 'soporte-tecnico',
      order: 9,
      title: 'Soporte técnico',
      summary: 'Diferencia con claridad entre soporte incluido, incidencias urgentes y soporte horario.',
      duration: '10 min',
      blocks: [
        {
          type: 'paragraph',
          text: 'Ofrecer «soporte 24/7» siendo una sola persona es inviable. Promete algo real que sí puedas cumplir: atención en horario laborable con tiempo máximo de primera respuesta (por ejemplo, 24 horas en plan básico y 8 horas laborables en plan prioritario).'
        }
      ],
      exercise: {
        title: 'Redacta tu compromiso de respuesta',
        instructions: 'Escribe un párrafo honesto con tu horario, canal de incidencias y plazo habitual de respuesta.',
        deliverable: 'Cláusula breve de soporte.'
      }
    },
    {
      slug: 'revision-de-formularios',
      order: 10,
      title: 'Revisión de formularios',
      summary: 'El fallo más caro y silencioso en una web es un formulario que deja de enviar correos sin avisar.',
      duration: '9 min',
      blocks: [
        {
          type: 'paragraph',
          text: 'Cambios de DNS, caducidad de contraseñas SMTP o filtros de spam pueden hacer que un negocio pierda consultas durante semanas sin notarlo. Una prueba mensual real enviando un mensaje de control ahorra muchos disgustos.'
        }
      ],
      exercise: {
        title: 'Rutina mensual de formularios',
        instructions: 'Añade a tu calendario una tarea recurrente el primer lunes de cada mes para probar el formulario de tus webs en mantenimiento.',
        deliverable: 'Registro de comprobación con fecha y estado.'
      }
    },
    {
      slug: 'comprobacion-de-disponibilidad',
      order: 11,
      title: 'Comprobación de disponibilidad',
      summary: 'Combina vigilancia automática con un repaso visual humano de las páginas clave cada mes.',
      duration: '9 min',
      blocks: [
        {
          type: 'paragraph',
          text: 'Un monitor automático detecta si el servidor se apaga, pero no siempre detecta si un botón se movió o si el mapa dejó de mostrarse. Un repaso humano de 5 minutos en móvil y escritorio completa la revisión.'
        }
      ],
      exercise: {
        title: 'Lista de 4 pantallas clave',
        instructions: 'Define qué cuatro páginas visitarías cada mes en la web de una clínica o restaurante para validar su disponibilidad real.',
        deliverable: 'Lista breve de control visual.'
      }
    },
    {
      slug: 'como-crear-paquetes-de-mantenimiento',
      order: 12,
      title: 'Cómo crear paquetes de mantenimiento',
      summary: 'Tres niveles claros de servicio con precios orientativos en euros fáciles de comparar.',
      duration: '14 min',
      blocks: [
        {
          type: 'table',
          caption: 'Ejemplos orientativos de planes mensuales de mantenimiento (base imponible)',
          headers: ['Nivel', 'Precio orientativo', 'Qué incluye', 'Ideal para'],
          rows: [
            ['Esencial', '49 € – 65 € / mes', 'Copias semanales externas, actualizaciones mensuales, monitorización, SSL y revisión de formularios', 'Webs corporativas sencillas o Astro con pocos cambios'],
            ['Profesional', '85 € – 120 € / mes', 'Todo Esencial + copias diarias, revisión de seguridad, informe breve mensual y 1 h de cambios de contenido', 'WordPress activos, clínicas y restaurantes'],
            ['Prioritario / Tienda', '150 € – 240 € / mes', 'Todo Profesional + respuesta prioritaria laborable, revisión de pasarelas/pedidos y 2,5 h de mejoras al mes', 'Tiendas online y negocios críticos']
          ]
        },
        {
          type: 'notice',
          tone: 'info',
          title: 'Por qué funcionan tres opciones',
          text: 'Ofrecer tres planes claros evita el regateo y deja que cada cliente elija según su nivel de actividad y tranquilidad deseada.'
        }
      ],
      exercise: {
        title: 'Personaliza tus tres planes',
        instructions: 'Ajusta los nombres, horas incluidas y precios orientativos de la tabla anterior usando la Calculadora de mantenimiento del Laboratorio.',
        deliverable: 'Tabla comercial de tus tres planes de mantenimiento.'
      }
    },
    {
      slug: 'como-calcular-precios-mensuales',
      order: 13,
      title: 'Cómo calcular precios mensuales',
      summary: 'Asegúrate de que cada cuota cubre tu tiempo técnico, tu herramienta de gestión y un margen sano.',
      duration: '11 min',
      blocks: [
        {
          type: 'paragraph',
          text: 'No fijes precios copiando al azar lo que cobra otro en internet. Suma las horas reales mensuales (por ejemplo, 0,5 h preventivas + 1 h bolsa media de cambios = 1,5 h), multiplícalas por tu tarifa horaria y añade el coste de copias/herramientas y un margen de disponibilidad.'
        }
      ],
      exercise: {
        title: 'Comprueba la rentabilidad de un plan',
        instructions: 'Simula en el Laboratorio un plan de 90 € al mes con 2 horas reales de trabajo y evalúa si es sostenible.',
        deliverable: 'Análisis de tarifa efectiva por hora del plan.'
      }
    },
    {
      slug: 'como-presentar-un-contrato-de-mantenimiento',
      order: 14,
      title: 'Cómo presentar un contrato de mantenimiento',
      summary: 'Documenta alcance, exclusiones, periodicidad de cobro y facilidad de cancelación sin permanencias abusivas.',
      duration: '11 min',
      blocks: [
        {
          type: 'list',
          title: 'Puntos esenciales de un acuerdo de mantenimiento',
          items: [
            'Tareas exactas incluidas y límite de horas mensuales de cambios.',
            'Qué queda fuera (rediseños, nuevas secciones, ataques por negligencia de terceros o caída propia del hosting).',
            'Horario de soporte y tiempo de respuesta estimado.',
            'Forma de pago (domiciliación o transferencia mensual/trimestral/anual) y preaviso de cancelación (p. ej. 15 días).'
          ]
        }
      ],
      exercise: {
        title: 'Revisa la plantilla de mantenimiento',
        instructions: 'Abre la sección Recursos y adapta la plantilla «Plan de mantenimiento mensual» a tus propios servicios.',
        deliverable: 'Hoja lista para adjuntar al entregar una web.'
      }
    },
    {
      slug: 'convertir-cliente-de-diseno-en-recurrente',
      order: 15,
      title: 'Cómo conseguir que un cliente de diseño se convierta en cliente recurrente',
      summary: 'Siembra la idea desde la propuesta inicial y presenta el plan justo en el momento de entregar la web.',
      duration: '11 min',
      blocks: [
        {
          type: 'paragraph',
          text: 'No sorprendas al cliente con un gasto mensual inesperado el último día. Menciónalo brevemente desde la primera propuesta («Tras publicar, la web es vuestra sin obligación; además ofrecemos planes opcionales de cuidado mensual»). Cuando la web queda publicada y están satisfechos, suele bastar con enviar un resumen sencillo.'
        },
        {
          type: 'template',
          title: 'Mensaje al terminar el periodo de garantía',
          content: 'Hola, [Nombre]. Ya se ha cumplido el primer mes desde que publicamos la nueva web y todo está funcionando correctamente. A partir de ahora, si preferís olvidaros de actualizaciones, copias, revisiones de formularios y pequeños cambios puntuales, tenéis disponibles nuestros tres planes opcionales (adjunto resumen). Si preferís gestionarlo vosotros, sin ningún problema: tenéis ya toda la documentación de entrega. ¿Qué os resulta más cómodo?'
        }
      ],
      exercise: {
        title: 'Plan de transición post-lanzamiento',
        instructions: 'Anota qué día tras la publicación enviarás el informe del primer mes junto a la opción de mantenimiento.',
        deliverable: 'Recordatorio estándar de postventa.'
      }
    }
  ]
};
