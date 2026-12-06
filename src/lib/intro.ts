export const INTRO_STORAGE_KEY = 'intro-played';
export const INTRO_DONE_EVENT = 'portfolio:intro-done';

// Intro hanya sekali per sesi dan tidak pernah di reduced motion.
export function shouldPlayIntro(stored: string | null, reducedMotion: boolean): boolean {
  return !reducedMotion && stored === null;
}

// Pecah per karakter; spasi jadi NBSP agar tidak runtuh di inline-block.
export function splitChars(text: string): string[] {
  return Array.from(text, char => (char === ' ' ? '\u00a0' : char));
}
