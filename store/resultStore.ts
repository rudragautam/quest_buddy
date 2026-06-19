import { create } from "zustand";

interface ResultStore {
  totalQuestions: number;
  correctAnswers: number;
  wrongAnswers: number;
  xpEarned: number;
  accuracy: number;

  setResult: (
    totalQuestions: number,
    correctAnswers: number,
    wrongAnswers: number,
    xpEarned: number
  ) => void;

  resetResult: () => void;
}

export const useResultStore =
  create<ResultStore>((set) => ({
    totalQuestions: 0,
    correctAnswers: 0,
    wrongAnswers: 0,
    xpEarned: 0,
    accuracy: 0,

    setResult: (
      totalQuestions,
      correctAnswers,
      wrongAnswers,
      xpEarned
    ) =>
      set({
        totalQuestions,
        correctAnswers,
        wrongAnswers,
        xpEarned,
        accuracy: Math.round(
          (correctAnswers / totalQuestions) * 100
        ),
      }),

    resetResult: () =>
      set({
        totalQuestions: 0,
        correctAnswers: 0,
        wrongAnswers: 0,
        xpEarned: 0,
        accuracy: 0,
      }),
  }));