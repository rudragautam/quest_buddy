"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import { questions } from "../../data/questions";

import { getXp, saveLevel, saveXp } from "../../lib/storage";

import { useGameStore } from "../../store/gameStore";
import { useResultStore } from "../../store/resultStore";

import FoxAvatar from "../../components/common/FoxAvatar";
import ProgressBar from "../../components/quiz/ProgressBar";
import QuestionCard from "../../components/quiz/QuestionCard";
import AnswerOption from "../../components/quiz/AnswerOption";

export default function QuizPage() {
  const router = useRouter();

  const { xp, level, setXp, addXp } = useGameStore();

  const { setResult } = useResultStore();

  const [currentIndex, setCurrentIndex] = useState(0);

  const [selectedAnswer, setSelectedAnswer] = useState("");

  const [showResult, setShowResult] = useState(false);

  const [correctAnswers, setCorrectAnswers] = useState(0);

  const [wrongAnswers, setWrongAnswers] = useState(0);

  const [earnedXp, setEarnedXp] = useState(0);

  useEffect(() => {
    const savedXp = getXp();

    setXp(savedXp);
  }, [setXp]);

  useEffect(() => {
    saveXp(xp);
    saveLevel(level);
  }, [xp, level]);

  const currentQuestion = questions[currentIndex];

  const isCorrect = selectedAnswer === currentQuestion.answer;

  const progress = ((currentIndex + 1) / questions.length) * 100;

  const handleContinue = () => {
    if (!selectedAnswer) return;

    if (!showResult) {
      if (isCorrect) {
        addXp(10);

        setCorrectAnswers((prev) => prev + 1);

        setEarnedXp((prev) => prev + 10);
      } else {
        setWrongAnswers((prev) => prev + 1);
      }

      setShowResult(true);

      return;
    }

    if (currentIndex === questions.length - 1) {
      const finalCorrect = correctAnswers + (isCorrect ? 1 : 0);

      const finalWrong = wrongAnswers + (isCorrect ? 0 : 1);

      const finalXp = earnedXp + (isCorrect ? 10 : 0);

      setResult(questions.length, finalCorrect, finalWrong, finalXp);

      router.push("/level-complete");

      return;
    }

    setCurrentIndex((prev) => prev + 1);

    setSelectedAnswer("");

    setShowResult(false);
  };

  return (
    <main className="min-h-screen bg-black text-white">
      <div className="mx-auto flex min-h-screen w-full max-w-[430px] flex-col px-6 py-8">
        {/* Header */}

        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm text-gray-500">
              Question {currentIndex + 1} of {questions.length}
            </div>

            <div className="mt-1 text-xl font-bold">
              {currentQuestion.category}
            </div>
          </div>

          <div className="flex gap-2">
            <div className="rounded-2xl bg-[#111111] px-4 py-2">
              <span className="font-bold text-[#38BDF8]">L{level}</span>
            </div>

            <div className="rounded-2xl bg-[#111111] px-4 py-2">
              <span className="font-bold text-[#FF9933]">XP {xp}</span>
            </div>
          </div>
        </div>

        <ProgressBar progress={progress} />

        <div className="mt-10">
          <FoxAvatar />
        </div>

        <QuestionCard title={currentQuestion.question} />

        <div className="mt-8 space-y-4">
          {currentQuestion.options.map((option) => {
            const isSelected = selectedAnswer === option;

            let optionClass = "border-white/10 bg-[#111111]";

            if (showResult) {
              if (option === currentQuestion.answer) {
                optionClass = "border-green-500 bg-green-500/10 text-green-400";
              } else if (option === selectedAnswer) {
                optionClass = "border-red-500 bg-red-500/10 text-red-400";
              }
            } else if (isSelected) {
              optionClass = "border-[#38BDF8] bg-[#38BDF8]/10 text-[#38BDF8]";
            }

            return (
              <AnswerOption
                key={option}
                text={option}
                disabled={showResult}
                onClick={() => setSelectedAnswer(option)}
                className={optionClass}
              />
            );
          })}
        </div>

        {showResult && (
          <div
            className={`mt-6 rounded-2xl p-4 text-center font-bold ${
              isCorrect
                ? "bg-green-500/10 text-green-400"
                : "bg-red-500/10 text-red-400"
            }`}
          >
            {isCorrect
              ? "🎉 Correct! +10 XP"
              : `❌ Wrong! Correct Answer: ${currentQuestion.answer}`}
          </div>
        )}

        <div className="mt-auto pt-8">
          <button
            onClick={handleContinue}
            disabled={!selectedAnswer}
            className="h-14 w-full rounded-2xl bg-[#FF9933] font-bold text-black disabled:opacity-40"
          >
            {showResult
              ? currentIndex === questions.length - 1
                ? "Finish Level"
                : "Next Question"
              : "Continue"}
          </button>
        </div>
      </div>
    </main>
  );
}
