import type { Module } from '../../lib/types';

export const module10: Module = {
  slug: 'administracion-y-aspectos-legales',
  number: '10',
  title: 'Administración y aspectos legales del freelance',
  shortTitle: 'Legal y fiscal',
  phase: 'Negocio y crecimiento',
  description:
    'Comprende en lenguaje sencillo cómo organizar tu actividad económica en España: alta de autónomo, facturas, IVA, IRPF, contratos, propiedad intelectual y protección de datos, con enlaces a fuentes oficiales.',
  objectives: [
    'Distinguir entre información educativa y asesoramiento fiscal o jurídico profesional.',
    'Entender qué implica darse de alta como autónomo en España y qué organismos intervienen.',
    'Comprender los datos básicos de una factura y la diferencia entre IVA, IRPF e ingresos netos.',
    'Conocer los fundamentos de contratos, propiedad intelectual y protección de datos (RGPD/LOPDGDD).'
  ],
  estimatedTime: '2 h 40 min',
  level: 'Intermedio',
  lessons: [
    {
      slug: 'organizar-la-actividad-economica',
      order: 1,
      title: 'Cómo organizar la actividad económica',
      summary: 'Mantener ordenadas cuentas, facturas y justificantes desde el primer euro evita sustos al final del trimestre.',
      duration: '12 min',
      blocks: [
        {
          type: 'notice',
          tone: 'caution',
          title: 'Aviso educativo importante',
          text: 'Todo este módulo tiene carácter estrictamente informativo y didáctico. No constituye asesoramiento fiscal, laboral, contable ni jurídico. La normativa y las cuotas cambian con el tiempo y cada situación personal es distinta: confirma siempre tu caso con una gestoría colegiada o directamente en los organismos oficiales.'
        },
        {
          type: 'list',
          title: 'Hábitos básicos de organización económica',
          items: [
            'Separar el dinero personal del de tu actividad (por ejemplo, una cuenta bancaria dedicada).',
            'Guardar todas las facturas emitidas y recibidas en carpetas por año y trimestre (2026/T1, T2, etc.).',
            'Reservar automáticamente en una cuenta aparte el IVA cobrado y una provisión orientativa de IRPF.',
            'Apuntar gastos pequeños con factura completa (no solo un ticket de caja si deseas comprobar su deducibilidad).'
          ]
        }
      ],
      exercise: {
        title: 'Estructura tu carpeta fiscal',
        instructions: 'Crea la estructura Año / Trimestre / Emitidas y Recibidas para llevar el control ordenado desde el primer día.',
        deliverable: 'Carpetas creadas y hoja simple de registro.'
      }
    },
    {
      slug: 'darse-de-alta-como-autonomo-en-espana',
      order: 2,
      title: 'Qué significa darse de alta como autónomo en España',
      summary: 'Visión general y didáctica de los dos trámites principales: Hacienda (Agencia Tributaria) y Seguridad Social (RETA).',
      duration: '14 min',
      blocks: [
        {
          type: 'paragraph',
          text: 'Para ejercer una actividad económica habitual por cuenta propia en España suelen intervenir dos organismos distintos. Hacienda (Agencia Tributaria) registra qué actividad realizas y qué impuestos declaras. La Seguridad Social te incluye en el Régimen Especial de Trabajadores Autónomos (RETA) para cotizar por tu protección social.'
        },
        {
          type: 'list',
          title: 'Aspectos que conviene consultar antes de darte de alta',
          items: [
            'Epígrafe de actividad (IAE) que mejor se ajusta a diseño y desarrollo web o consultoría digital.',
            'Posibles bonificaciones o reducciones vigentes en tu caso (como la cuota reducida si cumples requisitos en el momento del alta).',
            'Régimen de cotización por ingresos reales vigente en el año en curso.',
            'Ayudas autonómicas locales para nuevos trabajadores por cuenta propia.'
          ]
        },
        {
          type: 'links',
          title: 'Fuentes oficiales españolas para consultar requisitos actualizados',
          items: [
            {
              label: 'Agencia Tributaria — Sede Electrónica',
              url: 'https://sede.agenciatributaria.gob.es',
              description: 'Información oficial sobre alta censal, epígrafes, facturación, IVA e IRPF.'
            },
            {
              label: 'Seguridad Social — Importass (Trabajadores Autónomos)',
              url: 'https://portal.seg-social.gob.es/wps/portal/importass/importass/home',
              description: 'Portal oficial para consultar condiciones de alta, tramos y cotización de autónomos.'
            },
            {
              label: 'Seguridad Social — Portal general',
              url: 'https://www.seg-social.es',
              description: 'Información normativa y atención ciudadana.'
            }
          ]
        }
      ],
      exercise: {
        title: 'Lista de dudas para una gestoría',
        instructions: 'Redacta cinco preguntas concretas para tu primera consulta con un asesor fiscal en España (epígrafe, fecha óptima de alta, tramos vigentes, facturas intracomunitarias y deducciones).',
        deliverable: 'Guion breve de consulta profesional.'
      }
    },
    {
      slug: 'obligaciones-fiscales-y-administrativas',
      order: 3,
      title: 'Qué obligaciones fiscales y administrativas pueden existir',
      summary: 'Panorama general de declaraciones periódicas sin presentar casos particulares como reglas universales.',
      duration: '12 min',
      blocks: [
        {
          type: 'paragraph',
          text: 'Las declaraciones que debes presentar dependen de tu domicilio fiscal (territorio común o regímenes forales), de si facturas a empresas o particulares, de si trabajas con clientes de fuera de España o de si aplicas retenciones. Por eso es fundamental confirmarlo para tu situación concreta.'
        },
        {
          type: 'table',
          caption: 'Conceptos habituales en territorio común español (orientativo, verificar en AEAT)',
          headers: ['Concepto habitual', 'Qué suele recoger', 'Periodicidad frecuente'],
          rows: [
            ['IVA (p. ej. modelo 303)', 'Diferencia entre IVA repercutido en facturas emitidas e IVA soportado deducible', 'Habitualmente trimestral + resumen anual'],
            ['IRPF (p. ej. pago fraccionado 130)', 'A cuenta del impuesto sobre tu beneficio si no se supera cierto % de retención', 'Trimestral (si procede según caso)'],
            ['Declaración de la Renta (IRPF anual)', 'Cálculo definitivo de tus impuestos personales del año', 'Anual'],
            ['Operaciones con clientes UE', 'Registro y declaración informativa en operaciones intracomunitarias', 'Según operación y alta previa en ROI']
          ]
        },
        {
          type: 'notice',
          tone: 'caution',
          title: 'Sin reglas universales',
          text: 'En Canarias, Ceuta y Melilla o en País Vasco y Navarra existen particularidades fiscales distintas (como IGIC/IPSI o haciendas forales). Consulta siempre tu calendario fiscal aplicable en la Agencia Tributaria o tu asesoría.'
        }
      ],
      exercise: {
        title: 'Tu calendario de revisión',
        instructions: 'Marca en tu calendario los meses de cierre trimestral (enero, abril, julio y octubre) para revisar documentación con antelación si estás de alta.',
        deliverable: 'Recordatorio anual de cierres administrativos.'
      }
    },
    {
      slug: 'que-es-una-factura-y-que-debe-contener',
      order: 4,
      title: 'Qué es una factura y qué información debe contener',
      summary: 'A diferencia de un presupuesto, una factura es el documento legal y contable que justifica una operación.',
      duration: '13 min',
      blocks: [
        {
          type: 'paragraph',
          text: 'Un error muy común al empezar es enviar un presupuesto en PDF y considerarlo una factura. El presupuesto es una oferta previa; la factura es un documento numerado, correlativo y formal que respalda el cobro de un servicio.'
        },
        {
          type: 'list',
          title: 'Datos habituales de una factura ordinaria completa',
          items: [
            'Número de factura y serie correlativa (sin saltos ni duplicados).',
            'Fecha de emisión (y de operación si fuese distinta).',
            'Tus datos fiscales completos: nombre y apellidos o razón social, NIF y domicilio fiscal.',
            'Datos fiscales del cliente: nombre/razón social, NIF/CIF y dirección.',
            'Descripción clara del servicio realizado (p. ej., «Desarrollo de web corporativa, anticipo 40 % según propuesta»).',
            'Base imponible, tipo e importe de IVA (o mención legal si está exenta o no sujeta) y retención de IRPF si procede.',
            'Importe total a pagar y forma de pago.'
          ]
        },
        {
          type: 'notice',
          tone: 'info',
          title: 'Nota sobre facturación electrónica',
          text: 'En España están avanzando normativas sobre sistemas de facturación verificables y factura electrónica entre empresas y profesionales. Comprueba los plazos vigentes para tu actividad en la sede de la Agencia Tributaria.'
        }
      ],
      exercise: {
        title: 'Verifica una factura modelo',
        instructions: 'Revisa una plantilla de factura y comprueba que contiene todos los elementos anteriores sin omitir NIF, serie ni descripción clara.',
        deliverable: 'Lista de verificación de factura lista para usar.'
      }
    },
    {
      slug: 'diferencia-entre-iva-irpf-e-ingresos-netos',
      order: 5,
      title: 'Diferencia entre IVA, IRPF e ingresos netos',
      summary: 'Un ejemplo numérico muy sencillo para no gastar por error el dinero que no es tuyo.',
      duration: '14 min',
      blocks: [
        {
          type: 'paragraph',
          text: 'Una confusión frecuente al cobrar la primera factura es mirar la transferencia en el banco y pensar «todo esto es mío». En realidad en esa factura suelen mezclarse tres cosas distintas: tu base imponible, el IVA (que recaudas para Hacienda) y, en algunos casos entre profesionales y empresas, la retención de IRPF (un adelanto de tu propio impuesto de la renta).'
        },
        {
          type: 'table',
          caption: 'Ejemplo educativo ilustrativo: factura a una empresa en península (21 % IVA y 15 % retención IRPF como ejemplo)',
          headers: ['Concepto', 'Cálculo de ejemplo', 'Importe'],
          rows: [
            ['Base imponible (precio real de tu servicio)', 'Importe acordado en propuesta', '1.000 €'],
            ['+ IVA (21 % de ejemplo general)', '1.000 € × 0,21 (se liquida a Hacienda)', '+ 210 €'],
            ['− Retención IRPF (15 % de ejemplo habitual)', '1.000 € × 0,15 (el cliente lo ingresa a cuenta de tu renta)', '− 150 €'],
            ['Total transferido a tu banco', '1.000 + 210 − 150', '1.060 €']
          ]
        },
        {
          type: 'paragraph',
          text: 'Observa qué importante es entender esto: aunque en tu banco entren 1.060 €, 210 € corresponden al IVA que deberás liquidar (restando el IVA soportado deducible de tus gastos). Tu ingreso bruto por el servicio antes de gastos y resto de IRPF siguen siendo los 1.000 € de base imponible. Si facturas a un particular, normalmente no se aplica retención de IRPF en la factura.'
        },
        {
          type: 'notice',
          tone: 'caution',
          title: 'Porcentajes orientativos',
          text: 'El tipo de IVA y la existencia o porcentaje de retención de IRPF (por ejemplo, tipos reducidos temporales en ciertos inicios de actividad o ausencia de retención según el tipo de cliente o epígrafe) deben confirmarse siempre con tu gestoría o en la Agencia Tributaria.'
        }
      ],
      exercise: {
        title: 'Practica el desglose',
        instructions: 'Calcula de forma ilustrativa la base, IVA (21 %), retención (15 %) y transferencia bancaria de un proyecto de 1.800 € de base imponible facturado a una empresa.',
        deliverable: 'Desglose escrito comprobado (y cuánto apartarías).'
      }
    },
    {
      slug: 'como-organizar-gastos-e-ingresos',
      order: 6,
      title: 'Cómo organizar gastos e ingresos',
      summary: 'Una hoja de control mensual te dice en diez segundos cómo va realmente tu negocio.',
      duration: '10 min',
      blocks: [
        {
          type: 'list',
          title: 'Columnas mínimas de tu hoja de control',
          items: [
            'Ingresos: fecha, número de factura, cliente, concepto, base imponible, IVA, IRPF retenido, fecha de cobro y estado.',
            'Gastos: fecha, proveedor, categoría (software, hosting, gestoría, equipo), base imponible, IVA soportado y archivo PDF guardado.'
          ]
        }
      ],
      exercise: {
        title: 'Monta tu hoja de control trimestral',
        instructions: 'Crea las dos pestañas anteriores con tres filas de ejemplo ficticias y una fórmula de suma de base imponible.',
        deliverable: 'Plantilla lista para tu actividad real.'
      }
    },
    {
      slug: 'contratos-de-prestacion-de-servicios',
      order: 7,
      title: 'Cómo gestionar contratos de prestación de servicios',
      summary: 'El contrato no es desconfianza: es el documento que recoge las reglas claras para proteger a ambos.',
      duration: '12 min',
      blocks: [
        {
          type: 'list',
          title: 'Cláusulas habituales en un contrato web',
          items: [
            'Identificación de las partes (freelance y cliente).',
            'Objeto y alcance detallado (remitiendo a la propuesta aprobada).',
            'Precio, hitos de pago y condiciones de facturación.',
            'Plazos y dependencia de entrega de materiales por el cliente.',
            'Número de revisiones incluidas y valoración de extras.',
            'Propiedad intelectual, licencias y derechos de uso tras el pago.',
            'Protección de datos y confidencialidad.',
            'Resolución de incidencias o cancelación anticipada.'
          ]
        },
        {
          type: 'notice',
          tone: 'caution',
          title: 'Revisión profesional recomendada',
          text: 'El modelo de contrato incluido en Recursos es una plantilla educativa orientativa. Antes de firmarlo en proyectos reales, revísalo y adáptalo con un profesional jurídico.'
        }
      ],
      exercise: {
        title: 'Revisa el modelo de contrato',
        instructions: 'Lee la plantilla de contrato en la sección Recursos y subraya qué tres cláusulas son más importantes para tu forma de trabajar.',
        deliverable: 'Lista de tres puntos para comentar con un abogado o gestor.'
      }
    },
    {
      slug: 'propiedad-intelectual-y-derechos-de-uso',
      order: 8,
      title: 'Qué son la propiedad intelectual y los derechos de uso',
      summary: 'Aclara siempre qué se cede al cliente cuando paga (el diseño final y el uso de la web) y qué licencias son de terceros.',
      duration: '12 min',
      blocks: [
        {
          type: 'paragraph',
          text: 'En el trabajo web conviven distintos derechos: los textos y fotos que aporta el cliente (sigue siendo responsable de tener permiso para usarlos), las tipografías, iconos o plugins con licencia de terceros, y la obra creativa o código que tú desarrollas.'
        },
        {
          type: 'list',
          title: 'Prácticas sanas para evitar malentendidos',
          items: [
            'Indicar que los derechos de explotación sobre el resultado final se ceden una vez completado el pago íntegro.',
            'Usar siempre fotografías, iconos y tipografías con licencia comercial válida y anotar su origen.',
            'Respetar el derecho del cliente a no aparecer en tu portfolio si pide confidencialidad expresa.'
          ]
        }
      ],
      exercise: {
        title: 'Inventario de licencias de un proyecto',
        instructions: 'Para tu portfolio o proyecto de práctica, anota qué fuente tipográfica, qué iconos y qué fotografías usas y bajo qué licencia.',
        deliverable: 'Tabla de control de licencias.'
      }
    },
    {
      slug: 'aspectos-de-proteccion-de-datos',
      order: 9,
      title: 'Qué aspectos deben considerarse en protección de datos',
      summary: 'Cuando una web recoge correos o datos mediante formularios, cookies o analítica, entra en juego la normativa de privacidad.',
      duration: '13 min',
      blocks: [
        {
          type: 'paragraph',
          text: 'En España se aplican el Reglamento General de Protección de Datos (RGPD) y la Ley Orgánica de Protección de Datos y Garantía de Derechos Digitales (LOPDGDD), además de la normativa de servicios digitales y cookies (LSSI).'
        },
        {
          type: 'list',
          title: 'Aspectos técnicos y de coordinación habituales',
          items: [
            'Informar claramente al cliente de que necesita textos legales adecuados (aviso legal, política de privacidad y política de cookies si aplica), redactados o validados por su asesoría legal.',
            'Añadir primera capa informativa y casilla de aceptación cuando un formulario recoge datos personales (sin casillas premarcadas).',
            'Evitar cargar cookies no necesarias (analítica invasiva o marketing) antes de obtener el consentimiento correspondiente.',
            'Si mantienes una web con acceso a datos personales del cliente, valorar la necesidad de un contrato de encargo de tratamiento.'
          ]
        },
        {
          type: 'links',
          title: 'Guías oficiales de protección de datos',
          items: [
            {
              label: 'Agencia Española de Protección de Datos (AEPD)',
              url: 'https://www.aepd.es',
              description: 'Guías oficiales sobre RGPD, formularios, cookies y cumplimiento en pymes.'
            },
            {
              label: 'Guía sobre el uso de cookies — AEPD',
              url: 'https://www.aepd.es/guias/guia-cookies.pdf',
              description: 'Referencia práctica oficial sobre banners, tipos de cookies y consentimiento.'
            }
          ]
        }
      ],
      exercise: {
        title: 'Revisión técnica de formularios',
        instructions: 'Comprueba un formulario web de ejemplo: ¿explica quién recibe los datos y para qué?, ¿la casilla de privacidad está desmarcada por defecto?',
        deliverable: 'Tres comprobaciones anotadas para tu checklist de lanzamiento.'
      }
    },
    {
      slug: 'documentacion-y-autorizaciones-de-clientes',
      order: 10,
      title: 'Cómo gestionar documentación y autorizaciones de clientes',
      summary: 'Asegura permisos claros para imágenes, textos, accesos y publicación en portfolio.',
      duration: '10 min',
      blocks: [
        {
          type: 'list',
          title: 'Autorizaciones prácticas que conviene guardar',
          items: [
            'Confirmación de que el cliente posee derechos de uso sobre las fotografías, vídeos y logotipos que te entrega.',
            'Autorización expresa si vas a mostrar su nombre, web o testimonio en tu portfolio.',
            'Confirmación de que sus textos legales han sido revisados o aportados por el cliente o su asesor.',
            'Aceptación por escrito del presupuesto y de los cambios adicionales.'
          ]
        }
      ],
      exercise: {
        title: 'Checklist de cierre documental',
        instructions: 'Añade estos cuatro puntos de autorización a tu carpeta modelo de cliente.',
        deliverable: 'Checklist breve lista para cada nuevo proyecto.'
      }
    }
  ]
};
