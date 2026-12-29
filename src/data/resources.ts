import type { ResourceTemplate } from '../lib/types';
import { ADMIN_KIT_RESOURCES } from './admin-resources';

const BASE_RESOURCE_TEMPLATES: ResourceTemplate[] = [
  {
    id: 'briefing-inicial',
    title: 'Briefing inicial de cliente',
    category: 'Gestión',
    format: 'TXT / MD editable',
    description: 'Cuestionario práctico para recoger objetivos, público, materiales, referencias y alcance antes de empezar a diseñar.',
    filename: 'briefing-inicial-cliente-webgae.md',
    content: `# Briefing inicial de proyecto web

Fecha: [DD/MM/AAAA]
Cliente / Empresa: [Nombre comercial]
Persona de contacto: [Nombre, email y teléfono]

## 1. Sobre el negocio
- ¿A qué se dedica vuestra empresa y qué servicios o productos dejáis más margen?
- ¿En qué ciudad o zona atendéis?
- ¿Por qué suelen elegiros vuestros clientes frente a otras opciones?

## 2. Objetivo principal de la nueva web
Marca la prioridad número 1:
[ ] Recibir llamadas o solicitudes de presupuesto
[ ] Conseguir reservas o citas previas
[ ] Vender productos o bonos online
[ ] Presentar la marca con mayor confianza y claridad

## 3. Público objetivo
- ¿Quién visita normalmente vuestra web?
- ¿Qué dudas frecuentes os plantean antes de contratar?

## 4. Estructura deseada
Páginas previstas: Inicio / Servicios / Nosotros / Preguntas frecuentes / Contacto / Blog / [otras]

## 5. Referencias e identidad
- 2 o 3 webs que os gustan y qué valoráis de cada una:
- ¿Disponéis ya de logotipo, colores y tipografías? [Sí / No / En revisión]

## 6. Materiales y accesos
- Textos preparados: [Sí / No / Necesitamos ayuda]
- Fotografías reales del negocio: [Sí / No]
- Dominio actual y proveedor de hosting: [Especificar]
- Fecha ideal de lanzamiento (y motivo si existe evento o campaña):`
  },
  {
    id: 'propuesta-comercial',
    title: 'Propuesta comercial editable',
    category: 'Ventas',
    format: 'TXT / MD editable',
    description: 'Estructura completa lista para personalizar objetivos, solución, alcance, exclusiones, plazos e inversión.',
    filename: 'propuesta-comercial-webgae.md',
    content: `# Propuesta comercial — [Nombre del cliente]

Preparada por: [Tu nombre / Estudio]
Correo y web: [tu@dominio.es] · [tudominio.es]
Fecha: [DD/MM/AAAA] · Validez de la oferta: 30 días naturales

## 1. Objetivos del proyecto
Tras nuestra reunión del [fecha], el objetivo principal es [objetivo concreto del negocio: aumentar solicitudes de cita, mejorar velocidad móvil, renovar imagen, etc.].

## 2. Solución propuesta
Diseño y desarrollo de una web en [Astro / WordPress] adaptada a móvil, clara y orientada a facilitar el contacto:
- Página de inicio con propuesta clara y llamada a la acción visible
- Página de servicios o carta/tratamientos
- Sección de confianza (equipo, metodología o casos)
- Contacto con formulario validado y mapa
- Estructura preparada para páginas legales aportadas por el cliente

## 3. Qué incluye
- Diseño responsive (móvil, tableta y escritorio)
- Optimización de imágenes y rendimiento básico
- SEO técnico on-page inicial (títulos, descripciones, encabezados)
- 2 rondas de revisiones agrupadas por correo
- Publicación en el dominio del cliente y sesión de formación de 45 min

## 4. Qué NO incluye
- Redacción comercial completa desde cero (salvo contratación aparte)
- Fotografía presencial o compra de licencias externas de pago
- Funcionalidades añadidas tras la aprobación del alcance

## 5. Plazo estimado
[4 a 5 semanas] contadas desde la recepción de todos los materiales y la confirmación del anticipo.

## 6. Inversión y forma de pago
Total base imponible: [1.650 €] (+ impuestos aplicables según normativa)
- 40 % al aprobar e iniciar el proyecto ([660 €])
- 30 % al validar el diseño ([495 €])
- 30 % antes de la publicación definitiva ([495 €])

## 7. Aceptación
Para comenzar, responde confirmando esta propuesta y te enviaré el documento de inicio junto con la factura del primer hito.`
  },
  {
    id: 'presupuesto-web',
    title: 'Presupuesto web desglosado',
    category: 'Precios',
    format: 'TXT / MD editable',
    description: 'Plantilla tabular con partidas, horas estimadas, tarifa, costes directos y margen de imprevistos.',
    filename: 'presupuesto-web-desglosado-webgae.md',
    content: `# Presupuesto web orientativo

Número de presupuesto: [PRES-2026-001]
Cliente: [Nombre o razón social]
Fecha: [DD/MM/AAAA] · Válido hasta: [DD/MM/AAAA]

| Partida | Descripción breve | Horas est. | Importe base |
|---|---|---:|---:|
| 1. Planificación | Briefing, arquitectura de páginas y mapa de contenidos | 4 h | 180 € |
| 2. Diseño UI | Propuesta visual de portada y plantilla interior en móvil y escritorio | 10 h | 450 € |
| 3. Desarrollo | Maquetación responsive en Astro/WordPress e integración de formulario | 14 h | 630 € |
| 4. Pruebas y SEO | Comprobación responsive, velocidad, accesibilidad básica y metadatos | 4 h | 180 € |
| 5. Revisiones | Hasta 2 rondas agrupadas de ajustes | 4 h | 180 € |
| 6. Publicación | Configuración de dominio/SSL, puesta en marcha y formación (45 min) | 2 h | 90 € |

Costes directos (licencias/recursos, si aplican): [0 €]
Margen de gestión e imprevistos (15 %): [256,50 €]

Subtotal base imponible orientativo: [1.966,50 € → redondeado 1.950 €]
Impuestos aplicables (IVA / retención si procede): [Calcular según caso]

Condiciones:
- Pago: 40 % inicio / 30 % diseño / 30 % antes de publicar.
- Este presupuesto no incluye IVA ni constituye una factura.
- Cambios fuera de alcance: [45 €/h + impuestos] previa aprobación escrita.`
  },
  {
    id: 'contrato-orientativo',
    title: 'Contrato orientativo de prestación de servicios',
    category: 'Legal',
    format: 'TXT / MD editable',
    description: 'Estructura educativa con cláusulas habituales de alcance, pagos, revisiones, propiedad intelectual y protección de datos.',
    legalNotice: 'Modelo estrictamente educativo. No constituye asesoramiento jurídico y requiere revisión y adaptación por un profesional legal antes de firmarlo en proyectos reales.',
    filename: 'modelo-contrato-servicios-web-educativo-webgae.md',
    content: `# MODELO EDUCATIVO — Contrato de prestación de servicios web

AVISO IMPORTANTE: Este documento es un ejemplo didáctico elaborado para Academia Webgae. NO es un contrato definitivo ni sustituye la revisión de un abogado o asesor profesional.

En [Ciudad], a [día] de [mes] de [año].

## Reunidos
- De una parte, [Nombre completo o razón social], con NIF [NIF] y domicilio en [Dirección], en adelante «el Profesional».
- De otra parte, [Nombre o razón social del cliente], con NIF/CIF [NIF/CIF] y domicilio en [Dirección], en adelante «el Cliente».

## Cláusulas orientativas

### 1. Objeto y alcance
El Profesional diseñará y desarrollará el sitio web descrito en la Propuesta Comercial aprobada (Anexo I), que forma parte inseparable de este acuerdo. Cualquier trabajo adicional se presupuestará por separado.

### 2. Plazos y entrega de materiales
El plazo orientativo de ejecución es de [X] semanas desde la recepción del anticipo y de la totalidad de textos, imágenes y accesos necesarios. Si la entrega de materiales se retrasa, los plazos se ajustarán en la misma proporción.

### 3. Precio y forma de pago
La contraprestación acordada es de [X.XXX €] (base imponible) más los impuestos que resulten aplicables conforme a la normativa vigente, abonada en los hitos indicados en el Anexo I.

### 4. Revisiones
Se incluyen [2] rondas agrupadas de modificaciones menores. Las rondas adicionales o cambios sobre fases ya aprobadas se facturarán aparte previa conformidad escrita.

### 5. Propiedad intelectual y derechos de uso
Una vez abonado íntegramente el importe acordado, el Cliente obtiene los derechos de uso y explotación sobre el diseño y desarrollo final entregado para su sitio web, respetando las licencias de software, tipografías o recursos de terceros utilizados. El Cliente declara disponer de los derechos de uso sobre todo material (fotos, textos, logotipos) que entregue.

### 6. Protección de datos y confidencialidad
Ambas partes se comprometen a mantener la confidencialidad de la información técnica y comercial compartida. El Cliente es responsable de contar con los textos legales aplicables a su sitio web (aviso legal, privacidad, cookies) revisados por su asesoría. Si el Profesional tratara datos personales por cuenta del Cliente, se valorará la suscripción del correspondiente acuerdo de encargo de tratamiento conforme al RGPD.

### 7. Garantía técnica y cancelación
Tras la publicación se ofrece soporte durante [30] días naturales para corregir errores técnicos atribuibles directamente al trabajo entregado. En caso de cancelación anticipada por cualquiera de las partes, se liquidarán las fases efectivamente ejecutadas hasta la fecha.

### 8. Legislación aplicable
Este acuerdo se regirá por la normativa española vigente.

Firma del Profesional: ___________________
Firma del Cliente: _______________________`
  },
  {
    id: 'calendario-proyecto',
    title: 'Calendario y cronograma de proyecto',
    category: 'Gestión',
    format: 'TXT / MD editable',
    description: 'Planificación semanal de ejemplo para un proyecto de 5 semanas con hitos y fechas de validación.',
    filename: 'calendario-proyecto-web-webgae.md',
    content: `# Calendario orientativo de proyecto web (5 semanas)

Proyecto: [Nombre del cliente]
Fecha de inicio confirmada: [Fecha tras recibir anticipo y materiales]

## Semana 1 — Descubrimiento y materiales
- Lunes: Reunión de arranque (30 min) y envío de carpeta compartida
- Martes – Miércoles: Recepción de logotipo, fotos y textos finales
- Jueves – Viernes: Arquitectura de páginas y esquema de portada (Hito 1)

## Semana 2 — Diseño visual
- Lunes – Miércoles: Propuesta de diseño en escritorio y móvil
- Jueves: Presentación de diseño en vídeo breve o reunión
- Viernes: Inicio de Revisión 1 del cliente (máx. 5 días laborables)

## Semana 3 — Desarrollo
- Lunes: Incorporación de ajustes de la Revisión 1
- Martes – Viernes: Maquetación completa, formulario, animaciones sutiles y optimización de imágenes

## Semana 4 — Pruebas y validación final
- Lunes – Martes: Pruebas responsive, navegadores, accesibilidad básica y SEO técnico
- Miércoles: Envío de enlace privado de pruebas (Revisión 2)
- Jueves – Viernes: Correcciones finales y confirmación de pago de cierre

## Semana 5 — Publicación y cierre
- Martes por la mañana: Copia previa, configuración DNS/SSL y publicación
- Miércoles: Verificación real de formulario y redirecciones
- Jueves: Sesión de formación grabada (45 min) y entrega documental`
  },
  {
    id: 'checklist-pre-publicacion',
    title: 'Lista de comprobación antes de publicar una web',
    category: 'Entrega',
    format: 'TXT / MD editable',
    description: 'Checklist técnica, funcional, responsive, SEO y legal para no olvidar ningún detalle el día del lanzamiento.',
    filename: 'checklist-pre-publicacion-webgae.md',
    content: `# Lista de comprobación antes de publicar

Proyecto: [Nombre] · Dominio: [https://...] · Fecha: [DD/MM/AAAA]

## Contenidos y calidad
[ ] Sin textos provisionales («Lorem ipsum»), erratas ni imágenes borrosas
[ ] Teléfonos, horarios, dirección y correo verificados por el cliente
[ ] Todos los enlaces del menú, botones y pie probados uno por uno
[ ] Página 404 personalizada y funcional

## Diseño responsive y usabilidad
[ ] Comprobada en móvil (360–390 px), tableta (768 px) y escritorio (1440 px)
[ ] Sin scroll horizontal accidental
[ ] Menú móvil abre y cierra correctamente
[ ] Botones y enlaces cómodos de pulsar en táctil

## Formularios y funcionalidad
[ ] Envío real probado y recibido en la bandeja correcta del cliente
[ ] Mensajes de error y confirmación claros en español
[ ] Protección básica antispam activa
[ ] Casilla de privacidad sin premarcar y enlace a política de privacidad

## SEO, rendimiento y accesibilidad
[ ] Un único H1 claro y jerarquía de encabezados ordenada
[ ] <title> y meta description únicos por página + OpenGraph básico
[ ] Favicon SVG/ICO configurado
[ ] Imágenes comprimidas y con atributo alt descriptivo
[ ] Etiqueta noindex eliminada en producción

## Dominio, seguridad y copias
[ ] Certificado SSL activo y redirección 301 http -> https
[ ] Copia de seguridad guardada de la web anterior y de la nueva versión
[ ] Registros MX de correo intactos antes y después del cambio DNS`
  },
  {
    id: 'documento-entrega',
    title: 'Documento de entrega al cliente',
    category: 'Entrega',
    format: 'TXT / MD editable',
    description: 'Guía clara de traspaso con resumen técnico, ubicación de accesos, garantía y formación.',
    filename: 'documento-entrega-cliente-webgae.md',
    content: `# Documento de entrega final — [Nombre del cliente]

Fecha de publicación: [DD/MM/AAAA]
URL oficial: [https://dominio.es]
Responsable técnico: [Tu nombre / Estudio]

## 1. Resumen del proyecto entregado
- Páginas publicadas: [Inicio, Servicios, Nosotros, FAQ, Contacto]
- Tecnología utilizada: [Astro / WordPress]
- Entregables incluidos: diseño responsive, formulario configurado, SEO técnico básico y sesión de formación.

## 2. Dónde se gestiona cada servicio
- Registrador del dominio: [Proveedor] (Titular: Cliente)
- Alojamiento / Hosting: [Proveedor] (Titular: Cliente)
- Correo electrónico corporativo: [Proveedor]
- Gestión de credenciales: entregadas por gestor seguro / enlace cifrado independiente.

## 3. Guía rápida de tareas habituales
- Cómo modificar un texto o imagen: [Pasos concretos o enlace al vídeo de formación]
- Qué hacer antes de subir una imagen: redimensionar (máx. 1600 px) y comprimir (< 250 KB)
- Cómo comprobar el formulario de contacto: realizar un envío de prueba al mes

## 4. Garantía técnica post-lanzamiento
Se incluyen [30] días naturales desde la fecha de publicación para corregir errores técnicos atribuibles al desarrollo entregado. No incluye cambios de diseño, nuevas secciones ni incidencias ajenas (caídas de proveedor externo o modificaciones realizadas por terceros).

## 5. Mantenimiento opcional
Adjuntamos las opciones mensuales de mantenimiento para delegar actualizaciones, copias, seguridad y pequeños cambios.`
  },
  {
    id: 'plan-mantenimiento',
    title: 'Plan de mantenimiento mensual',
    category: 'Mantenimiento',
    format: 'TXT / MD editable',
    description: 'Hoja comercial con tres niveles escalonados de servicio para convertir entregas en ingresos recurrentes.',
    filename: 'plan-mantenimiento-mensual-webgae.md',
    content: `# Planes de mantenimiento y cuidado web

Mantener una web actualizada, rápida y con copias externas evita sustos y alarga su vida útil.

| Servicio incluido | Plan Esencial (55 €/mes*) | Plan Profesional (95 €/mes*) | Plan Prioritario (175 €/mes*) |
|---|---|---|---|
| Monitorización de disponibilidad y SSL | Sí | Sí | Sí |
| Copias de seguridad externas | Semanales | Diarias | Diarias + prueba trimestral |
| Actualizaciones técnicas controladas | Mensuales | Quincenales | Quincenales / urgentes |
| Revisión real de formularios | Mensual | Mensual | Quincenal |
| Revisión de seguridad y accesos | Básica | Completa | Avanzada |
| Bolsa mensual de cambios (no acumulable) | — | Hasta 1 h | Hasta 2,5 h |
| Plazo de respuesta en horario laborable | 48 h | 24 h | 8 h |

*Importes orientativos (base imponible, antes de impuestos). Sin permanencia obligatoria: puedes cancelar con 15 días de preaviso antes del siguiente periodo.`
  },
  {
    id: 'informe-auditoria',
    title: 'Informe de auditoría web',
    category: 'Captación',
    format: 'TXT / MD editable',
    description: 'Ficha breve para enviar a un cliente potencial con hallazgos concretos, impacto y recomendaciones priorizadas.',
    filename: 'informe-auditoria-web-webgae.md',
    content: `# Revisión rápida de sitio web — [Nombre de la empresa]

URL analizada: [https://...]
Fecha: [DD/MM/AAAA] · Elaborado por: [Tu nombre]

## 1. Puntos fuertes actuales
- [Qué ya funciona bien: p. ej., buena reputación en Google Maps, fotos reales del equipo]

## 2. Tres oportunidades claras de mejora
1. **Experiencia en móvil**: [Hallazgo concreto + cómo afecta al usuario]
   - Recomendación: [Solución sencilla]
2. **Velocidad y claridad de contacto**: [Hallazgo concreto]
   - Recomendación: [Solución sencilla]
3. **Confianza y SEO básico**: [Hallazgo concreto]
   - Recomendación: [Solución sencilla]

## 3. Prioridad sugerida
Si solo pudierais hacer una mejora este mes, recomendaría empezar por [prioridad nº 1] porque [motivo práctico].

¿Te resultaría útil comentarlo en una llamada breve de 15 minutos sin compromiso?`
  },
  {
    id: 'cuestionario-satisfaccion',
    title: 'Cuestionario de satisfacción del cliente',
    category: 'Postventa',
    format: 'TXT / MD editable',
    description: 'Cinco preguntas sencillas para recoger feedback real, mejorar tu proceso y solicitar testimonios honestos.',
    filename: 'cuestionario-satisfaccion-cliente-webgae.md',
    content: `# Cuestionario breve de cierre — [Nombre del proyecto]

Gracias por confiar en mí para vuestra nueva web. Responder te llevará menos de 2 minutos y me ayuda a seguir mejorando.

1. Del 1 al 5, ¿cómo valorarías la claridad de la comunicación y el cumplimiento de plazos?
2. ¿Qué es lo que más te ha gustado de cómo hemos trabajado juntos?
3. ¿Hay algún paso que podría haber hecho más sencillo o más claro?
4. ¿Cómo valorarías el resultado final de la nueva web en relación con el objetivo inicial?
5. (Opcional) Si te apetece, ¿puedes dejar en dos líneas tu experiencia para incluirla como reseña pública?

¿Autorizas a mostrar tu web y/o tu reseña en mi portfolio profesional? [Sí / Solo la web / Prefiero que no]`
  }
];

export const RESOURCE_TEMPLATES: ResourceTemplate[] = [
  ...BASE_RESOURCE_TEMPLATES,
  ...ADMIN_KIT_RESOURCES,
];
