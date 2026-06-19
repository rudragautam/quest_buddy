export interface GameState {
  xp: number;
  level: number;
  correctAnswers: number;
  wrongAnswers: number;
  streak: number;
}

export interface QuizResult {
  totalQuestions: number;
  correctAnswers: number;
  wrongAnswers: number;
  xpEarned: number;
  accuracy: number;
}