import type { Chapter, GradeLevel } from '../types';
import { subjects } from './subjects';
// 5e
import { francais5e } from './subjects/francais-5e';
import { maths5e } from './subjects/maths-5e';
import { histoireGeo5e } from './subjects/histoire-geo-5e';
import { emc5e } from './subjects/emc-5e';
import { anglais5e } from './subjects/anglais-5e';
import { svt5e } from './subjects/svt-5e';
import { physiqueChimie5e } from './subjects/physique-chimie-5e';
import { technologie5e } from './subjects/technologie-5e';
import { espagnol5e } from './subjects/espagnol-5e';
import { latin5e } from './subjects/latin-5e';
// 4e
import { francais4e } from './subjects/francais-4e';
import { maths4e } from './subjects/maths-4e';
import { histoireGeo4e } from './subjects/histoire-geo-4e';
import { anglais4e } from './subjects/anglais-4e';
import { svt4e } from './subjects/svt-4e';
import { physiqueChimie4e } from './subjects/physique-chimie-4e';
import { emc4e } from './subjects/emc-4e';
import { technologie4e } from './subjects/technologie-4e';
import { espagnol4e } from './subjects/espagnol-4e';
import { latin4e } from './subjects/latin-4e';
// 3e
import { francais3e } from './subjects/francais-3e';
import { maths3e } from './subjects/maths-3e';
import { histoireGeo3e } from './subjects/histoire-geo-3e';
import { anglais3e } from './subjects/anglais-3e';
import { svt3e } from './subjects/svt-3e';
import { physiqueChimie3e } from './subjects/physique-chimie-3e';
import { emc3e } from './subjects/emc-3e';
import { technologie3e } from './subjects/technologie-3e';
import { espagnol3e } from './subjects/espagnol-3e';
import { latin3e } from './subjects/latin-3e';

const allChapters: Chapter[] = [
  // 5e
  ...francais5e,
  ...maths5e,
  ...histoireGeo5e,
  ...emc5e,
  ...anglais5e,
  ...svt5e,
  ...physiqueChimie5e,
  ...technologie5e,
  ...espagnol5e,
  ...latin5e,
  // 4e
  ...francais4e,
  ...maths4e,
  ...histoireGeo4e,
  ...anglais4e,
  ...svt4e,
  ...physiqueChimie4e,
  ...emc4e,
  ...technologie4e,
  ...espagnol4e,
  ...latin4e,
  // 3e
  ...francais3e,
  ...maths3e,
  ...histoireGeo3e,
  ...anglais3e,
  ...svt3e,
  ...physiqueChimie3e,
  ...emc3e,
  ...technologie3e,
  ...espagnol3e,
  ...latin3e,
];

export function getChapters(subjectId: string, grade: GradeLevel): Chapter[] {
  return allChapters
    .filter(ch => ch.subjectId === subjectId && ch.grade === grade)
    .sort((a, b) => a.order - b.order);
}

export function getChapter(chapterId: string): Chapter | undefined {
  return allChapters.find(ch => ch.id === chapterId);
}

export function getAllChaptersForGrade(grade: GradeLevel): Chapter[] {
  return allChapters.filter(ch => ch.grade === grade);
}

export { subjects };
