export type CoursePhase =
  | 'Fundamentos'
  | 'Captación y ventas'
  | 'Ejecución y entrega'
  | 'Negocio y crecimiento';

export type LessonBlock =
  | { type: 'heading'; text: string }
  | { type: 'paragraph'; text: string }
  | { type: 'list'; title?: string; items: string[] }
  | { type: 'example'; title: string; business: string; text: string }
  | { type: 'table'; caption?: string; headers: string[]; rows: string[][] }
  | {
      type: 'dialogue';
      title: string;
      context?: string;
      turns: { speaker: 'Freelance' | 'Cliente'; text: string }[];
    }
  | { type: 'template'; title: string; note?: string; content: string }
  | { type: 'checklist'; title: string; items: string[] }
  | { type: 'notice'; tone: 'info' | 'caution'; title: string; text: string }
  | {
      type: 'links';
      title: string;
      items: { label: string; url: string; description: string }[];
    };

export interface Lesson {
  slug: string;
  order: number;
  title: string;
  summary: string;
  duration: string;
  blocks: LessonBlock[];
  exercise: {
    title: string;
    instructions: string;
    deliverable: string;
  };
}

export interface Module {
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  phase: CoursePhase;
  description: string;
  objectives: string[];
  estimatedTime: string;
  level: 'Inicial' | 'Intermedio' | 'Avanzado';
  lessons: Lesson[];
}

export interface ResourceTemplate {
  id: string;
  title: string;
  category: string;
  format: string;
  description: string;
  legalNotice?: string;
  filename: string;
  content: string;
}

export interface FinalProjectStage {
  id: string;
  number: string;
  title: string;
  objective: string;
  guidance: string[];
  exampleSnippet: string;
  promptQuestion: string;
  checkpoint: string;
}

export interface RubricCriterion {
  id: string;
  area: string;
  weight: number;
  levels: {
    label: string;
    points: number;
    description: string;
  }[];
}
