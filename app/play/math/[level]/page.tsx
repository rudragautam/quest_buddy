"use client";

import { useEffect, useMemo, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { X } from "lucide-react";

import { useGameStore } from "@/store/gameStore";
import { useResultStore } from "@/store/resultStore";
import { useWorldStore } from "@/store/worldStore";
import { useCoinStore } from "@/store/coinStore";

import { mathLevels } from "@/data/levels/math";
import { getMathBoss, isBossLevel } from "@/data/worlds/mathBosses";

import { getXp, saveLevel, saveXp } from "@/lib/storage";

import FoxAvatar from "@/components/common/FoxAvatar";
import QuestionCard from "@/components/quiz/QuestionCard";
import ProgressBar from "@/components/quiz/ProgressBar";
import AnswerOption from "@/components/quiz/AnswerOption";

import LevelUpModal from "@/components/reward/LevelUpModal";
import XpGainAnimation from "@/components/reward/XpGainAnimation";

import BossIntroCard from "@/components/boss/BossIntroCard";
import ExitLevelModal from "@/components/common/ExitLevelModal";

export default function LevelPage() {
  const router = useRouter();
  const params = useParams();

  const level = Number(params.level ?? 1);

  const {
    xp,
    level: playerLevel,
    levelUp,
    lastLevelReached,
    closeLevelUpModal,
    setXp,
    addXp,
  } = useGameStore();

  const { setResult } = useResultStore();

  const { unlockedLevel, unlockLevel, setStars } = useWorldStore();

  const { addCoins } = useCoinStore();

  const [quizStarted, setQuizStarted] = useState(false);

  const [currentIndex, setCurrentIndex] = useState(0);

  const [selectedAnswer, setSelectedAnswer] = useState("");

  const [showResult, setShowResult] = useState(false);

  const [correctAnswers, setCorrectAnswers] = useState(0);

  const [wrongAnswers, setWrongAnswers] = useState(0);

  const [earnedXp, setEarnedXp] = useState(0);

  const [showXpAnimation, setShowXpAnimation] = useState(false);

  const [showExitModal, setShowExitModal] = useState(false);

  const boss = getMathBoss(level);

  const bossLevel = isBossLevel(level);

  const questions = useMemo(() => {
    const directLevel = mathLevels[level as keyof typeof mathLevels];

    if (directLevel) {
      return directLevel;
    }

    const fallbackLevel = (((level - 1) % 3) + 1) as keyof typeof mathLevels;

    return mathLevels[fallbackLevel];
  }, [level]);

  useEffect(() => {
    const savedXp = getXp();

    setXp(savedXp);
  }, [setXp]);

  useEffect(() => {
    saveXp(xp);
    saveLevel(playerLevel);
  }, [xp, playerLevel]);

  useEffect(() => {
    if (!showXpAnimation) return;

    const timer = setTimeout(() => {
      setShowXpAnimation(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, [showXpAnimation]);

  if (!questions) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-black text-white">
        Invalid Level
      </main>
    );
  }

  if (!quizStarted) {
    return (
      <main className="min-h-screen bg-black text-white">
        <div className="mx-auto flex min-h-screen w-full max-w-[430px] flex-col px-6 py-8">
          <div className="mt-10">
            <div className="text-5xl">{boss?.emoji ?? "🦊"}</div>

            <h1 className="mt-4 text-4xl font-black">Level {level}</h1>

            <p className="mt-3 text-gray-400">{questions.length} Questions</p>
          </div>

          {bossLevel && boss ? (
            <div className="mt-8">
              <BossIntroCard boss={boss} />
            </div>
          ) : (
            <div className="mt-8 rounded-3xl border border-white/10 bg-[#111111] p-6">
              <div className="text-[#38BDF8]">Wise Fox Challenge</div>

              <div className="mt-2 text-2xl font-bold">Ready to begin?</div>

              <div className="mt-4 space-y-2 text-sm text-gray-400">
                <p>🏆 Complete level to unlock the next one</p>
                <p>⚡ Earn XP for every correct answer</p>
                <p>🎯 Accuracy affects your performance</p>
              </div>
            </div>
          )}

          <div className="mt-6 rounded-3xl border border-[#FF9933]/20 bg-[#111111] p-6">
            <div className="text-sm text-gray-500">CURRENT PROGRESS</div>

            <div className="mt-3 flex items-center justify-between">
              <span>Unlocked Level</span>

              <span className="font-bold text-[#FF9933]">{unlockedLevel}</span>
            </div>
          </div>

          <div className="mt-auto">
            <button
              onClick={() => setQuizStarted(true)}
              className="flex h-14 w-full items-center justify-center rounded-2xl bg-[#FF9933] font-bold text-black"
            >
              {bossLevel ? "Fight Boss" : "Start Level"}
            </button>
          </div>
        </div>
      </main>
    );
  }

  const currentQuestion = questions[currentIndex];

  const isCorrect = selectedAnswer === currentQuestion.answer;

  const progress = ((currentIndex + 1) / questions.length) * 100;

  const handleContinue = () => {
    if (!selectedAnswer) return;

    if (!showResult) {
      if (isCorrect) {
        addXp(10);

        setShowXpAnimation(true);

        setCorrectAnswers((prev) => prev + 1);

        setEarnedXp((prev) => prev + 10);
      } else {
        setWrongAnswers((prev) => prev + 1);
      }

      setShowResult(true);

      return;
    }

    const lastQuestion = currentIndex === questions.length - 1;

    if (lastQuestion) {
      const finalCorrect = correctAnswers + (isCorrect ? 1 : 0);

      const finalWrong = wrongAnswers + (isCorrect ? 0 : 1);

      let finalXp = earnedXp + (isCorrect ? 10 : 0);

      const accuracy = Math.round((finalCorrect / questions.length) * 100);

      const starsEarned =
        accuracy >= 100 ? 3 : accuracy >= 80 ? 2 : accuracy >= 60 ? 1 : 0;

      if (bossLevel && boss) {
        addXp(boss.rewardXp);

        addCoins(boss.rewardCoins);

        finalXp += boss.rewardXp;
      }

      setResult(questions.length, finalCorrect, finalWrong, finalXp);

      setStars(level, starsEarned);

      if (level >= unlockedLevel) {
        unlockLevel(level + 1);
      }

      router.push("/level-complete");

      return;
    }

    setCurrentIndex((prev) => prev + 1);

    setSelectedAnswer("");

    setShowResult(false);
  };

  return (
    <main className="min-h-screen bg-black text-white">
      <XpGainAnimation show={showXpAnimation} amount={10} />

      <LevelUpModal
        open={levelUp}
        level={lastLevelReached}
        onClose={closeLevelUpModal}
      />

      <ExitLevelModal
        open={showExitModal}
        onCancel={() => setShowExitModal(false)}
        onConfirm={() => router.push("/play")}
      />

      <div className="mx-auto flex min-h-screen w-full max-w-[430px] flex-col px-6 py-8">
        <div className="flex items-center justify-between">
          <button
            onClick={() => setShowExitModal(true)}
            className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-[#111111]"
          >
            <X size={18} />
          </button>

          <div className="text-center">
            <div className="text-sm text-gray-500">
              Question {currentIndex + 1} / {questions.length}
            </div>

            <div className="font-bold">
              {bossLevel ? `${boss?.emoji} ${boss?.name}` : "Maths World"}
            </div>
          </div>

          <div className="rounded-2xl bg-[#111111] px-4 py-2">
            <span className="font-bold text-[#FF9933]">XP {xp}</span>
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
                ? bossLevel
                  ? "Defeat Boss"
                  : "Finish Level"
                : "Next Question"
              : "Continue"}
          </button>
        </div>
      </div>
    </main>
  );
}
