import type { Module } from '../../lib/types';

export const module06: Module = {
  slug: 'gestion-de-proyectos-web',
  number: '06',
  title: 'Gestión de proyectos web',
  shortTitle: 'Gestión',
  phase: 'Ejecución y entrega',
  description:
    'Organiza cada proyecto desde el primer contacto hasta el cierre con briefings claros, cronogramas realistas, tableros de tareas y comunicación ordenada.',
  objectives: [
    'Preparar un briefing útil que evite malentendidos durante todo el proyecto.',
    'Planificar calendarios realistas con dependencias y tiempos de respuesta del cliente.',
    'Gestionar tareas, avances, decisiones y revisiones sin caos.',
    'Cerrar cada proyecto de forma ordenada y documentada.'
  ],
  estimatedTime: '2 h 50 min',
  level: 'Intermedio',
  lessons: [
    {
      slug: 'organizar-un-proyecto-desde-el-primer-contacto',
      order: 1,
      title: 'Cómo organizar un proyecto desde el primer contacto',
      summary: 'La diferencia entre improvisar y trabajar con un flujo repetible de carpetas, correos y hitos.',
      duration: '12 min',
      blocks: [
        {
          type: 'paragraph',
          text: 'Cada proyecto merece la misma estructura básica de organización. Así no pierdes tiempo buscando la última versión del logotipo en un correo de hace tres semanas ni olvidando qué acordaste en una llamada.'
        },
        {
          type: 'list',
          title: 'Estructura de carpetas recomendada por cliente',
          items: [
            '01_Comercial: notas de reunión, propuesta aprobada y contrato.',
            '02_Facturacion: facturas emitidas y justificantes.',
            '03_Materiales_Cliente: logotipo, fotos, textos y accesos (sin contraseñas sueltas en texto plano).',
            '04_Diseno_y_Desarrollo: bocetos, capturas de revisión y recursos gráficos.',
            '05_Entrega: guía de uso, checklist final y copia de seguridad de lanzamiento.'
          ]
        }
      ],
      exercise: {
        title: 'Crea tu carpeta plantilla',
        instructions: 'Prepara esa estructura de cinco carpetas en tu ordenador o nube para duplicarla cada vez que entre un nuevo cliente.',
        deliverable: 'Plantilla de proyecto lista para reutilizar.'
      }
    },
    {
      slug: 'definir-objetivos-y-alcance',
      order: 2,
      title: 'Cómo definir objetivos y alcance',
      summary: 'Un alcance claro actúa como mapa y protege tanto al cliente como a tu rentabilidad.',
      duration: '11 min',
      blocks: [
        {
          type: 'paragraph',
          text: 'El alcance responde exactamente a dos preguntas: qué páginas o funciones se construyen y qué queda expresamente fuera. Cuanto más concreto sea, menos discusiones habrá después.'
        },
        {
          type: 'example',
          title: 'Alcance ambiguo frente a alcance claro',
          business: 'Web para clínica',
          text: 'Ambiguo: «Web completa con varias páginas y reservas». Claro: «Web de 5 páginas (Inicio, Tratamientos, Equipo, Preguntas frecuentes y Contacto), enlace integrado al calendario externo de citas que ya usa la clínica, formulario sencillo, 2 rondas de revisiones. No incluye redacción médica nueva ni sistema propio de historiales».'
        }
      ],
      exercise: {
        title: 'Afina un alcance',
        instructions: 'Convierte la frase «Web para un taller mecánico con todo lo necesario» en un alcance concreto con páginas incluidas y exclusiones.',
        deliverable: 'Alcance de cinco líneas sin ambigüedades.'
      }
    },
    {
      slug: 'como-preparar-un-briefing',
      order: 3,
      title: 'Cómo preparar un briefing',
      summary: 'El briefing recoge en un solo documento todo lo que necesitas saber para diseñar sin dar palos de ciego.',
      duration: '13 min',
      blocks: [
        {
          type: 'list',
          title: 'Bloques imprescindibles de un briefing web',
          items: [
            'Datos básicos del negocio: nombre, ubicación, servicios principales y horarios.',
            'Objetivo principal de la web: llamadas, reservas, presupuestos o ventas.',
            'Público objetivo: a quién se dirige y qué dudas suele tener antes de comprar.',
            'Competencia y referentes: 2 o 3 webs que les gustan (y qué valoran de ellas).',
            'Identidad actual: logotipo, colores corporativos, tipografías y tono de comunicación.',
            'Materiales disponibles: textos, fotos reales, reseñas, dominio y hosting actuales.'
          ]
        },
        {
          type: 'notice',
          tone: 'info',
          title: 'Plantilla completa disponible',
          text: 'En la sección Recursos tienes la plantilla editable de Briefing Inicial lista para copiar o descargar y enviar a cada nuevo cliente.'
        }
      ],
      exercise: {
        title: 'Rellena un briefing de prueba',
        instructions: 'Imagina que vas a diseñar la web de un restaurante o clínica local y completa los seis bloques del briefing.',
        deliverable: 'Briefing cumplimentado de una página.'
      }
    },
    {
      slug: 'como-organizar-las-tareas',
      order: 4,
      title: 'Cómo organizar las tareas',
      summary: 'Divide el proyecto en un tablero sencillo para ver qué depende de ti y qué espera respuesta del cliente.',
      duration: '13 min',
      blocks: [
        {
          type: 'table',
          caption: 'Ejemplo de tablero de tareas por columnas (estilo Kanban)',
          headers: ['Pendiente', 'Esperando al cliente', 'En curso', 'En revisión', 'Completado'],
          rows: [
            ['Pruebas en Safari y móvil', 'Fotos reales del local', 'Maquetar página de servicios', 'Borrador de portada', 'Briefing aprobado'],
            ['Configurar DNS y SSL', 'Textos de equipo', 'Integrar formulario', 'Textos legales de asesoría', 'Anticipo recibido'],
            ['Sesión de formación', 'Aprobación de carta', 'Optimizar imágenes WebP', '—', 'Arquitectura web']
          ]
        },
        {
          type: 'paragraph',
          text: 'La columna «Esperando al cliente» es especialmente útil: deja claro al instante por qué una fase no avanza y te ayuda a enviar recordatorios amables y puntuales.'
        }
      ],
      exercise: {
        title: 'Monta tu tablero tipo',
        instructions: 'Crea las cinco columnas anteriores en tu herramienta favorita (Trello, Notion, hoja de cálculo o papel) con las tareas habituales de una web de servicios.',
        deliverable: 'Tablero plantilla reutilizable.'
      }
    },
    {
      slug: 'como-establecer-plazos',
      order: 5,
      title: 'Cómo establecer plazos',
      summary: 'Un calendario profesional incluye tiempos de producción y también márgenes realistas para las revisiones del cliente.',
      duration: '13 min',
      blocks: [
        {
          type: 'table',
          caption: 'Cronograma orientativo de una web corporativa de 5 semanas',
          headers: ['Semana', 'Fase', 'Responsable principal', 'Hito de salida'],
          rows: [
            ['Semana 1', 'Inicio, briefing y materiales', 'Cliente + Freelance', 'Briefing cerrado y carpeta con textos/fotos'],
            ['Semana 2', 'Arquitectura y diseño visual', 'Freelance', 'Propuesta de diseño presentada (Revisión 1)'],
            ['Semana 3', 'Ajustes y desarrollo frontend', 'Freelance', 'Web funcional en enlace de pruebas'],
            ['Semana 4', 'Pruebas, móvil y correcciones', 'Cliente + Freelance', 'Validación final (Revisión 2)'],
            ['Semana 5', 'Publicación y formación', 'Freelance', 'Web en vivo, accesos y cierre']
          ]
        },
        {
          type: 'notice',
          tone: 'caution',
          title: 'Condición imprescindible para los plazos',
          text: 'Deja siempre claro que las fechas cuentan «desde la recepción completa de los materiales». Si el cliente tarda dos semanas en enviar las fotos, la fecha de publicación se desplaza automáticamente.'
        }
      ],
      exercise: {
        title: 'Planifica un proyecto de 4 semanas',
        instructions: 'Prueba el Simulador de gestión de proyectos del Laboratorio Freelance para ordenar las fases y detectar errores de dependencia.',
        deliverable: 'Cronograma coherente sin tareas solapadas.'
      }
    },
    {
      slug: 'como-gestionar-reuniones',
      order: 6,
      title: 'Cómo gestionar reuniones',
      summary: 'Reuniones cortas, con orden del día previo y un resumen escrito de tres minutos al terminar.',
      duration: '10 min',
      blocks: [
        {
          type: 'list',
          title: 'Tres hábitos que ahorran horas cada mes',
          items: [
            'Envía siempre un orden del día de tres puntos antes de reunirte y limita la llamada a 25–30 minutos.',
            'Reserva un enlace de calendario con huecos concretos en lugar de intercambiar diez mensajes para cuadrar hora.',
            'Al acabar, manda un correo breve con lo decidido, qué hace cada uno y la fecha del próximo paso.'
          ]
        }
      ],
      exercise: {
        title: 'Plantilla de acta rápida',
        instructions: 'Crea un modelo de tres bloques: Decisiones tomadas, Tareas pendientes (con responsable) y Próxima fecha.',
        deliverable: 'Acta breve lista para copiar en tu correo.'
      }
    },
    {
      slug: 'como-organizar-la-comunicacion',
      order: 7,
      title: 'Cómo organizar la comunicación',
      summary: 'Elige un canal principal para acuerdos importantes y evita que las decisiones queden perdidas en audios de mensajería.',
      duration: '11 min',
      blocks: [
        {
          type: 'paragraph',
          text: 'WhatsApp es práctico para avisos rápidos («te acabo de mandar el email, revísalo cuando puedas»), pero terrible para recibir veinte cambios de diseño en cinco audios seguidos. Establece desde el inicio que los cambios y aprobaciones se envían por correo o tablero de proyecto.'
        },
        {
          type: 'list',
          title: 'Normas sanas de comunicación',
          items: [
            'Horario de atención claro (por ejemplo, lunes a viernes de 9:30 a 18:00).',
            'Plazo habitual de respuesta: 24 horas laborables.',
            'Resumen breve cada viernes en proyectos activos: qué se hizo esta semana, qué toca la siguiente y si falta algo.'
          ]
        }
      ],
      exercise: {
        title: 'Escribe tu párrafo de comunicación',
        instructions: 'Redacta tres frases cordiales explicando canal principal, horario y actualización semanal para tu correo de bienvenida.',
        deliverable: 'Bloque de normas de comunicación listo para enviar.'
      }
    },
    {
      slug: 'como-presentar-avances',
      order: 8,
      title: 'Cómo presentar avances',
      summary: 'Enseña tu trabajo guiando la mirada del cliente hacia los objetivos, no enviando un enlace sin explicación.',
      duration: '11 min',
      blocks: [
        {
          type: 'paragraph',
          text: 'Cuando envías una captura o enlace de pruebas sin contexto, el cliente suele opinar solo por gusto personal («este azul no me convence»). Si lo acompañas de un vídeo de 3 minutos explicando por qué colocaste el botón allí o por qué resumiste ese bloque, las valoraciones son mucho más útiles.'
        }
      ],
      exercise: {
        title: 'Guion de vídeo de avance',
        instructions: 'Estructura un vídeo de 2–3 minutos: 1) qué objetivo tenía esta página, 2) qué has resuelto, 3) qué necesitas que valide el cliente ahora.',
        deliverable: 'Guion corto de presentación de avances.'
      }
    },
    {
      slug: 'como-gestionar-las-revisiones-en-proyecto',
      order: 9,
      title: 'Cómo gestionar las revisiones',
      summary: 'Agrupa comentarios en una sola lista numerada y confirma cada punto antes de ejecutarlo.',
      duration: '11 min',
      blocks: [
        {
          type: 'paragraph',
          text: 'Antes de empezar a modificar código o diseño, convierte el correo del cliente en una lista numerada y aclara cualquier frase ambigua («hazlo más alegre» o «dale más fuerza»). Preguntar qué significa exactamente ahorra dos vueltas innecesarias.'
        }
      ],
      exercise: {
        title: 'Convierte un correo confuso en tareas',
        instructions: 'Imagina que el cliente te dice «la portada está un poco fría, el texto largo cansa y falta el teléfono arriba». Tradúcelo en tres preguntas o tareas concretas.',
        deliverable: 'Lista numerada de validación previa.'
      }
    },
    {
      slug: 'como-evitar-cambios-constantes',
      order: 10,
      title: 'Cómo evitar cambios constantes',
      summary: 'Aprobar cada fase antes de pasar a la siguiente evita volver atrás cuando el código ya está hecho.',
      duration: '12 min',
      blocks: [
        {
          type: 'paragraph',
          text: 'La técnica más eficaz contra el «alcance elástico» es el cierre por fases: primero se aprueba la estructura y textos; después el diseño visual; solo entonces se programa. Cambiar un titular en papel cuesta 10 segundos; reorganizar toda una página maquetada cuesta horas.'
        }
      ],
      exercise: {
        title: 'Define tus puntos de aprobación',
        instructions: 'Anota las tres aprobaciones explícitas por correo que pedirás antes de avanzar a la fase siguiente.',
        deliverable: 'Tres mensajes breves de confirmación de fase.'
      }
    },
    {
      slug: 'como-documentar-decisiones',
      order: 11,
      title: 'Cómo documentar decisiones',
      summary: 'Un registro breve por escrito protege a ambas partes cuando la memoria falla semanas después.',
      duration: '10 min',
      blocks: [
        {
          type: 'paragraph',
          text: 'No hace falta redactar documentos legales enormes. Basta con un pequeño registro de decisiones («14 de mayo: el cliente confirma usar las fotos actuales y posponer el blog a fase 2») enviado por correo o guardado en la carpeta del proyecto.'
        }
      ],
      exercise: {
        title: 'Crea un registro de decisiones',
        instructions: 'Prepara una tabla sencilla con fecha, decisión acordada, quién la aprobó e impacto en precio o plazo.',
        deliverable: 'Plantilla de registro de acuerdos.'
      }
    },
    {
      slug: 'como-gestionar-retrasos',
      order: 12,
      title: 'Cómo gestionar retrasos',
      summary: 'Avisar con antelación, explicar la causa con serenidad y proponer una nueva fecha concreta.',
      duration: '11 min',
      blocks: [
        {
          type: 'paragraph',
          text: 'Tanto si el retraso es tuyo (un imprevisto técnico o personal) como si es del cliente (faltan textos), el silencio es siempre la peor opción. Un cliente perdona un retraso avisado con cuatro días de margen y una nueva fecha real mucho más fácilmente que una sorpresa el mismo día de entrega.'
        }
      ],
      exercise: {
        title: 'Mensaje preventivo de retraso',
        instructions: 'Redacta un correo breve para avisar con tres días de antelación de que la entrega se moverá 48 horas para completar las pruebas móviles.',
        deliverable: 'Plantilla honesta y tranquilizadora.'
      }
    },
    {
      slug: 'como-cerrar-correctamente-un-proyecto',
      order: 13,
      title: 'Cómo cerrar correctamente un proyecto',
      summary: 'Un cierre ordenado deja un gran recuerdo, evita soporte eterno gratuito y abre la puerta al mantenimiento mensual.',
      duration: '12 min',
      blocks: [
        {
          type: 'checklist',
          title: 'Protocolo de cierre profesional',
          items: [
            'Verificar pago final recibido antes o en el momento de la entrega definitiva.',
            'Enviar documento de entrega con credenciales organizadas y copia de seguridad inicial.',
            'Realizar formación breve grabada si el cliente va a editar contenidos.',
            'Recordar el periodo de garantía técnica (p. ej. 30 días para fallos propios).',
            'Presentar el plan de mantenimiento mensual opcional.',
            'Pedir reseña sincera y permiso para mostrar el proyecto en tu portfolio.'
          ]
        }
      ],
      exercise: {
        title: 'Prepara tu email de cierre',
        instructions: 'Redacta el correo final de proyecto integrando agradecimiento, resumen de entregables, garantía técnica y propuesta suave de mantenimiento.',
        deliverable: 'Plantilla reutilizable de cierre.'
      }
    }
  ]
};
