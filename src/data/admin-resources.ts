import type { ResourceTemplate } from '../lib/types';

export const ADMIN_KIT_RESOURCES: ResourceTemplate[] = [
  {
    id: 'kit-control-ingresos-gastos',
    title: 'Plantilla de control de ingresos y gastos',
    category: 'Kit de administración',
    format: 'CSV / MD editable',
    description: 'Hoja clara para registrar cada factura emitida y cada gasto deducible con base imponible, IVA, IRPF y estado.',
    legalNotice: 'Plantilla educativa orientativa. No sustituye libros oficiales ni asesoramiento contable o fiscal.',
    filename: 'control-ingresos-gastos-webgae.md',
    content: `# Control mensual de ingresos y gastos (modelo educativo)

Mes / Trimestre: [Ej. 2026 - T1]

## Ingresos
| Fecha | Nº factura | Cliente | Concepto | Base (€) | IVA (€) | IRPF ret. (€) | Cobrada |
|---|---|---|---|---:|---:|---:|---|
| 10/01/2026 | 2026-001 | Ejemplo S.L. | Anticipo 40 % web | 720,00 | 151,20 | 108,00 | Sí |

## Gastos
| Fecha | Proveedor | Categoría | Factura completa | Base (€) | IVA soportado (€) |
|---|---|---|---|---:|---:|
| 02/01/2026 | Gestoría Ejemplo | Asesoría | Sí (PDF guardado) | 75,00 | 15,75 |
| 05/01/2026 | Proveedor Cloud | Hosting / copias | Sí (PDF guardado) | 22,00 | 4,62 |

Resumen rápido (base imponible):
- Total ingresos cobrados: [___ €]
- Total gastos registrados: [___ €]
- Beneficio antes de impuestos: [___ €]`
  },
  {
    id: 'kit-presupuesto-mensual',
    title: 'Plantilla de presupuesto mensual',
    category: 'Kit de administración',
    format: 'MD / TXT editable',
    description: 'Calcula costes fijos, provisiones, sueldo personal objetivo y punto de equilibrio mensual.',
    filename: 'presupuesto-mensual-freelance-webgae.md',
    content: `# Presupuesto mensual de actividad freelance

Mes: [Mes / Año]

## Costes fijos de actividad
- Cuota Seguridad Social (verificar tramo en Importass): [___ €]
- Gestoría / asesoría fiscal: [___ €]
- Software, dominio propio, herramientas y nube: [___ €]
- Internet y móvil (parte profesional): [___ €]
- Otros costes fijos (coworking, seguros, banco): [___ €]

## Previsiones mensuales (hucha interna)
- Amortización de equipo (portátil, monitor): [___ €]
- Formación y mejoras: [___ €]
- Fondo para meses flojos / vacaciones: [___ €]

## Objetivo personal
- Transferencia mensual personal deseada: [___ €]
- Reserva estimada de impuestos personales: [___ €]

Punto de equilibrio orientativo (suma total sin IVA): [___ € / mes]`
  },
  {
    id: 'kit-registro-facturas',
    title: 'Registro de facturas emitidas (modelo)',
    category: 'Kit de administración',
    format: 'MD / TXT editable',
    description: 'Tabla de seguimiento de numeración correlativa, vencimientos y fechas reales de cobro.',
    legalNotice: 'Modelo educativo de control interno. No constituye software oficial de facturación ni sustituye obligaciones legales vigentes.',
    filename: 'registro-facturas-educativo-webgae.md',
    content: `# Registro interno de facturas emitidas (educativo)

Serie principal: [2026-] · Serie rectificativas: [R-2026-]

| Nº Factura | Fecha emisión | Cliente | Tipo (Ordinaria / Rectif.) | Base (€) | Vencimiento | Fecha cobro | Estado |
|---|---|---|---|---:|---|---|---|
| 2026-001 | 15/01/2026 | Cliente Ejemplo S.L. | Ordinaria | 800,00 | 25/01/2026 | 24/01/2026 | Cobrada |
| 2026-002 | 02/02/2026 | Clínica Ejemplo | Ordinaria | 950,00 | 17/02/2026 | — | Pendiente |

Recordatorio: no borres facturas definitivas emitidas; corrige errores mediante factura rectificativa.`
  },
  {
    id: 'kit-seguimiento-cobros',
    title: 'Plantilla de seguimiento de cobros',
    category: 'Kit de administración',
    format: 'MD / TXT editable',
    description: 'Secuencia ordenada de recordatorios educados y firmes para gestionar facturas próximas a vencer o vencidas.',
    filename: 'seguimiento-cobros-webgae.md',
    content: `# Protocolo y mensajes de seguimiento de cobros

## 1. Recordatorio amable (2 días antes o al vencer)
Asunto: Recordatorio de factura [Nº] — [Proyecto]
Hola, [Nombre]. Te escribo brevemente para confirmar que recibiste correctamente la factura [Nº] por importe de [XXX €], con vencimiento el [fecha]. Te la vuelvo a adjuntar por comodidad. ¡Muchas gracias!

## 2. Reclamación cordial (7–10 días tras vencimiento)
Asunto: Factura [Nº] pendiente de cobro
Hola, [Nombre]. Revisando movimientos bancarios todavía no aparece el abono de la factura [Nº] (vencida el [fecha]). ¿Podrías confirmarme en qué fecha prevista está programada la transferencia? Quedo atento.

## 3. Aviso formal y pausa de nuevas fases (15–20 días)
Asunto: Regularización de factura [Nº] y pausa temporal de proyecto
Hola, [Nombre]. Como la factura [Nº] continúa pendiente tras nuestros avisos anteriores, dejo temporalmente en pausa la siguiente fase del proyecto hasta confirmar el pago. Te agradecería una respuesta antes del [fecha] para organizar calendario. Un saludo.`
  },
  {
    id: 'kit-presupuesto-profesional',
    title: 'Modelo educativo de presupuesto profesional',
    category: 'Kit de administración',
    format: 'MD / TXT editable',
    description: 'Plantilla formal ampliada con desglose económico, validez, exclusiones y condiciones de facturación.',
    legalNotice: 'Modelo educativo orientativo. Revisa impuestos aplicables y condiciones con tu asesoría antes de enviarlo.',
    filename: 'modelo-presupuesto-profesional-webgae.md',
    content: `# PRESUPUESTO PROFESIONAL — [Referencia: P-2026-001]

Emisor: [Nombre / Estudio] · NIF: [NIF] · [Email / Web]
Cliente: [Empresa / Particular] · NIF/CIF: [NIF/CIF]
Fecha: [DD/MM/AAAA] · Validez: 30 días naturales

## Alcance incluido
- [Descripción clara de páginas y funcionalidades]
- Diseño responsive (móvil, tableta y escritorio)
- [2] rondas agrupadas de revisiones
- Pruebas básicas de rendimiento, accesibilidad y formularios
- Publicación y sesión de formación breve

## Exclusiones
- Redacción completa desde cero, fotografía presencial o licencias externas de pago
- Nuevas funcionalidades solicitadas tras aprobar este presupuesto

## Desglose económico (base imponible)
- Fase 1 (Planificación y arquitectura): [___ €]
- Fase 2 (Diseño y revisiones): [___ €]
- Fase 3 (Desarrollo y pruebas): [___ €]
- Fase 4 (Publicación y formación): [___ €]

Subtotal base imponible: [___ €]
IVA / Retenciones aplicables: [Verificar según tipo de cliente]

Forma de pago: 40 % anticipo · 30 % validación de diseño · 30 % antes de publicar.
Este documento no es una factura.`
  },
  {
    id: 'kit-contrato-servicios',
    title: 'Modelo educativo de contrato de servicios (ampliado)',
    category: 'Kit de administración',
    format: 'MD / TXT editable',
    description: 'Acuerdo orientativo completo con alcance, hitos, propiedad intelectual, RGPD, confidencialidad y responsabilidades.',
    legalNotice: 'Modelo estrictamente educativo. NO constituye asesoramiento jurídico y debe revisarse y adaptarse por un abogado antes de su firma real.',
    filename: 'modelo-contrato-servicios-ampliado-educativo-webgae.md',
    content: `# MODELO EDUCATIVO — Contrato de prestación de servicios web

AVISO: Material didáctico de Academia Webgae. Requiere revisión y adaptación legal profesional antes de firmarse.

Reunidos en [Ciudad], a [Fecha]:
- El Profesional: [Nombre / Razón social], NIF [NIF], domicilio [Dirección].
- El Cliente: [Nombre / Razón social], NIF/CIF [NIF/CIF], domicilio [Dirección].

1. **Objeto y alcance**: Desarrollo del sitio web detallado en el Anexo I (Propuesta comercial aprobada).
2. **Entregables y aceptación**: La entrega se realizará en entorno de pruebas; el Cliente dispondrá de [5] días laborables para validar o agrupar ajustes dentro de las [2] rondas incluidas.
3. **Plazos y materiales**: [X] semanas desde el cobro del anticipo y la recepción de textos, imágenes y accesos.
4. **Precio, pagos y cambios**: Base imponible [X.XXX €] más impuestos aplicables. Hitos: [40/30/30]. Los extras se presupuestarán por escrito aparte.
5. **Propiedad intelectual**: Derechos de uso cedidos al completar el pago íntegro, respetando licencias de terceros. Archivos fuente editables solo si se pacta expresamente.
6. **Confidencialidad y protección de datos**: Reserva de información comercial y técnica. Si existe tratamiento de datos personales por cuenta del Cliente, se firmará acuerdo de encargo de tratamiento (art. 28 RGPD).
7. **Responsabilidades y garantía**: [30] días de garantía técnica por fallos propios. Exclusión de incidencias de terceros o modificaciones ajenas.
8. **Cancelación anticipada**: Liquidación de tareas efectivamente realizadas hasta la fecha de comunicación escrita.

Firma del Profesional: ___________________   Firma del Cliente: ___________________`
  },
  {
    id: 'kit-checklist-entrega',
    title: 'Checklist de entrega de proyectos',
    category: 'Kit de administración',
    format: 'MD / TXT editable',
    description: 'Verificación final de calidad, copias, accesos seguros, documentación y cierre administrativo.',
    filename: 'checklist-entrega-proyectos-webgae.md',
    content: `# Checklist integral de entrega de proyecto web

Proyecto: [Nombre] · Fecha: [DD/MM/AAAA]

## Técnico y visual
[ ] Responsive probado en 375 px, 768 px y 1440 px
[ ] Enlaces, botones, mapas y página 404 verificados
[ ] Formulario probado con envío real a la bandeja del cliente
[ ] SSL activo, redirección HTTPS y registros MX de correo comprobados
[ ] Etiqueta noindex eliminada y favicon/metadatos configurados

## Administrativo y documental
[ ] Copia de seguridad inicial guardada fuera del servidor principal
[ ] Credenciales transferidas por canal seguro (nunca en texto plano)
[ ] Inventario de licencias de imágenes, fuentes y plugins adjuntado
[ ] Factura final emitida y estado de cobro verificado
[ ] Guía breve de uso o vídeo de formación entregado
[ ] Propuesta opcional de mantenimiento enviada`
  },
  {
    id: 'kit-aceptacion-trabajos',
    title: 'Documento de aceptación de trabajos',
    category: 'Kit de administración',
    format: 'MD / TXT editable',
    description: 'Acta breve para confirmar por escrito que la fase o proyecto ha sido revisado y aprobado conforme a alcance.',
    legalNotice: 'Modelo educativo. Adapta el texto a tus condiciones reales antes de usarlo.',
    filename: 'documento-aceptacion-trabajos-webgae.md',
    content: `# Acta de aceptación de trabajo / entrega final

Proyecto: [Nombre del sitio web]
Cliente: [Nombre o empresa]
Profesional: [Tu nombre / estudio]
Fecha: [DD/MM/AAAA]

Por medio del presente documento (o confirmación expresa por correo electrónico), el Cliente confirma que:
- Ha revisado los entregables correspondientes a [Fase de diseño / Publicación final] acordados en la propuesta aprobada.
- Los trabajos se reciben conformes y sin incidencias pendientes conocidas en esta fecha.
- A partir de esta fecha comienza el periodo de garantía técnica de [30] días para errores propios del desarrollo entregado.
- Cualquier nueva solicitud, sección o modificación posterior se tramitará como nuevo encargo o dentro de un plan de mantenimiento vigente.

Nombre y firma del Cliente: ______________________   Fecha: __________`
  },
  {
    id: 'kit-checklist-rgpd',
    title: 'Checklist de protección de datos para proyectos web',
    category: 'Kit de administración',
    format: 'MD / TXT editable',
    description: 'Lista de verificación práctica basada en criterios de la AEPD para coordinar formularios, cookies y accesos.',
    legalNotice: 'Guía educativa de coordinación técnica. No garantiza por sí sola el cumplimiento legal; el titular debe validar sus obligaciones con asesoría especializada o en aepd.es.',
    filename: 'checklist-proteccion-datos-web-webgae.md',
    content: `# Checklist técnica de protección de datos (referencia educativa)

Proyecto: [Nombre] · Consultar criterios oficiales en https://www.aepd.es/

## Roles y contratos
[ ] Se ha identificado quién es el Responsable del tratamiento (habitualmente el cliente)
[ ] Se ha valorado si el freelance actúa como Encargado (p. ej. mantenimiento o acceso a datos) y si procede firmar contrato del art. 28 RGPD

## Formularios y datos personales
[ ] Solo se solicitan los campos estrictamente necesarios
[ ] Incluye primera capa informativa y enlace a política de privacidad
[ ] La casilla de aceptación NO está premarcada por defecto
[ ] No se han utilizado datos reales de clientes o pacientes en entornos de pruebas

## Cookies y textos legales
[ ] El cliente ha aportado o validado legalmente aviso legal, privacidad y política de cookies
[ ] Las cookies no técnicas se bloquean hasta obtener consentimiento válido
[ ] El botón «Rechazar» tiene igual visibilidad que «Aceptar» en la primera capa

## Seguridad
[ ] Conexión HTTPS activa y gestor de contraseñas con 2FA
[ ] Usuarios temporales eliminados tras la entrega`
  },
  {
    id: 'kit-inventario-licencias',
    title: 'Inventario de licencias y recursos utilizados',
    category: 'Kit de administración',
    format: 'MD / TXT editable',
    description: 'Registro claro del origen y licencia de imágenes, fuentes, iconos, plugins y recursos generados con IA.',
    filename: 'inventario-licencias-recursos-webgae.md',
    content: `# Inventario de licencias y recursos — [Nombre del proyecto]

Fecha de entrega: [DD/MM/AAAA]

| Recurso | Tipo (Imagen / Fuente / Icono / Plugin / IA) | Origen o autor | Tipo de licencia | Titular de la licencia |
|---|---|---|---|---|
| Bricolage Grotesque | Tipografía | Google Fonts | SIL Open Font License | Libre / Comercial |
| Fotos del local | Imagen | Sesión cliente | Derechos del cliente | Cliente |
| Plugin caché | Software | Proveedor oficial | Licencia anual | Cliente |
| Ilustración portada | Imagen IA | Herramienta [nombre] | Revisar términos de uso | Documentado |

Nota: guarda copia o enlace de los términos de cada licencia comercial adquirida.`
  },
  {
    id: 'kit-seguimiento-clientes',
    title: 'Plantilla de seguimiento de clientes',
    category: 'Kit de administración',
    format: 'MD / TXT editable',
    description: 'Control sencillo de contactos comerciales, historial de reuniones, acuerdos y próximas acciones.',
    filename: 'seguimiento-clientes-webgae.md',
    content: `# Hoja de seguimiento de clientes y oportunidades

| Empresa / Contacto | Sector | Estado | Último contacto | Acuerdo / Nota breve | Próxima acción y fecha |
|---|---|---|---|---|---|
| Restaurante Brasa Oliva | Hostelería | Propuesta enviada | 12/05/2026 | Carta HTML + reservas (1.750 €) | Seguimiento amable 15/05 |
| Clínica Alborada | Salud | En mantenimiento | 01/05/2026 | Plan Profesional 95 €/mes | Revisión trimestral 01/08 |
| Reformas Norte | Servicios | Primer contacto | 18/05/2026 | Detectado fallo móvil en formulario | Esperar respuesta 22/05 |

Consejo: actualiza esta tabla durante 15 minutos cada viernes para no perder oportunidades.`
  }
];
