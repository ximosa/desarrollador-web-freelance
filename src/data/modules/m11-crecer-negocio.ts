import type { Module } from '../../lib/types';

export const module11: Module = {
  slug: 'crecer-y-profesionalizar-tu-negocio',
  number: '11',
  title: 'Crecer y profesionalizar tu negocio',
  shortTitle: 'Crecer',
  phase: 'Negocio y crecimiento',
  description:
    'Pasa de sobrevivir proyecto a proyecto a dirigir un negocio web ordenado, rentable y sostenible: tarifas, procesos, automatización, IA práctica, colaboraciones y crecimiento gradual.',
  objectives: [
    'Subir tarifas con criterio cuando tu agenda y tu experiencia crecen.',
    'Documentar procesos y automatizar tareas repetitivas para ganar tiempo.',
    'Integrar herramientas de inteligencia artificial con sentido crítico y revisión humana.',
    'Gestionar varios proyectos a la vez o valorar la transición a pequeña agencia.'
  ],
  estimatedTime: '2 h 40 min',
  level: 'Avanzado',
  lessons: [
    {
      slug: 'como-especializarse-para-crecer',
      order: 1,
      title: 'Cómo especializarse',
      summary: 'Revisa qué proyectos te dejaron mejor margen y menos desgaste tras tus primeros meses de trabajo.',
      duration: '12 min',
      blocks: [
        {
          type: 'paragraph',
          text: 'Después de entregar tus primeros seis u ocho proyectos ya tienes datos reales: sabes qué clientes disfrutaron trabajando contigo, qué tipo de webs resolviste en menos horas y qué servicios fueron más rentables. Ahí suele esconderse tu especialización definitiva.'
        }
      ],
      exercise: {
        title: 'Matriz de disfrute y rentabilidad',
        instructions: 'Clasifica tus proyectos (o prácticas) en dos ejes: nivel de disfrute y rentabilidad por hora real.',
        deliverable: 'Conclusión de qué tipo de servicio potenciarás los próximos seis meses.'
      }
    },
    {
      slug: 'como-aumentar-tarifas',
      order: 2,
      title: 'Cómo aumentar tarifas',
      summary: 'Sube precios gradualmente a nuevos clientes y avisa con antelación y respeto a los antiguos.',
      duration: '12 min',
      blocks: [
        {
          type: 'list',
          title: 'Señales claras de que es momento de subir tarifas',
          items: [
            'Llevas varias semanas con la agenda completa y has tenido que rechazar o aplazar proyectos.',
            'Tu tasa de aprobación de presupuestos es muy alta (por encima del 70 % suele indicar precio bajo).',
            'Tu proceso es más rápido, fiable y ofrece mejores resultados que hace un año.'
          ]
        },
        {
          type: 'paragraph',
          text: 'Prueba una subida del 15 % al 20 % primero en los nuevos presupuestos. Con clientes antiguos, avisa al menos con un mes de antelación antes de aplicar una actualización en renovaciones anuales o nuevas fases.'
        }
      ],
      exercise: {
        title: 'Plan de actualización de precios',
        instructions: 'Define qué hito concreto (p. ej. 4 proyectos entregados o agenda llena a 6 semanas) activará tu próxima subida de tarifa.',
        deliverable: 'Criterio objetivo y nuevo rango de tarifa.'
      }
    },
    {
      slug: 'como-mejorar-procesos',
      order: 3,
      title: 'Cómo mejorar procesos',
      summary: 'Cada tarea que repites tres veces merece una plantilla, una lista o un componente base.',
      duration: '12 min',
      blocks: [
        {
          type: 'list',
          title: 'Activos internos que ahorran decenas de horas al año',
          items: [
            'Plantilla base en Astro con tipografías, SEO, metadatos y accesibilidad ya resueltos.',
            'Plantillas de correo para bienvenida, solicitud de materiales, seguimiento y cierre.',
            'Lista de comprobación de calidad antes de publicar.',
            'Documentación de arquitectura y decisiones frecuentes.'
          ]
        }
      ],
      exercise: {
        title: 'Identifica tu próxima plantilla',
        instructions: 'Anota las tres tareas repetitivas que más tiempo te consumen y elige una para convertir en plantilla esta semana.',
        deliverable: 'Checklist o plantilla reutilizable.'
      }
    },
    {
      slug: 'como-automatizar-tareas',
      order: 4,
      title: 'Cómo automatizar tareas',
      summary: 'Empieza por automatizaciones sencillas y fiables que eliminen fricción administrativa.',
      duration: '11 min',
      blocks: [
        {
          type: 'list',
          title: 'Automatizaciones útiles para un freelance web',
          items: [
            'Enlace de agenda para reservar llamadas iniciales sin cruzar correos.',
            'Plantillas de facturación recurrente para planes mensuales de mantenimiento.',
            'Copias de seguridad automáticas programadas en hosting o nube.',
            'Despliegues automáticos desde Git (CI/CD) al actualizar webs en Astro.'
          ]
        }
      ],
      exercise: {
        title: 'Una automatización práctica',
        instructions: 'Configura o diseña un flujo sencillo (por ejemplo, despliegue automático en GitHub Pages o recordatorio mensual de pruebas).',
        deliverable: 'Descripción de la automatización implementada.'
      }
    },
    {
      slug: 'como-utilizar-ia-en-el-trabajo-freelance',
      order: 5,
      title: 'Cómo utilizar IA en el trabajo freelance',
      summary: 'Usa la inteligencia artificial como asistente para acelerar borradores y revisión, manteniendo siempre tu criterio profesional.',
      duration: '13 min',
      blocks: [
        {
          type: 'list',
          title: 'Usos prácticos y seguros de la IA en el día a día',
          items: [
            'Estructurar índices de páginas y borradores iniciales de textos a partir de notas de reunión.',
            'Generar datos ficticios realistas para prototipos y proyectos conceptuales.',
            'Revisar redacción, ortografía y claridad de correos comerciales o propuestas.',
            'Depurar código, generar pruebas básicas y explicar errores técnicos complejos.'
          ]
        },
        {
          type: 'notice',
          tone: 'caution',
          title: 'Límites de responsabilidad',
          text: 'Nunca introduzcas contraseñas, contratos privados ni datos personales de clientes en herramientas sin garantías de privacidad. Revisa siempre cada línea de código, dato fiscal o texto generado antes de entregarlo: el responsable ante el cliente eres tú.'
        }
      ],
      exercise: {
        title: 'Crea tu guía de uso responsable de IA',
        instructions: 'Anota dos tareas donde la IA te ahorrará tiempo real y dos tareas que siempre realizarás o revisarás tú manualmente.',
        deliverable: 'Regla interna de trabajo.'
      }
    },
    {
      slug: 'como-crear-colaboraciones',
      order: 6,
      title: 'Cómo crear colaboraciones',
      summary: 'Aliarte con perfiles complementarios te permite asumir proyectos más grandes sin contratar personal fijo.',
      duration: '11 min',
      blocks: [
        {
          type: 'paragraph',
          text: 'No necesitas ser a la vez redactor experto, fotógrafo, consultor SEO avanzado y diseñador gráfico. Colaborar con profesionales de confianza te permite ofrecer soluciones más completas y recibir encargos derivados cuando ellos necesitan a alguien web.'
        }
      ],
      exercise: {
        title: 'Tu red mínima de colaboradores',
        instructions: 'Define qué tres perfiles complementarios te convendría tener a mano (copywriter, fotógrafo local, especialista SEO o backend).',
        deliverable: 'Lista de tres perfiles y forma de colaboración.'
      }
    },
    {
      slug: 'como-subcontratar-servicios',
      order: 7,
      title: 'Cómo subcontratar servicios',
      summary: 'Delega partes concretas con briefing claro, margen calculado y control de calidad antes de enseñar nada al cliente.',
      duration: '12 min',
      blocks: [
        {
          type: 'list',
          title: 'Reglas para subcontratar sin perder margen ni reputación',
          items: [
            'Incluye siempre un margen de gestión (entre 15 % y 25 %) sobre el coste del colaborador porque tú coordinas y asumes la garantía.',
            'Entrega un briefing tan claro como te gustaría recibirlo tú, con fecha de revisión interna previa a la del cliente.',
            'Asegura factura formal y acuerdos de confidencialidad y propiedad de entregables.'
          ]
        }
      ],
      exercise: {
        title: 'Calcula un proyecto con colaborador',
        instructions: 'Si un fotógrafo cobra 300 € por sesión y añades un 20 % de coordinación, ¿cómo lo reflejas en tu presupuesto final?',
        deliverable: 'Desglose claro de coste y margen.'
      }
    },
    {
      slug: 'gestionar-varios-proyectos-simultaneamente',
      order: 8,
      title: 'Cómo gestionar varios proyectos simultáneamente',
      summary: 'Limita el trabajo simultáneo activo y usa bloques por día para evitar saltar constantemente de contexto.',
      duration: '12 min',
      blocks: [
        {
          type: 'paragraph',
          text: 'Saltar cada 15 minutos entre cuatro clientes agota tu atención y aumenta los errores. Para un freelance suele funcionar muy bien tener como máximo 2 o 3 proyectos activos de desarrollo al mismo tiempo y agrupar tareas similares (por ejemplo: mañanas para producción profunda, tardes para correos, llamadas y revisiones).'
        }
      ],
      exercise: {
        title: 'Establece tu límite de proyectos activos',
        instructions: 'Calcula cuántas horas facturables reales tienes a la semana y define cuántos proyectos simultáneos caben sin hacer noches.',
        deliverable: 'Tu límite WIP (trabajo en curso) y tu horario por bloques.'
      }
    },
    {
      slug: 'desarrollar-servicios-recurrentes',
      order: 9,
      title: 'Cómo desarrollar servicios recurrentes',
      summary: 'Además del mantenimiento técnico, puedes ofrecer mejoras continuas, contenidos o analítica periódica.',
      duration: '11 min',
      blocks: [
        {
          type: 'list',
          title: 'Servicios recurrentes complementarios al mantenimiento',
          items: [
            'Bolsa mensual de evolución (nuevas landing pages, ajustes de conversión o mejoras visuales).',
            'Soporte editorial o publicación mensual de artículos optimizados.',
            'Informe trimestral de rendimiento y propuestas concretas de mejora.'
          ]
        }
      ],
      exercise: {
        title: 'Diseña un servicio de evolución',
        instructions: 'Imagina una cuota mensual de 180 € – 260 € para una empresa con web activa. ¿Qué dos entregables concretos incluiría?',
        deliverable: 'Ficha breve del servicio recurrente.'
      }
    },
    {
      slug: 'pasar-de-freelance-a-pequena-agencia',
      order: 10,
      title: 'Cómo pasar de freelance a pequeña agencia',
      summary: 'Crecer a equipo tiene sentido cuando tus procesos son sólidos y los clientes ya piden más capacidad de la que tienes.',
      duration: '12 min',
      blocks: [
        {
          type: 'paragraph',
          text: 'No todo freelance necesita convertirse en agencia. Un estudio unipersonal bien posicionado con clientes recurrentes puede ser muy rentable y tranquilo. Si decides dar el paso, hazlo por fases: primero colaboradores freelance estables, luego proyectos más grandes y solo cuando haya ingresos recurrentes suficientes, contrataciones o sociedad.'
        }
      ],
      exercise: {
        title: 'Reflexión de modelo ideal',
        instructions: 'Escribe cómo imaginas tu negocio web ideal dentro de dos años: tamaño, tipo de clientes, horas semanales y nivel de recurrencia.',
        deliverable: 'Visión de media página clara y realista.'
      }
    },
    {
      slug: 'construir-una-cartera-estable-de-clientes',
      order: 11,
      title: 'Cómo construir una cartera estable de clientes',
      summary: 'Cuidar bien a los clientes actuales cuesta mucho menos esfuerzo que empezar a captar desde cero cada mes.',
      duration: '12 min',
      blocks: [
        {
          type: 'checklist',
          title: 'Claves para una cartera sostenible a largo plazo',
          items: [
            'Hacer una breve revisión cada seis meses con antiguos clientes para ver cómo va su negocio.',
            'Cumplir plazos, comunicar con transparencia y documentar bien cada entrega.',
            'No depender de un solo cliente grande para más del 35–40 % de tu facturación anual.',
            'Mantener siempre una cadencia mínima de visibilidad aunque hoy tengas la agenda llena.'
          ]
        }
      ],
      exercise: {
        title: 'Tu plan de los próximos 90 días',
        instructions: 'Antes de pasar al Proyecto Final, define tres acciones concretas que ejecutarás en los próximos tres meses para aplicar todo lo aprendido en Academia Webgae.',
        deliverable: 'Hoja de ruta personal a 90 días.'
      }
    }
  ]
};
