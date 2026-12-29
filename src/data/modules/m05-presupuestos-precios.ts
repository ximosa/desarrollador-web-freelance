import type { Module } from '../../lib/types';

export const module05: Module = {
  slug: 'presupuestos-y-precios',
  number: '05',
  title: 'Presupuestos y precios',
  shortTitle: 'Precios',
  phase: 'Captación y ventas',
  description:
    'Aprende a calcular precios realistas en euros sin trabajar a pérdidas: tarifa por hora, proyectos cerrados, márgenes, anticipos y ejemplos completos para ocho tipos de proyectos web.',
  objectives: [
    'Calcular una tarifa por hora sostenible basada en gastos y horas realmente facturables.',
    'Presupuestar proyectos cerrados incluyendo revisiones, gestión y margen de imprevistos.',
    'Establecer anticipos, hitos de pago y presupuestos claros para cambios fuera de alcance.',
    'Usar referencias orientativas en euros para ocho tipos habituales de proyecto.'
  ],
  estimatedTime: '3 h 15 min',
  level: 'Intermedio',
  lessons: [
    {
      slug: 'como-calcular-el-precio-de-una-pagina-web',
      order: 1,
      title: 'Cómo calcular el precio de una página web',
      summary: 'No existe un precio universal para «una web»: el importe depende del alcance, la complejidad, el riesgo y el valor para el negocio.',
      duration: '13 min',
      blocks: [
        {
          type: 'paragraph',
          text: 'Preguntar «¿cuánto cuesta una web?» es parecido a preguntar «¿cuánto cuesta una reforma?». No vale lo mismo pintar una habitación que reformar una cocina completa con fontanería nueva. En web sucede exactamente igual.'
        },
        {
          type: 'list',
          title: 'Los cuatro componentes de un presupuesto sólido',
          items: [
            'Tiempo real de trabajo: reuniones, planificación, diseño, desarrollo, pruebas y formación (no solo las horas de código).',
            'Costes directos del proyecto: licencias, tipografías, plugins de pago, dominio/hosting si los gestionas o colaboradores externos.',
            'Margen de seguridad e imprevistos: entre un 15 % y un 25 % para absorber pequeñas desviaciones inevitables.',
            'Valor y complejidad: no tiene el mismo impacto ni responsabilidad una página informativa sencilla que una tienda online con cientos de pedidos.'
          ]
        },
        {
          type: 'notice',
          tone: 'caution',
          title: 'Importante sobre todos los ejemplos económicos de este módulo',
          text: 'Las cifras en euros mostradas en este curso son orientativas (base imponible antes de IVA/IRPF según corresponda en España) y sirven únicamente para aprender a calcular. Cada presupuesto depende del alcance real, la experiencia, la ciudad y el mercado.'
        }
      ],
      exercise: {
        title: 'Desglosa un proyecto real',
        instructions: 'Elige una web sencilla de cinco páginas y apunta todas las tareas ocultas que sueles olvidar: llamadas, correos, pruebas en móvil, configuración DNS y sesión de formación.',
        deliverable: 'Lista completa de tareas con horas estimadas.'
      }
    },
    {
      slug: 'como-calcular-una-tarifa-por-hora',
      order: 2,
      title: 'Cómo calcular una tarifa por hora',
      summary: 'Una fórmula sencilla para entender por qué dividir tu sueldo deseado entre 160 horas al mes te hace perder dinero.',
      duration: '15 min',
      blocks: [
        {
          type: 'paragraph',
          text: 'Un freelance no puede facturar 40 horas a la semana durante 52 semanas. Hay vacaciones, festivos, bajas puntuales, reuniones comerciales, presupuestos que no se aprueban, facturación y formación. Si trabajas 1.760 horas al año, es realista poder facturar alrededor de 950 a 1.150 horas anuales.'
        },
        {
          type: 'table',
          caption: 'Ejemplo orientativo de cálculo de tarifa mínima antes de impuestos',
          headers: ['Concepto anual estimado', 'Importe orientativo'],
          rows: [
            ['Ingresos brutos anuales objetivo (antes de impuestos)', '30.000 €'],
            ['Gastos de actividad (cuota, gestoría, software, equipo, seguros)', '7.500 €'],
            ['Facturación anual necesaria (antes de IVA)', '37.500 €'],
            ['Horas facturables estimadas al año (aprox. 22 h/semana × 45 sem.)', '990 h'],
            ['Tarifa horaria mínima orientativa', '37,88 €/h (~40–45 €/h)']
          ]
        },
        {
          type: 'paragraph',
          text: 'Recuerda que en este cálculo hablamos de ingresos brutos antes de impuestos personales (IRPF) y sin IVA repercutido. Puedes practicar tus propios números en la Calculadora de Rentabilidad del Laboratorio Freelance.'
        }
      ],
      exercise: {
        title: 'Calcula tu tarifa de referencia',
        instructions: 'Abre el Laboratorio Freelance > Calculadora de rentabilidad e introduce tus propios gastos mensuales, objetivo anual y horas facturables.',
        deliverable: 'Tu tarifa horaria mínima orientativa y tu tarifa recomendada con margen.'
      }
    },
    {
      slug: 'como-presupuestar-proyectos-cerrados',
      order: 3,
      title: 'Cómo presupuestar proyectos cerrados',
      summary: 'Cómo convertir tus horas y riesgos en un precio cerrado comprensible y justo para ambas partes.',
      duration: '13 min',
      blocks: [
        {
          type: 'paragraph',
          text: 'A la mayoría de pymes les tranquiliza conocer el importe total desde el principio antes que recibir un cheque en blanco por horas. Para presupuestar a precio cerrado sin pillarte los dedos, desglosa por fases y define el alcance por escrito.'
        },
        {
          type: 'template',
          title: 'Fórmula de presupuesto cerrado',
          content: 'Precio cerrado = (Horas totales estimadas × Tarifa horaria + Costes directos) × (1 + Margen de imprevistos 15–25 %)'
        },
        {
          type: 'example',
          title: 'Cálculo paso a paso de una web corporativa',
          business: 'Asesoría fiscal de 4 personas',
          text: 'Reunión y briefing (3 h) + Arquitectura y wireframe (5 h) + Diseño UI (8 h) + Desarrollo en Astro y responsive (12 h) + Formulario, SEO básico y pruebas (4 h) + 2 rondas de cambios (4 h) + Publicación y formación (2 h) = 38 h. A 45 €/h = 1.710 € + 20 % de margen = 2.052 € → presupuesto redondeado a 2.050 € + impuestos.'
        }
      ],
      exercise: {
        title: 'Presupuesta con margen real',
        instructions: 'Usa la Calculadora de presupuestos web del Laboratorio para simular un proyecto de 30 horas a 45 €/h con 20 % de margen y compara el resultado con tu intuición inicial.',
        deliverable: 'Desglose escrito por fases y total orientativo.'
      }
    },
    {
      slug: 'como-calcular-costes-y-margenes',
      order: 4,
      title: 'Cómo calcular costes y márgenes',
      summary: 'No confundas facturación con dinero disponible: aprende a separar costes directos, gastos fijos y beneficio.',
      duration: '12 min',
      blocks: [
        {
          type: 'paragraph',
          text: 'Si cobras 2.000 € por una tienda online pero te gastas 300 € en plugins, 200 € en fotos de stock y 500 € en un colaborador externo, tu ingreso real por tu trabajo no son 2.000 € sino 1.000 €. Sobre ese importe todavía debes cubrir gastos fijos y reservar impuestos.'
        },
        {
          type: 'list',
          title: 'Diferencia entre costes directos y gastos fijos',
          items: [
            'Costes directos (variables): existen solo porque haces ese proyecto (licencias, pasarelas, copywriting contratado, banco de imágenes).',
            'Gastos fijos (de estructura): los pagas aunque no entre ningún proyecto ese mes (cuota de autónomo, gestoría, internet, herramientas, amortización de portátil).',
            'Margen comercial: colchón extra para crecer, cubrir imprevistos y remunerar el riesgo de asumir un precio cerrado.'
          ]
        }
      ],
      exercise: {
        title: 'Lista de tus gastos fijos',
        instructions: 'Apunta todos los pagos mensuales recurrentes necesarios para tu actividad web (herramientas, dominio, gestoría, equipo, cuota estimada).',
        deliverable: 'Suma mensual y anual de gastos fijos de tu actividad.'
      }
    },
    {
      slug: 'como-valorar-el-tiempo-de-trabajo',
      order: 5,
      title: 'Cómo valorar el tiempo de trabajo',
      summary: 'Mide tus horas reales durante dos proyectos para dejar de subestimar el tiempo que lleva cada entrega.',
      duration: '11 min',
      blocks: [
        {
          type: 'paragraph',
          text: 'La mayoría de profesionales subestima entre un 30 % y un 50 % el tiempo de sus proyectos porque solo cuentan el rato que están maquetando, olvidando correos, esperas, pequeñas correcciones, subidas al servidor y reuniones.'
        },
        {
          type: 'paragraph',
          text: 'No necesitas un sistema complejo: un cronómetro gratuito o una hoja simple donde apuntes inicio, fin y fase te dará datos oro para presupuestar con precisión el siguiente encargo.'
        },
        {
          type: 'list',
          title: 'Qué fases conviene registrar por separado',
          items: [
            'Preparación y reuniones',
            'Diseño y prototipado',
            'Desarrollo y contenidos',
            'Pruebas y correcciones',
            'Revisiones pedidas por el cliente',
            'Publicación, documentación y soporte inicial'
          ]
        }
      ],
      exercise: {
        title: 'Auditoría de tiempo de una semana',
        instructions: 'Durante cinco días laborables anota cuánto tardas realmente en cada tarea de diseño, correos o desarrollo y compáralo con lo que pensabas que te iba a llevar.',
        deliverable: 'Comparativa entre tiempo estimado y tiempo real.'
      }
    },
    {
      slug: 'como-incluir-revisiones-en-el-presupuesto',
      order: 6,
      title: 'Cómo incluir revisiones en el presupuesto',
      summary: 'Acotar el número y formato de las revisiones protege tu calendario y ofrece claridad al cliente.',
      duration: '11 min',
      blocks: [
        {
          type: 'paragraph',
          text: 'Prometer «cambios ilimitados hasta que te encante» suena generoso, pero invita al cliente a probar ideas sin criterio y convierte un proyecto de 1.500 € en una carga de tres meses.'
        },
        {
          type: 'list',
          title: 'Estándar equilibrado para incluir en el presupuesto',
          items: [
            '2 rondas de revisiones agrupadas: una tras aprobar el diseño/estructura y otra antes de publicar.',
            'El cliente envía todos los comentarios juntos en un solo correo o documento (no diez mensajes sueltos por WhatsApp).',
            'Cada ronda tiene un plazo máximo de respuesta (p. ej. 5 días laborables).',
            'Las rondas adicionales o cambios que contradigan algo ya aprobado se presupuestan aparte (por tarifa horaria o precio cerrado).'
          ]
        }
      ],
      exercise: {
        title: 'Redacta tu cláusula de revisiones',
        instructions: 'Escribe un párrafo de cuatro líneas en tono cordial y firme para pegar en todos tus presupuestos.',
        deliverable: 'Cláusula reutilizable sobre revisiones incluidas y extras.'
      }
    },
    {
      slug: 'como-cobrar-anticipos',
      order: 7,
      title: 'Cómo cobrar anticipos',
      summary: 'El anticipo no es desconfianza: reserva tu agenda y demuestra compromiso real por ambas partes.',
      duration: '11 min',
      blocks: [
        {
          type: 'paragraph',
          text: 'Al igual que un carpintero pide una señal para comprar la madera y reservar la semana en su taller, tú necesitas un anticipo para bloquear tu tiempo y rechazar otros encargos.'
        },
        {
          type: 'list',
          title: 'Cómo explicarlo con naturalidad',
          items: [
            '«Para reservar fecha en mi calendario y comenzar la fase de estructura trabajamos con un 40 % o 50 % inicial.»',
            'Emite siempre factura formal del anticipo con sus conceptos claros.',
            'No publiques la web en el dominio final del cliente ni entregues accesos definitivos hasta recibir el pago final.'
          ]
        }
      ],
      exercise: {
        title: 'Define tu política de cobros',
        instructions: 'Elige un esquema fijo para proyectos pequeños (menos de 1.000 €) y otro para proyectos medianos (más de 1.500 €).',
        deliverable: 'Política escrita de anticipos y plazos de pago de factura.'
      }
    },
    {
      slug: 'como-establecer-pagos-por-fases',
      order: 8,
      title: 'Cómo establecer pagos por fases',
      summary: 'Divide proyectos medianos y grandes en hitos ligados a entregas concretas para cuidar tu tesorería.',
      duration: '11 min',
      blocks: [
        {
          type: 'table',
          caption: 'Esquemas habituales de pago por hitos',
          headers: ['Tamaño del proyecto', 'Distribución habitual', 'Momento de facturación'],
          rows: [
            ['Pequeño (< 1.000 €)', '50 % / 50 %', 'Inicio y antes de publicar'],
            ['Mediano (1.000 € – 3.500 €)', '40 % / 30 % / 30 %', 'Inicio, validación de diseño y antes de publicar'],
            ['Grande (> 3.500 €)', '30 % / 30 % / 25 % / 15 %', 'Inicio, diseño, desarrollo en pruebas y entrega final']
          ]
        },
        {
          type: 'notice',
          tone: 'caution',
          title: 'Consejo clave sobre el último pago',
          text: 'Vincula el último pago a «la web terminada en entorno de pruebas lista para publicar», no a una fecha indefinida en la que el cliente decida entregar las fotos seis meses después.'
        }
      ],
      exercise: {
        title: 'Aplica pagos por fases',
        instructions: 'Divide un proyecto de 2.400 € en tres hitos con sus importes exactos y su condición de disparo.',
        deliverable: 'Tabla de hitos lista para copiar en una propuesta.'
      }
    },
    {
      slug: 'como-presupuestar-cambios-fuera-del-alcance',
      order: 9,
      title: 'Cómo presupuestar cambios fuera del alcance inicial',
      summary: 'Un método educado y rápido para valorar extras sin bloquear el proyecto ni regalar trabajo.',
      duration: '12 min',
      blocks: [
        {
          type: 'paragraph',
          text: 'Es completamente normal que a mitad del proyecto al cliente se le ocurra añadir un segundo idioma, un sistema de reservas o tres páginas nuevas. Es una buena noticia… siempre que se presupueste aparte.'
        },
        {
          type: 'template',
          title: 'Respuesta tipo ante un cambio de alcance',
          content: '¡Me parece muy buena idea añadir [funcionalidad]! Como no formaba parte del alcance inicial aprobado en la propuesta, te paso un presupuesto rápido para incluirlo: [X] horas estimadas, [XXX] € (+ impuestos) y [X] días adicionales en el plazo. Si prefieres mantener el presupuesto y fecha actuales, lo dejamos anotado para una fase 2 tras publicar.'
        }
      ],
      exercise: {
        title: 'Crea tu hoja de control de cambios',
        instructions: 'Redacta tres ejemplos de extras frecuentes (idioma adicional, formulario complejo, página extra) con su estimación de horas.',
        deliverable: 'Mini tarifa interna de extras.'
      }
    },
    {
      slug: 'como-calcular-el-mantenimiento-mensual',
      order: 10,
      title: 'Cómo calcular el mantenimiento mensual',
      summary: 'Fija cuotas sostenibles teniendo en cuenta el tiempo fijo mensual, la responsabilidad y las bolsas de horas.',
      duration: '12 min',
      blocks: [
        {
          type: 'paragraph',
          text: 'El error típico al calcular un mantenimiento es cobrar 20 € al mes y luego dedicar dos horas cada vez que un cliente manda un correo. Calcula primero cuánto tiempo medio reserva cada web al mes y añade un margen por disponibilidad y tranquilidad.'
        },
        {
          type: 'paragraph',
          text: 'Por ejemplo: si un plan incluye actualizaciones, copias, revisión de seguridad y 1 hora al mes para pequeños cambios de contenido, y tu tarifa horaria es 45 €/h, una cuota mensual realista oscila entre 65 € y 110 € + impuestos según complejidad y si es WordPress o tienda online. Usa la Calculadora de Mantenimiento del Laboratorio para ajustarlo a tu caso.'
        }
      ],
      exercise: {
        title: 'Diseña dos cuotas mensuales',
        instructions: 'Usa la Calculadora de mantenimiento web del Laboratorio para construir un plan Básico y un plan Profesional.',
        deliverable: 'Importe mensual y tareas incluidas en cada plan.'
      }
    },
    {
      slug: 'ejemplos-de-presupuestos-por-tipo-de-proyecto',
      order: 11,
      title: 'Ejemplos de presupuestos para ocho tipos de proyectos',
      summary: 'Referencias orientativas en euros para los proyectos más solicitados por pymes y negocios locales en España.',
      duration: '18 min',
      blocks: [
        {
          type: 'paragraph',
          text: 'Para ayudarte a evitar trabajar por debajo del coste real, aquí tienes ocho ejemplos orientativos de proyectos habituales en el mercado español. Todos los importes se expresan como base imponible (antes de impuestos aplicables) y suponen una tarifa profesional de referencia entre 40 € y 55 €/h con margen incluido.'
        },
        {
          type: 'table',
          caption: 'Ocho presupuestos orientativos en euros (base imponible, alcance estándar)',
          headers: ['Tipo de proyecto', 'Alcance orientativo', 'Horas est.', 'Rango orientativo (€)'],
          rows: [
            ['1. Landing page', '1 página enfocada a captación o campaña, formulario, móvil, SEO básico', '14 – 22 h', '650 € – 1.250 €'],
            ['2. Página de servicios', '3 a 4 páginas (Inicio, Servicio, Sobre mí, Contacto), sin gestor complejo', '22 – 32 h', '1.050 € – 1.750 €'],
            ['3. Web corporativa', '5 a 8 páginas, estructura de contenidos, formulario, blog opcional sencillo', '35 – 55 h', '1.600 € – 2.900 €'],
            ['4. Tienda online', 'Catálogo (hasta 40 productos), pagos, envíos, correos y formación básica', '55 – 95 h', '2.600 € – 5.200 €'],
            ['5. Blog profesional', 'Diseño editorial limpio, categorías, buscador, newsletter y SEO técnico', '26 – 42 h', '1.250 € – 2.300 €'],
            ['6. Web para una clínica', 'Tratamientos, equipo, preguntas frecuentes, mapa, integración de citas', '36 – 52 h', '1.750 € – 2.950 €'],
            ['7. Web para un restaurante', 'Carta HTML legible en móvil, alérgenos, horarios, mapa y enlace de reserva', '24 – 36 h', '1.150 € – 1.950 €'],
            ['8. Mantenimiento WordPress', 'Actualizaciones probadas, copias, seguridad, monitorización y 1 h cambios/mes', '1,5 – 2,5 h/mes', '65 € – 140 € / mes']
          ]
        },
        {
          type: 'example',
          title: 'Por qué evitar trabajar por debajo del coste real',
          business: 'Comparativa rápida',
          text: 'Si cobras 400 € por una web de restaurante que te lleva 30 horas reales entre reuniones, carta, cambios y publicación, estás ingresando 13,33 €/h antes de gastos e impuestos: menos que el coste real de sostener un negocio independiente.'
        },
        {
          type: 'notice',
          tone: 'caution',
          title: 'Cada proyecto es único',
          text: 'Estos rangos son referencias educativas para el mercado generalista de pymes en España. Un e-commerce con ERP conectado, varios idiomas o redacción profesional completa puede superar ampliamente esos importes; una landing muy sencilla puede situarse en la franja baja.'
        }
      ],
      exercise: {
        title: 'Crea tu propia tabla de precios de referencia',
        instructions: 'Ajusta tres de los ocho proyectos anteriores según tu experiencia actual, tu velocidad de trabajo y tu tarifa objetivo calculada.',
        deliverable: 'Tarifa interna de referencia con rangos mínimo y recomendado.'
      }
    }
  ]
};
