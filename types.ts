/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface SentencePair {
  id: number;
  spanish: string;
  armenian: string;
  verbs: { spanish: string; infinitive: string; armenian: string; role: string }[];
  vocabulary: { es: string; hy: string }[];
}

export interface QuizQuestion {
  id: number;
  questionEs: string;
  questionHy: string;
  options: { textEs: string; textHy: string; isCorrect: boolean }[];
  explanationEs: string;
  explanationHy: string;
}

export interface GrammarQuestion {
  id: number;
  sentenceEs: string; // e.g., "Yo ______ en una ciudad bonita (vivir)."
  translationHy: string; // e.g., "Ես ապրում եմ գեղեցիկ քաղաքում։"
  options: string[]; // e.g., ["vivo", "vives", "vive", "vivimos"]
  correctAnswer: string; // "vivo"
  verb: string; // "vivir"
  subject: string; // "Yo (Ես)"
  explanation: string; // "Present tense of VIVIR for 'Yo' is VIVO."
}

export interface Player {
  id: 1 | 2;
  name: string;
  color: string;
  position: number;
}
