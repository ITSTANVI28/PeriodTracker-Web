export type Lang = 'en' | 'hi' | 'mr';
export type ThemeMode = 'light' | 'dark';

export type ScreenPreviewId = 'home' | 'calendar' | 'pcod' | 'wellness' | 'sync';

export interface CycleCalcResult {
  nextDate: string;
  ovulationDate: string;
  fertileStart: string;
  fertileEnd: string;
  daysRemaining: number;
  currentPhase: string;
}
