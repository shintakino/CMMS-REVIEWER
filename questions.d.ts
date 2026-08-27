export interface CMMSQuestion {
  id: string;
  category: string;
  question: string;
  options: string[];
  correct: number;
  explanation: string;
  reference: string;
  quizIndex?: number;
  correctText?: string;
}

export const CMMS_CATEGORIES: Record<string, string>;
export const CMMS_QUESTION_BANK: CMMSQuestion[];
export function getRandomizedQuiz(count?: number, category?: string | null): CMMSQuestion[];
