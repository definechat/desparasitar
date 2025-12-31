
export interface QuizOption {
  id: string;
  label: string;
}

export interface QuizQuestion {
  id: number;
  text: string;
  subText?: string;
  options: QuizOption[];
  imagePrompt: string;
  placeholderImage: string;
}

export const QuizState = {
  START: 'START',
  QUESTIONS: 'QUESTIONS',
  LOADING: 'LOADING',
  RESULT: 'RESULT',
  SALES: 'SALES'
} as const;

export type QuizStateType = typeof QuizState[keyof typeof QuizState];
