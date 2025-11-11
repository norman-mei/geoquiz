import type { QuestionSet } from './data/questionSets';

export type GameMode = 'stopwatch' | 'countdown' | 'practice';
export type OrderStrategy = 'random' | 'alphabetical' | 'region';
export type MapStyle = 'standard' | 'satellite';
export type BackgroundTheme = 'aurora' | 'midnight' | 'sunset';

export type GameSettings = {
  gameMode: GameMode;
  countdownDuration: number;
  orderStrategy: OrderStrategy;
  mistakesAllowed: number;
  showHints: boolean;
  markMissed: boolean;
  questionSet: QuestionSet;
  mapStyle: MapStyle;
  backgroundTheme: BackgroundTheme;
  reduceMotion: boolean;
  highContrast: boolean;
};

export const defaultSettings: GameSettings = {
  gameMode: 'countdown',
  countdownDuration: 60,
  orderStrategy: 'random',
  mistakesAllowed: 3,
  showHints: true,
  markMissed: true,
  questionSet: 'states',
  mapStyle: 'satellite',
  backgroundTheme: 'aurora',
  reduceMotion: false,
  highContrast: false,
};

export const themeClasses: Record<BackgroundTheme, string> = {
  aurora: 'from-slate-950 via-blue-950 to-emerald-900',
  midnight: 'from-zinc-950 via-slate-900 to-zinc-950',
  sunset: 'from-rose-950 via-fuchsia-900 to-indigo-900',
};
