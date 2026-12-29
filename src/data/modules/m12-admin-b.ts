import type { Lesson } from '../../lib/types';

export const m12LessonsPartB: Lesson[] = [
  {
    slug: 'contratos-alcance-entregables-plazos-revisiones',
    order: 12,
    title: 'Contratos web: alcance, entregables, plazos y revisiones',
    summary: 'Por qué formalizar un acuerdo por escrito protege la relación comercial y evita malentendidos costosos.',
    duration: '13 min',
    blocks: [
      {
        type: 'paragraph',
        text: 'Un contrato de prestación de servicios no sirve para desconfiar del cliente: sirve para que ambas partes recuerden exactamente qué se pactó cuando hayan pasado seis semanas. A menudo, un cliente que dice «aquí no hace falta contrato, nos fiamos» es quien más cambios improvisa luego.'
      },
      {
        type: 'list',
        title: 'Elementos esenciales del acuerdo técnico',
        items: [
          'Objeto y alcance exacto: páginas, secciones, idioma, CMS o tecnología y exclusiones explícitas.',
          'Entregables concretos: web publicada, repositorio o copia de seguridad, guía breve y formación.',
          'Plazos realistas: indicando que empiezan a contar al recibir anticipo y todos los materiales.',
          'Revisiones acotadas: número de rondas agrupadas y plazo de respuesta del cliente.'
        ]
      }
    ],
    exercise: {
      title: 'Blinda un encargo sencillo',
      instructions: 'Redacta tres frases concretas para definir entregables, plazo dependiente de materiales y límite de dos rondas de revisión.',
      deliverable: 'Bloque reutilizable para tu propuesta o contrato.'
    }
  },
  {
    slug: 'pagos-cambios-impagos-cancelacion-y-aceptacion',
    order: 13,
    title: 'Anticipos, cambios, impagos, cancelación y aceptación',
    summary: 'Reglas claras para actuar con serenidad ante cambios fuera de presupuesto, cancelaciones o facturas vencidas.',
    duration: '14 min',
    blocks: [
      {
        type: 'list',
        title: 'Cláusulas que te protegen profesionalmente',
        items: [
          'Anticipos y pagos por hitos: vincular el último pago a la web terminada y lista para publicar.',
          'Cambios fuera de presupuesto: cualquier petición nueva se valora y aprueba por escrito antes de ejecutarla.',
          'Condiciones de cancelación: si el cliente cancela a mitad, se liquida el trabajo realizado hasta esa fecha.',
          'Aceptación formal de diseños y entregas: confirmación por correo («Aprobado diseño de portada») antes de pasar a código.',
          'Gestión de impagos: 1) recordatorio amable, 2) aviso formal con copia de factura y plazo concreto, 3) suspensión de tareas no críticas o publicación, 4) si persiste, valorar vía legal o monitorio con un abogado.'
        ]
      },
      {
        type: 'notice',
        tone: 'caution',
        title: 'Sobre accesos y retenciones',
        text: 'Antes de cortar un servicio activo o bloquear una web por un impago, consulta con un profesional jurídico para evitar vulnerar derechos o incurrir en responsabilidades indebidas. La mejor defensa es prevenir con pagos por hitos antes de publicar.'
      }
    ],
    exercise: {
      title: 'Protocolo de impago en 3 pasos',
      instructions: 'Prepara tres mensajes breves: recordatorio amistoso (día +3), recordatorio firme (día +10) y notificación previa a suspensión de tareas (día +20).',
      deliverable: 'Secuencia de correos lista para guardar.'
    }
  },
  {
    slug: 'modelo-educativo-contrato-prestacion-servicios',
    order: 14,
    title: 'Modelo educativo de contrato de prestación de servicios web',
    summary: 'Plantilla completa orientativa con cláusulas de alcance, pagos, plazos, revisiones, propiedad intelectual, confidencialidad y responsabilidades.',
    duration: '15 min',
    blocks: [
      {
        type: 'notice',
        tone: 'caution',
        title: 'AVISO LEGAL IMPORTANTE',
        text: 'Este modelo tiene fines exclusivamente educativos. NO constituye asesoramiento jurídico y debe ser revisado y adaptado por un abogado o asesor legal antes de utilizarse en proyectos reales.'
      },
      {
        type: 'template',
        title: 'Modelo educativo completo de contrato web',
        note: 'También disponible para editar y descargar en Recursos > Kit de administración.',
        content: 'CONTRATO ORIENTATIVO DE PRESTACIÓN DE SERVICIOS WEB (MODELO EDUCATIVO)\n\nEn [Ciudad], a [día] de [mes] de [año].\n\nREUNIDOS\nProfesional: [Nombre y apellidos / razón social], NIF [NIF], domicilio en [Dirección].\nCliente: [Nombre o razón social], NIF/CIF [NIF/CIF], domicilio en [Dirección].\n\nCLÁUSULAS\n1. Objeto y alcance: El Profesional diseñará y desarrollará el sitio web descrito en el Anexo I (Propuesta aprobada). Todo elemento no incluido expresamente requerirá presupuesto adicional aceptado por escrito.\n2. Plazos y materiales: El plazo estimado es de [X] semanas desde la recepción del anticipo y de todos los textos, logotipos, imágenes y accesos necesarios. Los retrasos del Cliente desplazan el calendario en igual proporción.\n3. Precio y pagos: El importe asciende a [X.XXX €] (base imponible) más impuestos aplicables. Pagos: [40 % inicio / 30 % validación de diseño / 30 % antes de publicar].\n4. Revisiones y aceptación: Se incluyen [2] rondas agrupadas de cambios. La aprobación escrita de cada fase autoriza pasar a la siguiente.\n5. Propiedad intelectual: Tras el pago íntegro, el Cliente adquiere los derechos de uso sobre el resultado final entregado para su proyecto, respetando licencias de terceros. El Cliente garantiza disponer de permisos sobre los materiales que entrega.\n6. Confidencialidad y protección de datos: Ambas partes guardarán reserva sobre información privada compartida. Si el Profesional accede a datos personales por cuenta del Cliente, se firmará el correspondiente acuerdo de encargo de tratamiento (art. 28 RGPD).\n7. Responsabilidades y garantía: Se incluye soporte de [30] días para errores técnicos atribuibles al trabajo entregado. El Profesional no responde de caídas de proveedores externos ni de cambios realizados por terceros.\n8. Cancelación: En caso de desistimiento, se abonarán los trabajos efectivamente ejecutados hasta la fecha de aviso.\n9. Legislación: Normativa española vigente.\n\nFirmas: ____________________    ____________________'
      }
    ],
    exercise: {
      title: 'Adapta el modelo a tu servicio',
      instructions: 'Descarga la versión editable desde Recursos y revisa qué cláusulas anotarías para consultar con un abogado antes de tu primer contrato real.',
      deliverable: 'Borrador revisado con tres anotaciones propias.'
    }
  },
  {
    slug: 'rgpd-lopdgdd-responsable-y-encargado',
    order: 15,
    title: 'RGPD, LOPDGDD, responsable y encargado del tratamiento',
    summary: 'Identifica qué papel cumples al diseñar, publicar o mantener una web que trata datos personales de usuarios.',
    duration: '14 min',
    blocks: [
      {
        type: 'paragraph',
        text: 'En España se aplican el Reglamento General de Protección de Datos (RGPD) y la Ley Orgánica 3/2018 de Protección de Datos Personales y Garantía de los Derechos Digitales (LOPDGDD). Un error habitual es creer que «por hacer una web bonita ya queda cumplida automáticamente la protección de datos del cliente».'
      },
      {
        type: 'table',
        caption: 'Diferencia clave según la AEPD',
        headers: ['Figura', 'Quién es habitualmente', 'Ejemplo en un proyecto web'],
        rows: [
          ['Responsable del tratamiento', 'La empresa o cliente titular de la web', 'Una clínica que decide recoger citas y correos de sus pacientes'],
          ['Encargado del tratamiento', 'Proveedor que trata datos por cuenta del responsable', 'El freelance que mantiene una web, gestiona copias o accede a su base de datos de clientes']
        ]
      },
      {
        type: 'paragraph',
        text: 'Cuando actúas como encargado del tratamiento (por ejemplo, manteniendo un WordPress o WooCommerce con datos reales de clientes), el artículo 28 del RGPD exige un contrato de encargo de tratamiento por escrito donde se fijen instrucciones, confidencialidad y medidas de seguridad.'
      },
      {
        type: 'links',
        title: 'Fuentes oficiales de privacidad y normativa',
        items: [
          {
            label: 'Agencia Española de Protección de Datos (AEPD)',
            url: 'https://www.aepd.es/',
            description: 'Guías prácticas, herramienta FACILITA_RGPD y criterios para pymes y webs.'
          },
          {
            label: 'Boletín Oficial del Estado (BOE)',
            url: 'https://www.boe.es/',
            description: 'Texto oficial de la LOPDGDD (LO 3/2018), LSSI y normativa española aplicable.'
          }
        ]
      }
    ],
    exercise: {
      title: '¿Cuándo eres encargado?',
      instructions: 'Analiza dos servicios: a) entregar un ZIP de HTML estático sin acceso posterior, b) gestionar mantenimiento mensual de una tienda WooCommerce. Indica en cuál actúas como encargado.',
      deliverable: 'Respuesta breve razonada.'
    }
  },
  {
    slug: 'formularios-cookies-privacidad-y-solicitudes',
    order: 16,
    title: 'Formularios, cookies, políticas de privacidad y derechos',
    summary: 'Qué medidas técnicas debes coordinar con el cliente en formularios, analítica y banners de cookies.',
    duration: '14 min',
    blocks: [
      {
        type: 'list',
        title: 'Buenas prácticas técnicas habituales en webs de clientes',
        items: [
          'Formularios de contacto: pedir solo datos necesarios, incluir primera capa informativa, enlace a política de privacidad y casilla de aceptación sin premarcar.',
          'Cookies y seguimiento: no cargar cookies analíticas o publicitarias no esenciales antes del consentimiento. Según los criterios de la AEPD, el botón de «Rechazar» debe tener igual visibilidad que «Aceptar» en la primera capa.',
          'Textos legales: aviso legal, política de privacidad y política de cookies deben ser elaborados o validados por el cliente o su asesoría legal (no copies textos de otra empresa).',
          'Solicitudes de usuarios: el cliente debe ofrecer un canal para ejercer derechos de acceso, rectificación o supresión y responder en los plazos legales.'
        ]
      }
    ],
    exercise: {
      title: 'Revisa una web real',
      instructions: 'Abre un sitio web local cualquiera y comprueba: ¿tiene botón «Rechazar» visible en el banner de cookies?, ¿el formulario tiene casilla desmarcada?',
      deliverable: 'Diagnóstico rápido de tres puntos.'
    }
  },
  {
    slug: 'seguridad-copias-accesos-e-incidentes',
    order: 17,
    title: 'Seguridad de la información, accesos e incidentes',
    summary: 'Medidas prácticas diarias para proteger datos de clientes y saber cómo actuar si ocurre una brecha.',
    duration: '13 min',
    blocks: [
      {
        type: 'list',
        title: 'Controles básicos de seguridad para un freelance web',
        items: [
          'No guardar bases de datos reales de clientes en tu portátil sin cifrar ni subirlas a repositorios públicos.',
          'Usar gestor de contraseñas y verificación en dos pasos en hosting, dominio, correo y CMS.',
          'Aplicar principio de mínimo privilegio: borrar usuarios temporales al terminar el proyecto.',
          'Comunicar incidencias de seguridad con rapidez: si sospechas de un acceso no autorizado que afecte a datos personales, informa de inmediato al cliente (responsable) para valorar si procede notificar según el RGPD (la AEPD explica el protocolo en su sede).'
        ]
      }
    ],
    exercise: {
      title: 'Usa la Checklist de privacidad',
      instructions: 'Descarga la «Checklist de protección de datos para proyectos web» del Kit documental y aplícala a un proyecto tuyo.',
      deliverable: 'Lista revisada con pendientes marcados.'
    }
  },
  {
    slug: 'propiedad-intelectual-diseno-codigo-y-licencias',
    order: 18,
    title: 'Propiedad intelectual del diseño, código y licencias de terceros',
    summary: 'Evita problemas legales revisando la licencia exacta de cada foto, tipografía, icono, plugin y librería.',
    duration: '14 min',
    blocks: [
      {
        type: 'table',
        caption: 'Recursos habituales en una web y qué debes comprobar siempre',
        headers: ['Recurso', 'Riesgo común', 'Buena práctica'],
        rows: [
          ['Imágenes de Google o redes', 'Infracción de derechos de autor y reclamaciones', 'Usar fotos propias del cliente, generadas legalmente o bancos con licencia comercial verificada'],
          ['Tipografías de pago', 'Usar una fuente de escritorio sin licencia web', 'Confirmar licencia web (WOFF2) o usar fuentes libres de licencia comercial válida'],
          ['Iconos, plugins y temas', 'Reutilizar licencias «single-site» en múltiples clientes', 'Anotar si la licencia la paga el cliente o permite uso comercial múltiple'],
          ['Código y diseño propio', 'Disputas sobre titularidad tras acabar el proyecto', 'Regularlo en el contrato vinculando la cesión o licencia al pago íntegro']
        ]
      }
    ],
    exercise: {
      title: 'Crea tu inventario de licencias',
      instructions: 'Rellena la plantilla «Inventario de licencias y recursos utilizados» con 4 recursos reales de un proyecto (fuente, iconos, imágenes y librería).',
      deliverable: 'Inventario documentado.'
    }
  },
  {
    slug: 'licencia-uso-cesion-fuentes-portfolio-e-ia',
    order: 19,
    title: 'Licencia de uso vs. cesión, archivos fuente, portfolio e IA',
    summary: 'Aclara qué derechos entregas al cliente, qué puedes mostrar en tu portfolio y qué precauciones tomar con recursos generados con IA.',
    duration: '13 min',
    blocks: [
      {
        type: 'list',
        title: 'Cuatro dudas frecuentes entre freelance y cliente',
        items: [
          'Licencia de uso frente a cesión: en una licencia de uso autorizas al cliente a emplear el resultado en un fin concreto; en una cesión transfieres derechos de explotación pactados (ámbito, duración y territorio).',
          'Archivos fuente (Figma, diseño editable): aclara en el presupuesto si se incluyen o solo el resultado web publicado.',
          'Uso en portfolio: pide autorización expresa si el proyecto es confidencial o sensible; respeta siempre la negativa del cliente.',
          'Recursos generados mediante IA: revisa los términos de la herramienta empleada, evita reproducir marcas o rostros reales sin permiso y sé transparente si un cliente pregunta por la autoría de las imágenes o textos.'
        ]
      }
    ],
    exercise: {
      title: 'Aclara una cláusula de entrega',
      instructions: 'Redacta dos líneas explicando si en tu tarifa estándar incluyes o no el archivo editable de diseño original.',
      deliverable: 'Nota clara para tu presupuesto base.'
    }
  },
  {
    slug: 'comunicacion-presupuestos-retrasos-incidencias-e-impagos',
    order: 20,
    title: 'Comunicación profesional en momentos delicados',
    summary: 'Conversaciones modelo para responder con serenidad ante retrasos, incidencias, reclamaciones, extras e impagos.',
    duration: '13 min',
    blocks: [
      {
        type: 'dialogue',
        title: 'Situación: factura vencida hace 10 días',
        turns: [
          { speaker: 'Freelance', text: 'Hola, [Nombre]. Espero que vaya todo bien. Te escribo porque la factura 2026-014 (763,20 €) venció el pasado [fecha] y todavía no aparece el ingreso. ¿Podrías confirmarme si surgió algún problema con la transferencia? Te la reenvío adjunta para facilitarlo.' },
          { speaker: 'Cliente', text: 'Disculpa, se le pasó a administración. La programamos este jueves.' },
          { speaker: 'Freelance', text: 'Perfecto, muchas gracias por avisar. Quedo pendiente de la confirmación para seguir avanzando según calendario.' }
        ]
      },
      {
        type: 'dialogue',
        title: 'Situación: cliente pide trabajo fuera de contrato como urgente',
        turns: [
          { speaker: 'Cliente', text: 'Necesitamos hoy mismo una página nueva de ofertas para la campaña de mañana.' },
          { speaker: 'Freelance', text: 'Puedo ayudarte a prepararla. Como no está dentro del contrato de mantenimiento actual, sería un encargo adicional de unas 4 horas (200 € + impuestos) si te encaja con urgencia. ¿Lo confirmas por correo para priorizarlo hoy?' }
        ]
      }
    ],
    exercise: {
      title: 'Adapta tu propia respuesta',
      instructions: 'Reescribe un mensaje para un cliente que se queja de un retraso provocado porque él tardó dos semanas en enviar los textos.',
      deliverable: 'Respuesta serena, objetiva y sin reproches.'
    }
  },
  {
    slug: 'historial-reuniones-limites-y-cierre-profesional',
    order: 21,
    title: 'Historial, límites profesionales y cierre de la relación',
    summary: 'Cierra cada ciclo comercial con documentación limpia y puertas abiertas para futuras recomendaciones.',
    duration: '12 min',
    blocks: [
      {
        type: 'checklist',
        title: 'Buenas prácticas de relación a largo plazo',
        items: [
          'Mantener un historial breve por cliente (fechas, decisiones, facturas y acuerdos aprobados).',
          'Fijar horarios y canales claros desde el día uno para proteger tu descanso.',
          'Confirmar siempre por correo cualquier acuerdo alcanzado en una llamada.',
          'Al terminar una relación (incluso si el cliente decide cambiar de proveedor), entregar copias, accesos y documentación con absoluta profesionalidad.'
        ]
      },
      {
        type: 'notice',
        tone: 'info',
        title: 'Evalúa lo aprendido en este módulo',
        text: 'En la portada del Módulo 12 tienes la Evaluación interactiva con 6 situaciones reales (cliente sin contrato, ampliación de alcance, impago, licencias de imágenes, datos personales y falta de liquidez).'
      }
    ],
    exercise: {
      title: 'Cierre respetuoso de etapa',
      instructions: 'Redacta un correo breve para despedir con profesionalidad a un cliente que deja el mantenimiento mensual, ofreciendo entregar copia y documentación.',
      deliverable: 'Plantilla de despedida profesional.'
    }
  }
];
