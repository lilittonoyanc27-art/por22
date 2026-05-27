/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { GRAMMAR_BOARD_QUESTIONS } from "./data";
import { Player, GrammarQuestion } from "./types";
import { 
  Trophy, Dice6, RotateCcw, User, UserCheck, Check, AlertTriangle, 
  MapPin, HelpCircle, ArrowRight, Home, Sunset, Compass
} from "lucide-react";
import { sound } from "./audio";

const TILE_THEMES = [
  { name: "Inicio (🏡 Սկիզբ)", color: "from-slate-400 to-slate-500", icon: Home },
  { name: "Calle (🛣️ Փողոց)", color: "from-amber-400 to-amber-500", icon: Compass },
  { name: "Escuela (🏫 Դպրոց)", color: "from-sky-400 to-sky-500", icon: Compass },
  { name: "Cafetería (☕ Սրճարան)", color: "from-amber-600 to-brown-500", icon: Compass },
  { name: "Tienda (📚 Գրախանութ)", color: "from-emerald-400 to-emerald-500", icon: Compass },
  { name: "Parque (🌳 Այգի)", color: "from-green-400 to-green-500", icon: Compass },
  { name: "Autobús (🚌 Ավտոբուս)", color: "from-amber-400 to-amber-500", icon: Compass },
  { name: "Museo (🏛️ Թանգարան)", color: "from-purple-400 to-purple-500", icon: Compass },
  { name: "Mercado (🍎 Շուկա)", color: "from-rose-400 to-rose-500", icon: Compass },
  { name: "Centro (🌆 Կենտրոն)", color: "from-sky-500 to-indigo-500", icon: Compass },
  { name: "Plaza (⛲ Հրապարակ)", color: "from-cyan-400 to-cyan-500", icon: Compass },
  { name: "Hotel (🏨 Հյուրանոց)", color: "from-indigo-400 to-indigo-500", icon: Compass },
  { name: "Cine (🎬 Կինոթատրոն)", color: "from-rose-500 to-rose-600", icon: Compass },
  { name: "Estación (🚉 Կայարան)", color: "from-slate-500 to-slate-600", icon: Compass },
  { name: "Ayuntamiento (🏛️ Քաղաքապետարան)", color: "from-emerald-500 to-teal-500", icon: Compass },
  { name: "¡Victoria! (🏆 Հաղթանակ)", color: "from-yellow-400 to-amber-500", icon: Trophy }
];

