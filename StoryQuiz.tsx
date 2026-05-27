/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { STORY_QUIZ } from "./data";
import { CheckCircle2, AlertCircle, RefreshCw, Trophy, Flame, Play, HelpCircle, ArrowRight } from "lucide-react";
import { sound } from "./audio";

export default function StoryQuiz() {
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [selectedOptIdx, setSelectedOptIdx] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState<boolean>(false);
  const [score, setScore] = useState<number>(0);
  const [quizFinished, setQuizFinished] = useState<boolean>(false);

  const currentQuestion = STORY_QUIZ[currentIdx];

  const handleSelectOption = (idx: number) => {
    if (isAnswered) return;
    setSelectedOptIdx(idx);
  };

  const handleAnswerSubmit = () => {
    if (selectedOptIdx === null || isAnswered) return;

    setIsAnswered(true);
    const correct = currentQuestion.options[selectedOptIdx].isCorrect;
    if (correct) {
      setScore((s) => s + 1);
      sound.playCorrect();
    } else {
      sound.playWrong();
    }
  };

  const handleNext = () => {
    setSelectedOptIdx(null);
    setIsAnswered(false);
    if (currentIdx < STORY_QUIZ.length - 1) {
      setCurrentIdx((c) => c + 1);
      sound.playPowerup();
    } else {
      setQuizFinished(true);
      sound.playCorrect();
    }
  };

  const restartQuiz = () => {
    setCurrentIdx(0);
    setSelectedOptIdx(null);
    setIsAnswered(false);
    setScore(0);
    setQuizFinished(false);
    sound.playPowerup();
  };

  return (
    <div className="max-w-3xl mx-auto px-1 py-2" id="quiz-container">
      <AnimatePresence mode="wait">
        {!quizFinished ? (
          <motion.div
            key={currentIdx}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.2 }}
            className="bg-white rounded-3xl p-6 md:p-8 shadow-md border-4 border-orange-100"
            id={`quiz-question-card-${currentIdx}`}
          >
            {/* Header / Progress bar */}
            <div className="flex flex-col sm:flex-row gap-3 justify-between items-center mb-6">
              <span className="text-xs font-black text-orange-700 bg-orange-50 border border-orange-200 px-3 py-1 rounded-full">
                Հարց {currentIdx + 1} / {STORY_QUIZ.length}
              </span>
              <div className="w-full sm:w-1/2 bg-slate-100 h-2.5 rounded-full overflow-hidden border border-slate-200/50">
                <div
                  className="bg-orange-500 h-full transition-all duration-300"
                  style={{ width: `${((currentIdx + 1) / STORY_QUIZ.length) * 100}%` }}
                />
              </div>
              <span className="text-xs font-black text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
                Ճիշտ՝ {score}
              </span>
            </div>

            {/* Questions area */}
            <div className="mb-6 space-y-2 border-l-4 border-orange-500 pl-4 py-1">
              <h3 className="text-lg md:text-xl font-black text-slate-800 tracking-tight">
                {currentQuestion.questionEs}
              </h3>
              <p className="text-sm md:text-base font-bold text-slate-500">
                {currentQuestion.questionHy}
              </p>
            </div>

            {/* Options grid */}
            <div className="grid grid-cols-1 gap-3 mb-6">
              {currentQuestion.options.map((opt, oIdx) => {
                const isSelected = selectedOptIdx === oIdx;
                let cardStyle = "border-slate-200 hover:border-orange-400 hover:bg-orange-50/10";

                if (isAnswered) {
                  if (opt.isCorrect) {
                     cardStyle = "border-emerald-500 bg-emerald-50 text-emerald-950";
                  } else if (isSelected) {
                     cardStyle = "border-rose-500 bg-rose-50 text-rose-950";
                  } else {
                     cardStyle = "border-slate-100 bg-slate-50 opacity-50";
                  }
                } else if (isSelected) {
                  cardStyle = "border-orange-500 bg-orange-50/80 text-orange-950 shadow-sm ring-2 ring-orange-400/20";
                }

                return (
                  <button
                    key={oIdx}
                    onClick={() => handleSelectOption(oIdx)}
                    disabled={isAnswered}
                    className={`w-full text-left p-4 rounded-2xl border-2 transition-all duration-150 flex items-start gap-4 cursor-pointer outline-none ${cardStyle}`}
                  >
                    <div className={`mt-0.5 w-6 h-6 rounded-xl flex items-center justify-center text-xs font-black shrink-0 ${
                      isAnswered && opt.isCorrect
                        ? "bg-emerald-500 text-white"
                        : isAnswered && isSelected
                        ? "bg-rose-500 text-white"
                        : isSelected
                        ? "bg-orange-505 bg-orange-500 text-white"
                        : "bg-slate-100 text-slate-600"
                    }`}>
                      {String.fromCharCode(65 + oIdx)}
                    </div>
                    <div className="flex-1">
                      <p className="font-extrabold text-sm md:text-base text-slate-800">{opt.textEs}</p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Action panel & Explanations */}
            <AnimatePresence>
              {isAnswered && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mb-6 bg-slate-50 rounded-2xl p-4 border border-slate-200/60 text-xs md:text-sm text-slate-700 space-y-1.5 overflow-hidden"
                >
                  <div className="flex items-center gap-2 font-black mb-1">
                    {currentQuestion.options[selectedOptIdx!].isCorrect ? (
                      <span className="text-emerald-700 flex items-center gap-1 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full text-xs">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Ճիշտ է! (¡Correcto!)
                      </span>
                    ) : (
                      <span className="text-rose-700 flex items-center gap-1 bg-rose-50 border border-rose-200 px-2.5 py-0.5 rounded-full text-xs">
                        <AlertCircle className="w-3.5 h-3.5" /> Սխալ է! (¡Incorrecto!)
                      </span>
                    )}
                  </div>
                  <p className="font-extrabold text-slate-800 leading-snug">{currentQuestion.explanationEs}</p>
                  <p className="text-slate-500 font-semibold italic leading-snug">{currentQuestion.explanationHy}</p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Submit / Next Button */}
            <div className="flex justify-end">
              {!isAnswered ? (
                <button
                  onClick={handleAnswerSubmit}
                  disabled={selectedOptIdx === null}
                  className={`px-6 py-2.5 rounded-xl font-black transition-all shadow-sm flex items-center gap-2 cursor-pointer ${
                    selectedOptIdx === null
                      ? "bg-slate-100 text-slate-400 cursor-not-allowed shadow-none"
                      : "bg-orange-500 hover:bg-orange-600 text-white hover:scale-102"
                  }`}
                  id="btn-submit-answer"
                >
                  <Play className="w-3.5 h-3.5 fill-current" /> Հաստատել (Confirmar)
                </button>
              ) : (
                <button
                  onClick={handleNext}
                  className="px-6 py-2.5 bg-orange-500 hover:bg-orange-600 text-white font-black rounded-xl transition-all shadow-sm hover:scale-102 flex items-center gap-2 cursor-pointer"
                  id="btn-next-question"
                >
                  {currentIdx < STORY_QUIZ.length - 1 ? (
                    <>
                      Հաջորդ հարցը
                      <ArrowRight className="w-4 h-4" />
                    </>
                  ) : (
                    <>
                      Տեսնել արդյունքները
                      <Trophy className="w-4 h-4" />
                    </>
                  )}
                </button>
              )}
            </div>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-3xl p-8 shadow-md border-4 border-orange-100 text-center space-y-6 max-w-md mx-auto"
            id="quiz-victory-card"
          >
            <div className="w-20 h-20 bg-orange-50 border-2 border-orange-100 rounded-2xl flex items-center justify-center mx-auto shadow-inner">
              <Trophy className="w-10 h-10 text-orange-500" />
            </div>

            <div className="space-y-1.5 animate-bounce">
              <h3 className="text-xl font-black text-slate-800">Վիկտորինան ավարտվեց!</h3>
              <p className="text-xs font-bold text-slate-500">
                Դուք ճիշտ եք պատասխանել {score} հարցի {STORY_QUIZ.length}-ից։
              </p>
            </div>

            {/* Circular score viewer */}
            <div className="relative w-32 h-32 mx-auto flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90">
                <circle
                  cx="64"
                  cy="64"
                  r="52"
                  stroke="#f1f5f9"
                  strokeWidth="8"
                  fill="transparent"
                />
                <circle
                  cx="64"
                  cy="64"
                  r="52"
                  stroke="#f97316"
                  strokeWidth="8"
                  fill="transparent"
                  strokeDasharray={326.7}
                  strokeDashoffset={326.7 - (326.7 * score) / STORY_QUIZ.length}
                  className="transition-all duration-1000 ease-out"
                />
              </svg>
              <div className="absolute font-black text-3xl text-orange-600">
                {Math.round((score / STORY_QUIZ.length) * 100)}%
              </div>
            </div>

            {/* Performance status message */}
            <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200/70 font-bold text-xs text-slate-600">
              {score === STORY_QUIZ.length
                ? "¡Excelente! Դուք կատարյալ գիտեք տեքստը։ 🎉"
                : score >= STORY_QUIZ.length / 2
                ? "¡Buen trabajo! Շատ լավ արդյունք է, վերանայե՛ք նախադասությունները կատարելության հասնելու համար։ 👍"
                : "¡Sigue intentando! Կարող եք ավելի լավ։ Փորձե՛ք նորից։ 📚"}
            </div>

            <button
              onClick={restartQuiz}
              className="w-full py-3 bg-orange-500 hover:bg-orange-600 text-white font-black rounded-xl transition-all shadow-sm hover:scale-[1.01] flex items-center justify-center gap-2 cursor-pointer"
              id="btn-restart-quiz"
            >
              <RefreshCw className="w-4 h-4" /> Փորձել նորից (Reiniciar)
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
