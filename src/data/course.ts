import type { CoursePhase, Lesson, Module } from '../lib/types';
import { module01 } from './modules/m01-empezar';
import { module02 } from './modules/m02-marca-portfolio';
import { module03 } from './modules/m03-captacion';
import { module04 } from './modules/m04-ventas-propuestas';
import { module05 } from './modules/m05-presupuestos-precios';
import { module06 } from './modules/m06-gestion-proyectos';
import { module07 } from './modules/m07-desarrollo-entrega';
import { module08 } from './modules/m08-revisiones-clientes';
import { module09 } from './modules/m09-mantenimiento';
import { module10 } from './modules/m10-legal-fiscal';
import { module11 } from './modules/m11-crecer-negocio';
import { module12 } from './modules/m12-administrar-negocio';

export const COURSE_INFO = {
  brand: 'Academia Webgae',
  providerUrl: 'https://webgae.com',
  title: 'Cómo trabajar como diseñador y desarrollador web freelance',
  shortTitle: 'Desarrollador Web Freelance',
  subtitle:
    'Una formación práctica de Webgae.com para transformar tus conocimientos de diseño y desarrollo web en un negocio digital organizado, honesto y rentable.',
  audience: 'Principiantes y profesionales web por cuenta propia',
  language: 'Español (España)',
  versionLabel: 'Curso completo · 100 % práctico',
};

export const COURSE_PHASES: CoursePhase[] = [
  'Fundamentos',
  'Captación y ventas',
  'Ejecución y entrega',
  'Negocio y crecimiento',
];

export const MODULES: Module[] = [
  module01,
  module02,
  module03,
  module04,
  module05,
  module06,
  module07,
  module08,
  module09,
  module10,
  module11,
  module12,
];

export const TOTAL_MODULES = MODULES.length;

export const TOTAL_LESSONS = MODULES.reduce(
  (sum, mod) => sum + mod.lessons.length,
  0
);

export function getLessonId(moduleSlug: string, lessonSlug: string): string {
  return `${moduleSlug}/${lessonSlug}`;
}

export function getAllLessonsFlat(): Array<{
  module: Module;
  lesson: Lesson;
  globalIndex: number;
}> {
  const flat: Array<{ module: Module; lesson: Lesson; globalIndex: number }> = [];
  let idx = 0;
  for (const mod of MODULES) {
    for (const lesson of mod.lessons) {
      flat.push({ module: mod, lesson, globalIndex: idx });
      idx += 1;
    }
  }
  return flat;
}

export function getAdjacentLessons(moduleSlug: string, lessonSlug: string) {
  const flat = getAllLessonsFlat();
  const currentIdx = flat.findIndex(
    (entry) => entry.module.slug === moduleSlug && entry.lesson.slug === lessonSlug
  );
  return {
    prev: currentIdx > 0 ? flat[currentIdx - 1] : null,
    next: currentIdx >= 0 && currentIdx < flat.length - 1 ? flat[currentIdx + 1] : null,
    globalIndex: currentIdx,
    total: flat.length,
  };
}
