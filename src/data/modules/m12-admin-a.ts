import type { Lesson } from '../../lib/types';

export const m12LessonsPartA: Lesson[] = [
  {
    slug: 'facturacion-ingresos-gastos-beneficio-liquidez',
    order: 1,
    title: 'Facturación, ingresos, gastos, beneficio y liquidez',
    summary: 'Cinco conceptos económicos cotidianos que explican por qué puedes facturar bien un mes y aun así quedarte sin dinero en la cuenta.',
    duration: '14 min',
    blocks: [
      {
        type: 'paragraph',
        text: 'Cuando un freelance empieza, es habitual mirar únicamente cuánto dinero entra en el banco o cuánto suma en facturas emitidas. Sin embargo, para dirigir un negocio sano necesitas distinguir cinco cifras distintas.'
      },
      {
        type: 'table',
        caption: 'Diferencias explicadas con un ejemplo mensual orientativo',
        headers: ['Concepto', 'Qué significa realmente', 'Ejemplo práctico (€)'],
        rows: [
          ['Facturación', 'Suma de bases imponibles de facturas emitidas (se hayan cobrado o no)', '3.200 € emitidos este mes'],
          ['Ingresos cobrados', 'Dinero realmente cobrado en tu cuenta (sin contar IVA que liquidarás)', '2.100 € cobrados (1.100 € siguen pendientes)'],
          ['Gastos', 'Pagos necesarios para ejercer la actividad (herramientas, cuota, gestoría, etc.)', '680 € de gastos operativos'],
          ['Beneficio antes de impuestos', 'Ingresos de la actividad menos gastos de la actividad', '2.520 € (sobre 3.200 € devengados)'],
          ['Liquidez disponible', 'Dinero real disponible hoy en el banco tras apartar impuestos y facturas por pagar', '1.050 € realmente libres hoy']
        ]
      },
      {
        type: 'example',
        title: 'El espejismo de la cuenta llena',
        business: 'Desarrollador freelance en Bilbao',
        text: 'En marzo, Diego cobró 4.200 € más IVA (5.082 € en el banco). Pensó que podía renovar su portátil y hacer un viaje largo. En abril tuvo que liquidar impuestos trimestrales, pagar la gestoría y cubrir un mes con pocos cobros. El problema no era ganar poco: era confundir liquidez bruta con dinero libre.'
      },
      {
        type: 'notice',
        tone: 'info',
        title: 'Regla práctica',
        text: 'Nunca midas la salud de tu negocio por una sola cifra. Revisa a fin de mes cuánto facturaste, cuánto cobraste de verdad, qué gastaste y cuánto queda tras reservar impuestos.'
      }
    ],
    exercise: {
      title: 'Distingue las cinco cifras',
      instructions: 'Con un mes imaginario donde facturas 2.800 € (+ IVA), cobras 1.900 €, tienes 620 € de gastos y debes reservar 450 € de impuestos, calcula tu liquidez real aproximada.',
      deliverable: 'Resumen de las cinco cifras anotado en tus apuntes.'
    }
  },
  {
    slug: 'presupuesto-mensual-y-separacion-finanzas',
    order: 2,
    title: 'Separar finanzas personales y crear un presupuesto mensual',
    summary: 'Separar tu dinero personal del profesional y presupuestar tus costes reales aporta paz mental desde el primer día.',
    duration: '13 min',
    blocks: [
      {
        type: 'paragraph',
        text: 'Mezclar el supermercado, el alquiler de casa, las facturas de clientes y las licencias de software en una sola cuenta bancaria hace casi imposible saber si tu negocio es rentable o si estás perdiendo dinero.'
      },
      {
        type: 'list',
        title: 'Esquema sencillo de tres bolsillos',
        items: [
          'Cuenta principal de actividad: donde cobras facturas y pagas gastos del negocio.',
          'Cuenta o hucha de impuestos: donde apartas el IVA cobrado y un porcentaje orientativo para IRPF/cotizaciones.',
          'Cuenta personal: desde la que te asignas una transferencia mensual fija (como si fuera tu nómina) para gastos personales.'
        ]
      },
      {
        type: 'table',
        caption: 'Ejemplo orientativo de presupuesto mensual de costes reales de un freelance web',
        headers: ['Partida mensual', 'Tipo de coste', 'Importe orientativo (€)'],
        rows: [
          ['Cuota Seguridad Social (ejemplo orientativo según tramo)', 'Fijo', '290 € – 430 €'],
          ['Gestoría o asesoría fiscal', 'Fijo', '60 € – 95 €'],
          ['Herramientas software, hosting propio, dominio y nube', 'Fijo', '45 € – 120 €'],
          ['Internet y línea móvil (parte profesional aplicable)', 'Fijo', '35 € – 60 €'],
          ['Amortización mensual de equipo (portátil cada 4 años)', 'Previsión', '45 € – 65 €'],
          ['Seguros o formación continua', 'Previsión', '30 € – 60 €']
        ]
      },
      {
        type: 'notice',
        tone: 'caution',
        title: 'Nota sobre importes',
        text: 'Los valores anteriores son orientativos en euros (referencia educativa, diciembre de 2026). La cuota de Seguridad Social y la deducibilidad de cada gasto dependen de tus rendimientos netos y situación fiscal concreta.'
      }
    ],
    exercise: {
      title: 'Tu presupuesto mensual real',
      instructions: 'Anota tus propios gastos fijos profesionales y estima una pequeña provisión mensual para renovar equipo y formación.',
      deliverable: 'Presupuesto mensual total usando la plantilla del Kit documental.'
    }
  },
  {
    slug: 'reserva-impuestos-punto-equilibrio-y-estacionalidad',
    order: 3,
    title: 'Reserva para impuestos, punto de equilibrio y meses flojos',
    summary: 'Calcula cuánto necesitas facturar como mínimo para no perder dinero y cómo atravesar con calma meses con menos clientes.',
    duration: '14 min',
    blocks: [
      {
        type: 'paragraph',
        text: 'El punto de equilibrio es el importe mínimo mensual que debes facturar para cubrir todos tus gastos profesionales y tus gastos básicos personales sin tirar de ahorros ni endeudarte.'
      },
      {
        type: 'table',
        caption: 'Ejemplo educativo de punto de equilibrio y reserva fiscal',
        headers: ['Concepto', 'Importe orientativo mensual'],
        rows: [
          ['Gastos fijos de actividad (ejemplo)', '620 €'],
          ['Sueldo neto personal mínimo deseado', '1.600 €'],
          ['Reserva orientativa para impuestos personales (depende del tramo)', '450 € – 600 €'],
          ['Facturación base orientativa necesaria (sin IVA)', '2.670 € – 2.820 € / mes']
        ]
      },
      {
        type: 'list',
        title: 'Cómo preparar meses con menos proyectos (p. ej. agosto o enero)',
        items: [
          'Construye un fondo de maniobra equivalente a 3–6 meses de gastos básicos.',
          'Separa el IVA de cada factura cobrada el mismo día que entra en el banco.',
          'Fomenta contratos de mantenimiento mensual que cubran parte de tu punto de equilibrio.',
          'Aprovecha los meses tranquilos para mejorar procesos, actualizar portfolio y preparar prospección.'
        ]
      }
    ],
    exercise: {
      title: 'Calcula tu punto de equilibrio',
      instructions: 'Usa la herramienta «Control económico mensual» del Laboratorio Freelance para simular un mes fuerte (3.800 €) y un mes flojo (900 €).',
      deliverable: 'Tu cifra mínima mensual y tu meta de fondo de reserva.'
    }
  },
  {
    slug: 'control-cobros-rentabilidad-y-objetivos-anuales',
    order: 4,
    title: 'Facturas pendientes, rentabilidad por proyecto y objetivos anuales',
    summary: 'Aprende a saber qué proyectos realmente te dejan margen y a planificar el año en trimestres asumibles.',
    duration: '13 min',
    blocks: [
      {
        type: 'paragraph',
        text: 'Un proyecto de 3.000 € que te consume 110 horas reales y 400 € de extras deja un rendimiento mucho peor que una landing de 950 € resuelta en 14 horas limpias. Medir la rentabilidad real por proyecto transforma tus decisiones comerciales.'
      },
      {
        type: 'template',
        title: 'Fórmula de rentabilidad real de un proyecto',
        content: 'Margen antes de impuestos = Precio cobrado (sin IVA) − Costes directos\nRendimiento real por hora = Margen antes de impuestos ÷ Horas reales totales dedicadas'
      },
      {
        type: 'example',
        title: 'Comparativa real de dos encargos',
        business: 'Freelance de diseño web',
        text: 'Proyecto A (Tienda online): 2.600 € cobrados, 250 € en licencias y 92 h reales = 25,54 €/h. Proyecto B (Web corporativa en Astro): 1.850 € cobrados, 0 € en licencias y 31 h reales = 59,68 €/h. Sin registrar horas, habría pensado que el Proyecto A era «mejor».'
      },
      {
        type: 'list',
        title: 'Control de facturas pendientes de cobro',
        items: [
          'Revisa una vez por semana el registro de facturas emitidas y sus vencimientos.',
          'Envía un recordatorio amable 2 días antes o justo al vencer el plazo.',
          'No inicies una nueva fase de proyecto si el hito anterior sigue pendiente de pago sin acuerdo escrito.'
        ]
      }
    ],
    exercise: {
      title: 'Evalúa un proyecto con el Laboratorio',
      instructions: 'Abre la «Calculadora de rentabilidad por proyecto» e introduce un caso de 1.750 € con 38 horas y 120 € de gastos. Luego prueba qué pasa si sube a 55 horas.',
      deliverable: 'Comparativa de margen y rendimiento por hora.'
    }
  },
  {
    slug: 'factura-completa-simplificada-proforma-y-presupuesto',
    order: 5,
    title: 'La factura: datos obligatorios, completa vs. simplificada y proforma',
    summary: 'Domina los cuatro documentos comerciales más frecuentes y evita confundir un presupuesto o proforma con una factura legal.',
    duration: '14 min',
    blocks: [
      {
        type: 'table',
        caption: 'Diferencia práctica entre presupuesto, factura proforma y factura definitiva',
        headers: ['Documento', 'Validez fiscal / contable', 'Cuándo se utiliza'],
        rows: [
          ['Presupuesto', 'Ninguna (es una oferta comercial)', 'Antes de iniciar el proyecto para acordar alcance y precio'],
          ['Factura proforma', 'Ninguna (informativa, no se declara)', 'Cuando el cliente necesita ver el detalle previo al pago'],
          ['Factura definitiva ordinaria', 'Sí, plena validez legal y contable', 'Al devengarse el servicio, cobrar un anticipo o entregar el proyecto'],
          ['Factura simplificada', 'Sí, con requisitos más reducidos', 'Solo en los supuestos permitidos legalmente (importes bajos/minorista); en servicios B2B usa factura completa']
        ]
      },
      {
        type: 'list',
        title: 'Datos habituales de una factura completa en España',
        items: [
          'Número de factura y serie correlativa.',
          'Fecha de emisión (y de operación si fuese distinta).',
          'Nombre y apellidos o denominación social, NIF y domicilio fiscal del emisor y del destinatario.',
          'Descripción clara de los servicios prestados (p. ej., «Desarrollo web corporativa según propuesta»).',
          'Base imponible, tipo de IVA aplicable y cuota (o mención legal si está exenta / no sujeta), además de retención IRPF cuando proceda.',
          'Importe total y forma de pago.'
        ]
      },
      {
        type: 'notice',
        tone: 'info',
        title: 'Fecha de referencia normativa',
        text: 'Información educativa revisada a diciembre de 2026. Antes de emitir facturas reales, verifica los requisitos vigentes de facturación verificable y factura electrónica en la Sede Electrónica de la Agencia Tributaria.'
      }
    ],
    exercise: {
      title: 'Identifica el documento correcto',
      instructions: 'Decide qué documento emitirías: a) al enviar una oferta inicial, b) cuando una empresa extranjera te pide un borrador para tramitar la transferencia, c) al cobrar el 40 % de anticipo.',
      deliverable: 'Tres respuestas justificadas en una frase cada una.'
    }
  },
  {
    slug: 'numeracion-series-rectificativas-y-anticipos',
    order: 6,
    title: 'Numeración, series, facturas rectificativas y anticipos',
    summary: 'Cómo mantener una numeración limpia, corregir errores correctamente sin borrar facturas y facturar pagos parciales.',
    duration: '13 min',
    blocks: [
      {
        type: 'list',
        title: 'Reglas esenciales de numeración y corrección',
        items: [
          'Correlatividad estricta: dentro de cada serie los números siguen un orden sin saltos ni duplicados (ej. 2026-001, 2026-002…).',
          'No borres ni edites una factura definitiva ya emitida y enviada: si detectas un error (importe, NIF o dirección), emite una factura rectificativa.',
          'Factura rectificativa: lleva su propia serie identificable (p. ej. R-2026-001), referencia la factura original y explica el motivo de la rectificación.',
          'Anticipos y pagos parciales: en España, los pagos anticipados generan obligación de emitir factura por el importe cobrado en ese momento; en la factura final se descuenta lo ya facturado.'
        ]
      },
      {
        type: 'example',
        title: 'Ejemplo de facturación con anticipo',
        business: 'Web corporativa de 2.000 € de base',
        text: 'Al inicio cobras el 40 %: emites la factura 2026-014 por 800 € base (+ impuestos aplicables). Al entregar emites la factura 2026-018 por el 60 % restante (1.200 € base + impuestos), indicando expresamente que corresponde al saldo final descontado el anticipo.'
      }
    ],
    exercise: {
      title: 'Simula una corrección sin borrar',
      instructions: 'Imagina que la factura 2026-007 tiene mal el NIF del cliente. Describe qué pasos seguirías para corregirlo correctamente.',
      deliverable: 'Procedimiento en tres pasos claros.'
    }
  },
  {
    slug: 'iva-irpf-empresas-particulares-y-extranjero',
    order: 7,
    title: 'IVA, retenciones de IRPF y clientes de otros países',
    summary: 'Entiende cómo cambian los conceptos en factura según factures a una pyme española, a un particular o a un cliente internacional.',
    duration: '15 min',
    blocks: [
      {
        type: 'paragraph',
        text: 'En servicios de diseño y desarrollo web, el tratamiento de IVA y retención de IRPF depende de quién te contrata y dónde está situado fiscalmente. No apliques la misma plantilla a ciegas a todos los clientes.'
      },
      {
        type: 'table',
        caption: 'Escenarios orientativos habituales (verificar siempre cada operación con AEAT / gestoría)',
        headers: ['Tipo de cliente', 'IVA habitual', 'Retención IRPF'],
        rows: [
          ['Empresa o autónomo en Península / Baleares', 'Sí, tipo general vigente cuando corresponda', 'Puede corresponder retención profesional (verificar epígrafe y tipo)'],
          ['Particular en Península / Baleares', 'Sí, tipo general vigente cuando corresponda', 'No lleva retención en factura'],
          ['Empresa en otro país de la UE (ambos en ROI)', 'Operación habitualmente sin IVA por inversión del sujeto pasivo (con mención legal)', 'Sin retención española en factura'],
          ['Cliente fuera de la UE / Canarias, Ceuta y Melilla', 'Reglas de localización específicas (consultar antes de emitir)', 'Consultar cada caso concreto']
        ]
      },
      {
        type: 'notice',
        tone: 'caution',
        title: 'Evita suposiciones automáticas',
        text: 'Para facturar sin IVA a una empresa europea suele exigirse estar previamente inscrito en el Registro de Operadores Intracomunitarios (ROI) y comprobar el NIF-IVA válido en el sistema VIES. Confirma cualquier operación internacional con una gestoría o en la Agencia Tributaria.'
      }
    ],
    exercise: {
      title: 'Compara dos facturas',
      instructions: 'Anota qué diferencia clave hay entre facturar 1.000 € de base a una sociedad limitada de Valencia frente a facturárselos a un particular de Valencia.',
      deliverable: 'Resumen de dos líneas explicando la retención de IRPF.'
    }
  },
  {
    slug: 'ejemplos-facturas-educativas-y-conservacion',
    order: 8,
    title: 'Ejemplos de facturas educativas, archivo y conservación',
    summary: 'Tres modelos didácticos de factura para servicios web y cómo organizar tu documentación para cumplir plazos de conservación.',
    duration: '14 min',
    blocks: [
      {
        type: 'template',
        title: 'Modelo educativo 1 — Web corporativa (empresa española, 40 % anticipo)',
        note: 'Ejemplo didáctico. Verifica tipos vigentes y datos reales con tu gestoría.',
        content: 'FACTURA Nº: 2026-014 · Fecha: 15/03/2026\nEmisor: [Nombre completo], NIF [NIF], [Dirección fiscal]\nCliente: [Empresa S.L.], CIF [CIF], [Dirección fiscal]\n\nConcepto: Diseño y desarrollo web corporativa (Anticipo 40 % según propuesta aprobada)\nBase imponible: 720,00 €\nIVA (ejemplo tipo general 21 %): + 151,20 €\nRetención IRPF (ejemplo 15 % si procede): - 108,00 €\nTOTAL A PAGAR: 763,20 €\nForma de pago: Transferencia bancaria · Vencimiento: 25/03/2026'
      },
      {
        type: 'template',
        title: 'Modelo educativo 2 — Landing page (particular en península)',
        note: 'Los particulares no practican retención de IRPF en factura.',
        content: 'FACTURA Nº: 2026-015 · Fecha: 18/03/2026\nEmisor: [Nombre completo], NIF [NIF], [Dirección fiscal]\nCliente: [Nombre del particular], NIF [NIF], [Dirección]\n\nConcepto: Diseño y maquetación de landing page de servicios (pago único)\nBase imponible: 850,00 €\nIVA (ejemplo 21 %): + 178,50 €\nTOTAL A PAGAR: 1.028,50 €\nForma de pago: Transferencia bancaria'
      },
      {
        type: 'template',
        title: 'Modelo educativo 3 — Mantenimiento mensual',
        content: 'FACTURA Nº: 2026-016 · Fecha: 01/04/2026\nConcepto: Servicio mensual de mantenimiento web — Plan Profesional (abril 2026)\nBase imponible: 95,00 €\nIVA (ejemplo 21 %): + 19,95 €\nRetención IRPF (ejemplo 15 % si procede): - 14,25 €\nTOTAL A PAGAR: 100,70 €'
      },
      {
        type: 'paragraph',
        text: 'Conserva tanto las facturas emitidas como las recibidas (y los justificantes bancarios y contratos) de forma ordenada por año y trimestre con copia de seguridad en la nube. Como referencia general, en España se deben conservar durante varios años a efectos fiscales (habitualmente 4 años desde fin de plazo de declaración) y mercantiles (hasta 6 años según normativa aplicable).'
      }
    ],
    exercise: {
      title: 'Prueba el Registro de facturas',
      instructions: 'Abre el Laboratorio Freelance > Registro de facturas e introduce estas tres facturas educativas para comprobar cómo se agrupan cobradas y pendientes.',
      deliverable: 'Registro con las 3 facturas cargadas y estado actualizado.'
    }
  },
  {
    slug: 'alta-hacienda-seguridad-social-y-epigrafes',
    order: 9,
    title: 'Alta en Hacienda y Seguridad Social, censo y epígrafes',
    summary: 'Recorrido claro por los trámites de inicio de actividad en España antes de emitir tu primera factura habitual.',
    duration: '14 min',
    blocks: [
      {
        type: 'notice',
        tone: 'caution',
        title: 'Fecha de referencia: diciembre de 2026',
        text: 'Esta lección ofrece una orientación educativa general sobre el sistema español. No sustituye el asesoramiento fiscal o laboral personalizado. Comprueba siempre los trámites y posibles bonificaciones vigentes en las sedes oficiales.'
      },
      {
        type: 'list',
        title: 'Pasos habituales al darse de alta como trabajador por cuenta propia',
        items: [
          '1. Alta en el Censo de Empresarios, Profesionales y Retenedores de la Agencia Tributaria (comunicando actividad, domicilio y obligaciones fiscales aplicables).',
          '2. Elección del epígrafe del IAE (Impuesto sobre Actividades Económicas) acorde a tu servicio (por ejemplo, actividades profesionales o empresariales de diseño, programación o consultoría informática).',
          '3. Alta en el Régimen Especial de Trabajadores Autónomos (RETA) de la Seguridad Social a través del portal Importass, informando la previsión de rendimientos netos mensuales.',
          '4. Alta de firma digital o Cl@ve para poder presentar declaraciones y recibir notificaciones electrónicas.'
        ]
      },
      {
        type: 'links',
        title: 'Fuentes oficiales para tramitar y verificar el alta',
        items: [
          {
            label: 'Agencia Tributaria — Sede Electrónica',
            url: 'https://sede.agenciatributaria.gob.es/',
            description: 'Alta censal, epígrafes IAE, calendario del contribuyente y trámites de facturación.'
          },
          {
            label: 'Seguridad Social — Portal general',
            url: 'https://www.seg-social.es/',
            description: 'Normativa general y canales de atención.'
          },
          {
            label: 'Seguridad Social — Importass (Autónomos)',
            url: 'https://portal.seg-social.gob.es/wps/portal/importass/importass/home',
            description: 'Gestión del alta, cambio de base y simulador oficial de cuotas por ingresos reales.'
          }
        ]
      }
    ],
    exercise: {
      title: 'Consulta el simulador oficial',
      instructions: 'Visita el portal Importass de la Seguridad Social y comprueba qué documentación piden para el alta y qué tramo correspondería a tu previsión anual.',
      deliverable: 'Nota personal con tres requisitos comprobados en la fuente oficial.'
    }
  },
  {
    slug: 'iva-irpf-declaraciones-y-gastos-deducibles',
    order: 10,
    title: 'IVA, IRPF, declaraciones periódicas y gastos deducibles',
    summary: 'Comprende el funcionamiento de las liquidaciones periódicas y los requisitos generales para considerar deducible un gasto.',
    duration: '15 min',
    blocks: [
      {
        type: 'table',
        caption: 'Principales conceptos fiscales de territorio común español (verificar calendario oficial AEAT)',
        headers: ['Obligación habitual', 'Finalidad', 'Referencia general'],
        rows: [
          ['IVA trimestral (modelo 303)', 'Liquidar la diferencia entre IVA repercutido y soportado deducible', 'Trimestres en abril, julio, octubre y enero'],
          ['Resumen anual IVA (modelo 390)', 'Recopilación informativa anual de operaciones de IVA (cuando proceda)', 'Generalmente enero del año siguiente'],
          ['Pago fraccionado IRPF (modelo 130)', 'Adelanto trimestral del impuesto sobre beneficio (estimación directa, si aplica)', 'Según si aplicas retenciones suficientes o no'],
          ['Renta anual (modelo 100)', 'Liquidación definitiva anual del IRPF', 'Campaña anual habitual entre abril y junio'],
          ['Retenciones (111 / 115) o intracomunitarias (349)', 'Solo cuando pagas a profesionales/empleados, alquilas local o operas en la UE', 'Según situación particular']
        ]
      },
      {
        type: 'list',
        title: 'Tres requisitos generales de un gasto deducible',
        items: [
          'Que esté vinculado directamente a tu actividad económica (ordenador de trabajo, software, hosting, gestoría).',
          'Que esté debidamente justificado (habitualmente mediante factura completa válida, no solo un apunte bancario).',
          'Que esté registrado en tu libro de gastos y contabilidad.'
        ]
      },
      {
        type: 'notice',
        tone: 'caution',
        title: 'Verifica plazos exactos y regímenes especiales',
        text: 'En País Vasco, Navarra, Canarias, Ceuta o Melilla existen normas y modelos diferentes. Si domicilias el pago de modelos trimestrales, el plazo telemático suele cerrarse días antes del vencimiento general. Consulta siempre el Calendario del Contribuyente oficial en la Sede de la AEAT.'
      }
    ],
    exercise: {
      title: 'Configura tu planificador de tareas',
      instructions: 'Abre el Laboratorio Freelance > Planificador de obligaciones y añade recordatorios para revisar facturas antes de cada cierre trimestral (enlazando siempre al calendario oficial AEAT).',
      deliverable: 'Planificador guardado localmente con tus cuatro revisiones.'
    }
  },
  {
    slug: 'cotizacion-ingresos-reales-y-autonomo-vs-sociedad',
    order: 11,
    title: 'Cotización por ingresos reales y autónomo frente a sociedad',
    summary: 'Cómo funciona el sistema de tramos de la Seguridad Social y cuándo suele plantearse dar el salto a una sociedad limitada.',
    duration: '14 min',
    blocks: [
      {
        type: 'paragraph',
        text: 'En España, la cotización al RETA funciona por tramos de rendimientos netos mensuales (ingresos íntegros menos gastos deducibles, sumando cuotas y aplicando la deducción genérica prevista). Al elegir un tramo pagas una cuota provisional que la Seguridad Social regulariza después tras cruzar los datos fiscales del año.'
      },
      {
        type: 'list',
        title: 'Aspectos clave del sistema de cotización (ref. diciembre de 2026)',
        items: [
          'Existen tramos diferenciados en tabla reducida y tabla general, desde rendimientos bajos hasta el tramo máximo.',
          'Puedes cambiar tu base de cotización hasta seis veces al año a través de Importass si cambian tus ingresos previstos.',
          'Si tus rendimientos reales son mayores que los previstos se regulariza al alza; si son menores, se devuelve la diferencia según el procedimiento oficial.',
          'Consulta siempre la tabla actualizada y el simulador oficial en la Seguridad Social antes de calcular tus costes fijos.'
        ]
      },
      {
        type: 'table',
        caption: 'Comparativa orientativa: autónomo persona física vs. sociedad limitada (SL)',
        headers: ['Aspecto', 'Autónomo (persona física)', 'Sociedad Limitada (SL)'],
        rows: [
          ['Trámites y coste inicial', 'Más sencillos y rápidos', 'Mayor coste de constitución y contabilidad mercantil'],
          ['Responsabilidad patrimonial', 'Ilimitada con bienes presentes/futuros (salvo figuras especiales)', 'Generalmente limitada al capital aportado (con salvedades legales)'],
          ['Fiscalidad', 'Tributa por IRPF (progresivo)', 'Tributa por Impuesto sobre Sociedades (y nómina/dividendos del socio)'],
          ['Cuándo suele estudiarse', 'Al empezar o en estudios pequeños/medios', 'Cuando el beneficio anual, riesgo o estructura de socios justifican el coste']
        ]
      }
    ],
    exercise: {
      title: 'Reflexión estratégica',
      instructions: 'Escribe qué dos señales concretas (nivel de beneficio, socios o riesgo contractual) te llevarían a consultar con una asesoría sobre constituir una sociedad.',
      deliverable: 'Nota de planificación empresarial.'
    }
  }
];
