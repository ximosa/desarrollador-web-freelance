export interface AssessmentCase {
  id: string;
  title: string;
  situation: string;
  options: {
    label: string;
    correct: boolean;
    consequence: string;
    solution: string;
  }[];
}

export const M12_ASSESSMENT_CASES: AssessmentCase[] = [
  {
    id: 'eval-sin-contrato',
    title: '1. Un cliente quiere una web pero no quiere firmar contrato',
    situation: 'Una tienda local te pide empezar mañana con una web de 1.800 € y te dice: «Somos gente de fiar, no hace falta firmar nada, pásame el número de cuenta y arrancamos».',
    options: [
      {
        label: 'Aceptar sin ningún documento por miedo a perder la venta.',
        correct: false,
        consequence: 'Si luego surgen cambios ilimitados, desacuerdos de fecha o impago del saldo, no tendrás respaldo escrito del alcance ni de los plazos.',
        solution: 'Insiste con amabilidad en dejar al menos la propuesta y condiciones esenciales aceptadas por escrito (y contrato revisado profesionalmente) antes de empezar.'
      },
      {
        label: 'Explicar con naturalidad que el acuerdo escrito protege a ambas partes (alcance, plazos y entregables) y ofrecer una versión clara y breve antes de iniciar.',
        correct: true,
        consequence: 'Los clientes serios agradecen la claridad; si alguien sigue negándose a firmar algo básico, es una señal de alerta temprana.',
        solution: 'Presentar un documento de una o dos páginas claro, sin lenguaje intimidante, junto con la factura del anticipo.'
      }
    ]
  },
  {
    id: 'eval-ampliacion',
    title: '2. El proyecto se amplía tras aprobar el presupuesto',
    situation: 'A mitad de desarrollo, el cliente pide añadir un blog con buscador y versión en inglés que no figuraban en el presupuesto inicial aprobado.',
    options: [
      {
        label: 'Incorporarlo gratis para quedar bien y terminar lo antes posible.',
        correct: false,
        consequence: 'Cae tu rentabilidad real por hora, retrasas otros proyectos y abres la puerta a nuevas peticiones gratuitas.',
        solution: 'Agradece la idea, explica que supera el alcance aprobado y envía un presupuesto adicional o proponlo como Fase 2 tras publicar.'
      },
      {
        label: 'Documentar que es un cambio fuera de alcance y ofrecer presupuestarlo aparte o pasarlo a Fase 2 para respetar la fecha acordada.',
        correct: true,
        consequence: 'Mantienes el margen, proteges el calendario inicial y facturas el valor real del nuevo trabajo.',
        solution: 'Enviar valoración escrita con horas, importe base e impacto en plazos antes de escribir una sola línea de código extra.'
      }
    ]
  },
  {
    id: 'eval-impago',
    title: '3. Un cliente no paga una factura vencida',
    situation: 'La factura del segundo hito (690 €) venció hace 15 días y no has recibido ni pago ni respuesta al correo.',
    options: [
      {
        label: 'Seguir trabajando gratis hasta publicar y esperar que pague al final.',
        correct: false,
        consequence: 'Aumentas tu exposición económica y pierdes tu principal palanca comercial preventiva.',
        solution: 'Detener nuevas fases no críticas tras avisar formalmente y seguir una secuencia de recordatorio cordial, aviso escrito con copia de factura y consulta legal si persiste.'
      },
      {
        label: 'Enviar recordatorio formal con copia de la factura, nueva fecha límite clara y pausar el avance de la siguiente fase hasta regularizar el hito.',
        correct: true,
        consequence: 'Mantienes una postura profesional, dejas rastro documental y evitas seguir acumulando horas impagadas.',
        solution: 'Aplicar tu protocolo escalonado y evitar cortar unilateralmente servicios activos sin asesoría jurídica previa.'
      }
    ]
  },
  {
    id: 'eval-licencias',
    title: '4. Imágenes utilizadas sin comprobar su licencia',
    situation: 'Te falta una foto para la cabecera de un cliente y piensas descargar una de Google Imágenes «porque está pública en internet».',
    options: [
      {
        label: 'Usarla igual; si está en Google se puede reutilizar.',
        correct: false,
        consequence: 'Publicar en internet no significa dominio público: puedes exponer a tu cliente y a ti a una reclamación por infracción de derechos de autor.',
        solution: 'Utilizar únicamente imágenes propias del cliente con permiso, bancos con licencia comercial verificada o recursos propios debidamente registrados.'
      },
      {
        label: 'Buscar una imagen en un banco con licencia comercial válida (o pedir fotos reales al cliente) y anotar su origen en el inventario de licencias.',
        correct: true,
        consequence: 'El proyecto queda respaldado documentalmente frente a futuras dudas o auditorías.',
        solution: 'Registrar en el documento de entrega la fuente y condiciones de uso de imágenes, tipografías, iconos y plugins.'
      }
    ]
  },
  {
    id: 'eval-datos',
    title: '5. Un cliente entrega datos personales para configurar un formulario',
    situation: 'Una clínica te envía por correo un listado con datos reales de pacientes para hacer pruebas en su web nueva.',
    options: [
      {
        label: 'Subir esos datos reales al entorno de pruebas público y guardarlos en tu ordenador sin cifrar.',
        correct: false,
        consequence: 'Expones datos especialmente sensibles a un acceso no autorizado, incumpliendo principios básicos del RGPD y la LOPDGDD.',
        solution: 'Pedir que nunca envíen datos reales para pruebas (usar datos ficticios) y formalizar el acuerdo de encargo de tratamiento si en mantenimiento accedes a datos personales.'
      },
      {
        label: 'Rechazar usar datos reales en pruebas, pedir borrarlos del correo y trabajar exclusivamente con datos ficticios, además de valorar contrato de encargo si prestas soporte.',
        correct: true,
        consequence: 'Reduces drasticamente el riesgo de brecha y cumples el principio de minimización de datos.',
        solution: 'Revisar con el cliente que la clínica disponga de sus textos legales y consultar las guías oficiales de la AEPD.'
      }
    ]
  },
  {
    id: 'eval-liquidez',
    title: '6. Falta de liquidez para afrontar gastos',
    situation: 'En mayo has facturado 3.400 €, pero dos clientes pagan a 45 días y no tienes saldo suficiente para cubrir la cuota, gestoría e impuestos del mes.',
    options: [
      {
        label: 'Gastar el IVA de las facturas que ya cobraste y preocuparte el trimestre siguiente.',
        correct: false,
        consequence: 'Creas una bola de nieve fiscal que empeora en el siguiente cierre trimestral.',
        solution: 'Anticipar la tesorería con anticipos del 40–50 %, acortar vencimientos, separar el IVA en otra cuenta y construir un fondo de reserva.'
      },
      {
        label: 'Revisar vencimientos pendientes, activar seguimiento amable de cobros, ajustar temporalmente gastos prescindibles y reestructurar cobros futuros con anticipos.',
        correct: true,
        consequence: 'Estabilizas la caja a corto plazo y corriges el problema estructural para no repetirlo.',
        solution: 'Combinar control económico mensual, facturas por hitos y servicios recurrentes para suavizar la liquidez.'
      }
    ]
  }
];
