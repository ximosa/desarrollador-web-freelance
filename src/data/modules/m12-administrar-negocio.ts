import type { Module } from '../../lib/types';
import { m12LessonsPartA } from './m12-admin-a';
import { m12LessonsPartB } from './m12-admin-b';

export const module12: Module = {
  slug: 'administrar-tu-negocio-freelance',
  number: '12',
  title: 'Administrar tu negocio freelance: gestión económica, fiscal, legal y profesional',
  shortTitle: 'Administración',
  phase: 'Negocio y crecimiento',
  description:
    'Guía práctica en profundidad para administrar tu actividad en España: control económico, facturación, fiscalidad orientativa con fuentes oficiales, contratos, protección de datos (RGPD/AEPD), propiedad intelectual y gestión profesional de clientes.',
  objectives: [
    'Diferenciar facturación, ingresos, gastos, beneficio, liquidez y punto de equilibrio.',
    'Emitir, numerar, rectificar y archivar facturas educativas conforme a criterios españoles.',
    'Comprender los conceptos fiscales y de cotización en España consultando fuentes oficiales (AEAT y Seguridad Social).',
    'Proteger tus proyectos con contratos claros, buenas prácticas de RGPD/LOPDGDD y control de licencias.'
  ],
  estimatedTime: '4 h 55 min',
  level: 'Avanzado',
  lessons: [...m12LessonsPartA, ...m12LessonsPartB],
};