export default function BoardGame3D() {
  // Players setup
  const [players, setPlayers] = useState<Player[]>([
    { id: 1, name: "Jugador 1 (Կապույտ)", color: "bg-blue-600 shadow-blue-500/50 text-blue-100 border-blue-400", position: 0 },
    { id: 2, name: "Jugador 2 (Կարմիր)", color: "bg-rose-600 shadow-rose-500/50 text-rose-100 border-rose-400", position: 0 }
  ]);
  const [activePlayerIdx, setActivePlayerIdx] = useState<number>(0);
  const [gameState, setGameState] = useState<"lobby" | "turnRoll" | "answering" | "feedback" | "victory">("lobby");

  // Custom player names
  const [name1, setName1] = useState<string>("Jugador 1");
  const [name2, setName2] = useState<string>("Jugador 2");

  // Game mechanics
  const [diceVal, setDiceVal] = useState<number>(1);
  const [isRolling, setIsRolling] = useState<boolean>(false);
  const [currentQuestion, setCurrentQuestion] = useState<GrammarQuestion | null>(null);
  const [selectedWord, setSelectedWord] = useState<string | null>(null);
  const [isAnswerCorrect, setIsAnswerCorrect] = useState<boolean>(false);
  const [winner, setWinner] = useState<Player | null>(null);

  // Stats
  const [rollHistory, setRollHistory] = useState<string[]>([]);

  // Soundless helper triggers
  const activePlayer = players[activePlayerIdx];

  // Pick a random question that isn't too repetitive
  const drawGrammarQuestion = () => {
    const pool = GRAMMAR_BOARD_QUESTIONS;
    const rand = pool[Math.floor(Math.random() * pool.length)];
    setCurrentQuestion(rand);
  };

  const handleStartGame = () => {
    setPlayers([
      { id: 1, name: name1.trim() || "Jugador 1", color: "bg-blue-600 shadow-blue-500/50 text-blue-100 border-blue-400", position: 0 },
      { id: 2, name: name2.trim() || "Jugador 2", color: "bg-danger-600 bg-rose-600 shadow-rose-500/50 text-rose-100 border-rose-400", position: 0 }
    ]);
    setRollHistory([]);
    setActivePlayerIdx(0);
    setGameState("turnRoll");
    setWinner(null);
    sound.playPowerup();
  };

  const handleRollDice = () => {
    if (isRolling) return;
    setIsRolling(true);
    sound.playDice();

    // Rapid numbers changing trick
    let count = 0;
    const interval = setInterval(() => {
      setDiceVal(Math.floor(Math.random() * 3) + 1); // 1 to 3 turns to make game tense and not too rapid
      count++;
      if (count >= 10) {
        clearInterval(interval);
        const rolled = Math.floor(Math.random() * 3) + 1;
        setDiceVal(rolled);
        setIsRolling(false);
        drawGrammarQuestion();
        setGameState("answering");
        setSelectedWord(null);
      }
    }, 80);
  };

  const verifyGrammarAnswer = (opt: string) => {
    if (!currentQuestion) return;
    setSelectedWord(opt);
    const correct = opt === currentQuestion.correctAnswer;
    setIsAnswerCorrect(correct);
    setGameState("feedback");

    if (correct) {
      sound.playCorrect();
    } else {
      sound.playWrong();
    }
  };

  const handleAdvanceAndNextTurn = () => {
    if (!currentQuestion) return;

    let newPos = activePlayer.position;
    if (isAnswerCorrect) {
      // Advance by diceVal
      newPos = Math.min(newPos + diceVal, 15);
      
      // Save game event
      setRollHistory(prev => [
        `🎲 ${activePlayer.name}: +${diceVal} (լրացրեց '${currentQuestion.correctAnswer}')`,
        ...prev.slice(0, 7)
      ]);
    } else {
      setRollHistory(prev => [
        `❌ ${activePlayer.name}: 0 (սխալվեց, ճիշտը՝ '${currentQuestion.correctAnswer}')`,
        ...prev.slice(0, 7)
      ]);
    }

    // Update players coordinates
    const updatedPlayers = players.map((p, idx) => {
      if (idx === activePlayerIdx) {
        return { ...p, position: newPos };
      }
      return p;
    });

    setPlayers(updatedPlayers);

    // Turn winner test
    if (newPos >= 15) {
      setWinner(activePlayer);
      setGameState("victory");
      sound.playCorrect();
    } else {
      // Next player
      setActivePlayerIdx((activePlayerIdx + 1) % 2);
      setGameState("turnRoll");
    }
  };

  const restartWholeGame = () => {
    setGameState("lobby");
    setWinner(null);
  };

  // Convert 1D tiles into spatial layout coordinates (sine-wave grid snake layout)
  const computeCoordinates = (index: number) => {
    const cols = 4;
    const row = Math.floor(index / cols);
    const col = row % 2 === 0 ? index % cols : (cols - 1) - (index % cols);
    return { row, col };
  };

  return (
    <div className="max-w-6xl mx-auto px-1 py-1" id="board-game-root">
      {gameState === "lobby" ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-3xl p-6 md:p-8 shadow-md max-w-lg mx-auto border-4 border-emerald-100"
          id="board-game-lobby"
        >
          <div className="text-center mb-6">
            <span className="text-xs font-black uppercase tracking-widest bg-emerald-50 border border-emerald-200 text-emerald-700 px-3 py-1 rounded-full">
              2-Խաղացողների 3D Մրցավազք
            </span>
            <h2 className="text-2xl font-black text-slate-800 tracking-tight mt-3">
              Verbos en la Ciudad 🎲
            </h2>
            <p className="text-slate-500 font-bold text-xs mt-1">
              Իսպաներեն A1 Ներկա Ժամանակի (Presente) խաղ-վիկտորինա
            </p>
          </div>

          <div className="space-y-4 mb-6">
            {/* Player 1 Details */}
            <div className="space-y-1.5">
              <label className="text-xs font-black text-emerald-600 block">
                Խաղացող 1 (Կապույտ տոկեն)
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-2 text-emerald-500 font-black">1</span>
                <input
                  type="text"
                  value={name1}
                  onChange={(e) => setName1(e.target.value)}
                  className="w-full pl-8 pr-4 py-2 rounded-xl border-2 border-slate-200 outline-none focus:ring-2 focus:ring-emerald-500/20 text-slate-800 text-xs font-bold"
                  placeholder="Անուն..."
                  maxLength={15}
                />
              </div>
            </div>

            {/* Player 2 Details */}
            <div className="space-y-1.5">
              <label className="text-xs font-black text-orange-600 block">
                Խաղացող 2 (Կարմիր տոկեն)
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-2 text-orange-500 font-black">2</span>
                <input
                  type="text"
                  value={name2}
                  onChange={(e) => setName2(e.target.value)}
                  className="w-full pl-8 pr-4 py-2 rounded-xl border-2 border-slate-200 outline-none focus:ring-2 focus:ring-orange-500/20 text-slate-800 text-xs font-bold"
                  placeholder="Անուն..."
                  maxLength={15}
                />
              </div>
            </div>
          </div>

          <div className="bg-emerald-50/50 rounded-2xl p-4 border border-emerald-100 mb-6 text-xs text-slate-600 space-y-2">
            <h4 className="font-extrabold uppercase tracking-wider text-emerald-700 flex items-center gap-1.5">
              <Compass className="w-4 h-4 text-emerald-600" />
              Խաղի կանոնները (Reglas del juego)
            </h4>
            <ul className="list-disc list-inside space-y-1 font-bold leading-relaxed text-slate-700">
              <li>Խաղացողները հերթով գցում են զառը:</li>
              <li>Ճիշտ պատասխանելու դեպքում առաջ եք շարժվում զառի միավորների չափով:</li>
              <li>Սխալելու դեպքում մնում եք նույն տեղում:</li>
              <li>Առաջինը 15-րդ վանդակ (¡Victoria!) հասած խաղացողը հաղթում է:</li>
            </ul>
          </div>

          <button
            onClick={handleStartGame}
            className="w-full py-3 bg-emerald-500 hover:bg-emerald-600 text-white font-black rounded-xl shadow-md hover:scale-[1.01] transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <Dice6 className="w-4 h-4" />
            Սկսել Խաղը (Iniciar Carrera)
          </button>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* LEFT COLUMN: 3D Board (8/12 on lg) */}
          <div className="lg:col-span-8 flex flex-col space-y-4">
            {/* Turn tracker headers */}
            <div className="bg-white p-4 rounded-3xl shadow-md border-4 border-emerald-100 flex justify-between items-center flex-wrap gap-2">
              <div className="flex items-center gap-3">
                <div className={`w-3.5 h-3.5 rounded-full ${activePlayer.id === 1 ? "bg-blue-500 animate-ping" : "bg-rose-500 animate-ping"}`} />
                <div>
                  <div className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">
                    Այժմ խաղում է 🐾
                  </div>
                  <div className="text-base font-black text-slate-800 leading-tight">
                    {activePlayer.name}
                  </div>
                </div>
              </div>

              {/* Position markers */}
              <div className="flex items-center gap-4 text-xs font-bold shrink-0">
                <div className="flex items-center gap-1.5 bg-blue-50 text-blue-800 px-3 py-1.5 rounded-lg border border-blue-100">
                  <div className="w-2.5 h-2.5 rounded-full bg-blue-500" />
                  <span>{players[0].name}: {players[0].position}/15</span>
                </div>
                <div className="flex items-center gap-1.5 bg-rose-50 text-rose-800 px-3 py-1.5 rounded-lg border border-rose-100">
                  <div className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                  <span>{players[1].name}: {players[1].position}/15</span>
                </div>
              </div>
            </div>

            {/* Simulated 3D Winding Track Gameboard */}
            <div 
              className="bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-950 rounded-3xl p-6 md:p-8 shadow-2xl relative overflow-hidden border border-slate-700 min-h-[480px] flex items-center justify-center"
              id="threed-board-viewport"
            >
              {/* Floating ambient elements for futuristic/magical city vibe */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl" />
              <div className="absolute bottom-4 left-4 w-48 h-48 bg-blue-500/10 rounded-full blur-3xl" />

              {/* Tilted 3D grid wrapper */}
              <div 
                className="w-full max-w-xl grid grid-cols-4 gap-4 md:gap-5 [transform:perspective(1000px)_rotateX(40deg)_translateY(-20px)] transform-style-3d origin-center"
                id="threed-board-rotated-grid"
              >
                {TILE_THEMES.map((theme, idx) => {
                  const coords = computeCoordinates(idx);
                  // Grid-row and grid-col indices are derived dynamically
                  const cellRow = coords.row + 1;
                  const cellCol = coords.col + 1;

                  // Check if items are situated in this space
                  const p1OnThis = players[0].position === idx;
                  const p2OnThis = players[1].position === idx;

                  return (
                    <div
                      key={idx}
                      className={`relative aspect-square rounded-2xl p-2.5 flex flex-col justify-between items-center transition-all duration-300 border shadow-md transform-style-3d ${
                        p1OnThis || p2OnThis
                          ? "bg-slate-50 border-white scale-102 ring-4 ring-emerald-400 [transform:translateZ(15px)] text-slate-950 shadow-white/10"
                          : "bg-slate-800/80 border-slate-700/60 text-slate-400 hover:bg-slate-700/60"
                      }`}
                      style={{
                        gridRow: cellRow,
                        gridColumn: cellCol,
                        contentVisibility: "auto"
                      }}
                    >
                      {/* Tile details */}
                      <div className="flex justify-between w-full items-start">
                        <span className="text-[9px] md:text-xs font-bold font-mono opacity-80">{idx}</span>
                        {idx === 15 && <Trophy className="w-3.5 h-3.5 text-yellow-400 animate-bounce" />}
                      </div>

                      <div className="text-center font-bold text-[8px] md:text-[10px] leading-tight select-none truncate max-w-full">
                        {theme.name.split(" ")[0]}
                      </div>

                      {/* Display tokens stacked visually using 3D transforms */}
                      <div className="flex gap-1 h-3 md:h-5 items-center justify-center w-full">
                        {p1OnThis && (
                          <motion.div
                            layoutId="p1-token"
                            className="w-3 h-3 md:w-5 md:h-5 rounded-full bg-blue-500 border-2 border-white shadow-lg ring-2 ring-blue-500/30 flex items-center justify-center [transform:translateZ(10px)]"
                            animate={{ scale: [1, 1.15, 1] }}
                            transition={{ repeat: Infinity, duration: 1.5 }}
                          >
                            <span className="text-[7px] text-white font-extrabold">P1</span>
                          </motion.div>
                        )}
                        {p2OnThis && (
                          <motion.div
                            layoutId="p2-token"
                            className="w-3 h-3 md:w-5 md:h-5 rounded-full bg-rose-500 border-2 border-white shadow-lg ring-2 ring-rose-500/30 flex items-center justify-center [transform:translateZ(10px)]"
                            animate={{ scale: [1, 1.15, 1] }}
                            transition={{ repeat: Infinity, duration: 1.5, delay: 0.3 }}
                          >
                            <span className="text-[7px] text-white font-extrabold">P2</span>
                          </motion.div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Controls & Challenges (4/12 on lg) */}
          <div className="lg:col-span-4 space-y-4">
            {/* Dice and status card */}
            <div className="bg-white p-5 rounded-3xl shadow-md border-4 border-emerald-100 flex flex-col items-center text-center space-y-4">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block">
                Զառի Գլորում • Dice Roll
              </span>

              {/* Semi-3D interactive Dice container */}
              <div 
                onClick={gameState === "turnRoll" ? handleRollDice : undefined}
                className={`relative w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-900 border-2 border-emerald-200 shadow-sm cursor-pointer transition-all ${
                  gameState === "turnRoll" ? "hover:scale-105 hover:bg-emerald-50/50 cursor-pointer" : "opacity-80 cursor-not-allowed"
                } ${isRolling ? "animate-spin" : ""}`}
                id="dice-visualizer"
              >
                <div className="flex flex-col items-center">
                  <Dice6 className={`w-8 h-8 ${gameState === "turnRoll" ? "text-emerald-500" : "text-slate-400"}`} />
                  <span className="font-mono text-xl font-black mt-0.5">{diceVal}</span>
                </div>
              </div>

              {gameState === "turnRoll" ? (
                <div className="space-y-2 w-full">
                  <p className="text-[11px] font-semibold text-slate-500">
                    Սեղմե՛ք զառի կամ ստորև կոճակի վրա՝ {activePlayer.name}-ի համար քայլ գեներացնելու նպատակով:
                  </p>
                  <button
                    onClick={handleRollDice}
                    disabled={isRolling}
                    className="w-full py-2 bg-emerald-500 hover:bg-emerald-600 disabled:bg-slate-200 text-white text-xs font-black rounded-lg shadow-sm transition cursor-pointer"
                  >
                    {isRolling ? "Գլորվում է..." : "Գլորել զառը (Lanzar)"}
                  </button>
                </div>
              ) : (
                <div className="text-xs font-bold text-slate-700 bg-emerald-50 rounded-xl px-4 py-2 border border-emerald-100/50 w-full flex justify-between">
                  <span>Գրանցված քայլ՝</span>
                  <span className="text-emerald-600 font-extrabold">+{diceVal} վանդակ</span>
                </div>
              )}
            </div>

            {/* Answer Panel Card */}
            <AnimatePresence mode="wait">
              {gameState === "answering" && currentQuestion && (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  className="bg-white p-5 rounded-3xl shadow-md border-4 border-emerald-100 flex flex-col space-y-4"
                  id="board-challenge-answering"
                >
                  <div className="flex items-center gap-1.5 border-b border-slate-100 pb-2.5">
                    <HelpCircle className="w-4 h-4 text-emerald-500" />
                    <span className="text-xs font-black uppercase tracking-wider text-emerald-700">
                      Քերականական Փորձություն
                    </span>
                  </div>

                  <div className="space-y-1 bg-slate-50 p-3.5 rounded-2xl border border-slate-200 shadow-inner">
                    <div className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">
                      Լրացրե՛ք բացթողումը (Completa l'infinito):
                    </div>
                    <p className="font-extrabold text-slate-800 text-sm md:text-base leading-snug">
                      {currentQuestion.sentenceEs}
                    </p>
                    <p className="text-xs font-bold text-slate-500 italic mt-1 leading-snug">
                      {currentQuestion.translationHy}
                    </p>
                  </div>

                  {/* Options */}
                  <div className="grid grid-cols-2 gap-2">
                    {currentQuestion.options.map((opt, idx) => (
                      <button
                        key={idx}
                        onClick={() => verifyGrammarAnswer(opt)}
                        className="p-2.5 text-center text-xs font-extrabold border-2 border-slate-200 rounded-xl hover:border-emerald-500 hover:bg-emerald-50 text-slate-800 transition-all cursor-pointer outline-none"
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Feedback Board Screen */}
              {gameState === "feedback" && currentQuestion && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className={`p-5 rounded-3xl shadow-md border-4 text-center flex flex-col items-center space-y-4 ${
                    isAnswerCorrect
                      ? "bg-emerald-50 border-emerald-100 text-emerald-900"
                      : "bg-rose-50 border-rose-100 text-rose-900"
                  }`}
                  id="board-challenge-feedback"
                >
                  <div className="w-12 h-12 rounded-full flex items-center justify-center shadow-inner">
                    {isAnswerCorrect ? (
                      <Check className="w-6 h-6 text-emerald-600" />
                    ) : (
                      <AlertTriangle className="w-6 h-6 text-rose-600" />
                    )}
                  </div>

                  <div className="space-y-1">
                    <h4 className="text-base font-black">
                      {isAnswerCorrect ? "Ճիշտ է! (¡Correcto!)" : "Սխալ է! (¡Incorrecto!)"}
                    </h4>
                    <p className="text-xs font-bold">
                      {isAnswerCorrect 
                        ? `Հրաշալի է! Դուք առաջ եք շարժվում ${diceVal} քայլ:` 
                        : `Ճիշտ տարբերակն է՝ ‘${currentQuestion.correctAnswer}’:`
                      }
                    </p>
                  </div>

                  <div className="bg-white p-3 rounded-2xl border border-slate-200 text-xs text-left w-full space-y-1 leading-relaxed">
                    <div className="font-extrabold text-slate-800">
                      {currentQuestion.sentenceEs.replace("_______", ` [ ${currentQuestion.correctAnswer} ] `)}
                    </div>
                    <div className="text-slate-500 font-bold italic">
                      {currentQuestion.translationHy}
                    </div>
                    <div className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100 w-max mt-1.5 block">
                      {currentQuestion.explanation}
                    </div>
                  </div>

                  <button
                    onClick={handleAdvanceAndNextTurn}
                    className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-black rounded-xl transition-all shadow hover:scale-102 flex items-center justify-center gap-1.5 text-xs cursor-pointer"
                    id="btn-confirm-turn-resolution"
                  >
                    Շարունակել (Siguiente) <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </motion.div>
              )}

              {/* Victory Card Layer */}
              {gameState === "victory" && winner && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-orange-500 border border-orange-400 p-6 rounded-3xl text-center space-y-5 shadow-2xl text-white flex flex-col items-center"
                  id="board-game-victory"
                >
                  <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center animate-bounce shadow-inner">
                    <Trophy className="w-9 h-9 text-slate-950" />
                  </div>

                  <div className="space-y-1">
                    <h3 className="text-2xl font-black tracking-tight">🏆 Շնորհավորո՛ւմ ենք</h3>
                    <p className="text-sm font-bold opacity-90">{winner.name} հաղթեց մրցավազքը!</p>
                  </div>

                  <p className="text-xs font-bold leading-relaxed bg-white/20 p-3 rounded-xl">
                    Դուք փայլուն կերպով տիրապետում եք իսպաներեն A1 ներկա ժամանակի (Presente) համակարգին:
                  </p>

                  <button
                    onClick={restartWholeGame}
                    className="w-full py-3 bg-white hover:bg-slate-100 text-orange-950 font-extrabold rounded-2xl transition shadow hover:scale-[1.01]"
                    id="btn-restart-board-game"
                  >
                    Խաղալ նորից (Volver a Jugar)
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Game Logs and Events */}
            <div className="bg-slate-50 p-4 border border-slate-200/60 rounded-3xl shadow-inner max-h-[140px] overflow-y-auto" id="board-game-history-logs">
              <h5 className="text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-2">
                Խաղի իրադարձություններ (Eventos)
              </h5>
              <div className="space-y-1.5 font-mono text-[10px]">
                {rollHistory.length === 0 ? (
                  <p className="text-slate-400 italic font-semibold">Խաղի սկիզբը սպասման մեջ է...</p>
                ) : (
                  rollHistory.map((log, idx) => (
                    <div key={idx} className="text-slate-600 font-semibold border-b border-dashed border-slate-200 pb-1">
                      {log}
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
