export interface ExperimentSettings {
  fontFamily: string;
  fontSize: number;
  lineHeight: number;
  pageMargin: number;
  pageOrientation: 'landscape' | 'portrait';
  generationMode: 'single' | 'multiple';
  documentCount: number;
  fontWeight: string;
  targetChar: string;
  targetCount: number;
  lineCount: number;
  charsPerLine: number;
}

export interface TestText {
  content: string[][];
  targetChar: string;
  targetPositions: { row: number; col: number }[];
  totalChars: number;
}

export type ExperimentStatus = 'not_started' | 'ready' | 'running' | 'completed';

export interface ExperimentResult {
  correctClicks: number;
  incorrectClicks: number;
  totalTargets: number;
  accuracy: number;
  startTime: Date | null;
  endTime: Date | null;
  duration: number | null;
}
