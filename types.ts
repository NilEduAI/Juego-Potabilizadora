import { Vector3 } from 'three';

export enum InteractionType {
  BUTTON = 'BUTTON',
  SLIDER = 'SLIDER',
  TOGGLE = 'TOGGLE',
  WAIT = 'WAIT',
  QUIZ = 'QUIZ'
}

export interface QuizOption {
  id: string;
  text: string;
  isCorrect: boolean;
  feedback: string;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: QuizOption[];
}

export interface EducationalCard {
  title: string;
  description: string;
  pros: string;
  cons: string;
}

export interface StageConfig {
  id: number;
  title: string;
  shortDescription: string;
  technicalName: string;
  position: [number, number, number];
  color: string;
  interactionType: InteractionType;
  interactionLabel: string;
  educationalContent?: EducationalCard[];
  // Updated to support multiple questions
  quizData?: QuizQuestion[]; 
}

export interface GameState {
  currentStageIndex: number;
  isMoving: boolean;
  isInteractionComplete: boolean;
  aiExplanation: string | null;
  isLoadingAi: boolean;
  completed: boolean;
  isPanelOpen: boolean;
}
