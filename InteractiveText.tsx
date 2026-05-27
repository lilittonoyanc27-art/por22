/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { TEXT_SENTENCES } from "./data";
import { SentencePair } from "./types";
import { BookOpen, HelpCircle, Volume2, Globe, Heart, ChevronRight, Award, Flame } from "lucide-react";
import { sound } from "./audio";

export default function InteractiveText() {
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [hoveredId, setHoveredId] = useState<number | null>(null);
  const [spokenId, setSpokenId] = useState<number | null>(null);

  const selectedSentence = selectedId !== null ? (TEXT_SENTENCES.find((s) => s.id === selectedId) || null) : null;

  const handleSpeak = (text: string, id: number) => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "es-ES";
      utterance.rate = 0.9;
      utterance.onstart = () => setSpokenId(id);
      utterance.onend = () => setSpokenId(null);
      utterance.onerror = () => setSpokenId(null);
      window.speechSynthesis.speak(utterance);
      sound.playPowerup();
    } else {
      alert("Ձայնային ընթերցումը չի աջակցվում Ձեր բրաուզերում:");
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start max-w-6xl mx-auto px-1 py-2" id="interactive-text-container">
      {/* Narrative Section (7/12 width on lg) - styled with the Vibrant Palette theme config */}
      <div className="lg:col-span-7 bg-white rounded-3xl p-6 shadow-md border-4 border-emerald-100 flex flex-col space-y-5" id="narrative-pane">
        <div className="flex justify-between items-center border-b-2 border-slate-100 pb-3">
          <div>
            <span className="text-xs font-bold text-emerald-700 tracking-widest uppercase bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
              📖 Lectura: En la ciudad
            </span>
            <h2 className="text-xl font-black text-slate-800 tracking-tight mt-2 flex items-center gap-1.5">
              En la ciudad / Քաղաքում
            </h2>
          </div>
          <div className="flex items-center gap-1.5 text-xs font-mono text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-100/50">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            Սեղմե՛ք թարգմանելու համար
          </div>
        </div>

        {/* Story Paragraphs */}
        <div className="space-y-4 text-slate-700 leading-relaxed text-base md:text-lg" id="story-paragraphs">
          {/* Paragraph groupings represent sections of the text */}
          {[
            { tag: "Me presento (🏡 Ներկայացում)", start: 1, end: 3, bg: "from-emerald-50/40 to-white" },
            { tag: "Por la mañana (🌅 Առավոտյան)", start: 4, end: 6, bg: "from-orange-50/20 to-white" },
            { tag: "Con mi amiga Ana (☕ Ընկերուհուս հետ)", start: 7, end: 11, bg: "from-indigo-50/20 to-white" },
            { tag: "En el parque (🌳 Այգում)", start: 12, end: 14, bg: "from-emerald-50/20 to-white" },
            { tag: "El regreso (🚌 Վերադարձ)", start: 15, end: 16, bg: "from-orange-50/20 to-white" },
          ].map((block, idx) => (
            <div
              key={idx}
              className={`p-3.5 rounded-2xl border border-slate-100 bg-gradient-to-r ${block.bg} transition-all duration-300 shadow-sm`}
            >
              <div className="text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-2">
                {block.tag}
              </div>
              <div className="flex flex-wrap gap-x-1.5 gap-y-2">
                {TEXT_SENTENCES.slice(block.start - 1, block.end).map((pair) => {
                  const isSelected = selectedId === pair.id;
                  const isHovered = hoveredId === pair.id;
                  const isSpoken = spokenId === pair.id;

                  return (
                    <span
                      key={pair.id}
                      onClick={() => {
                        setSelectedId(pair.id);
                        sound.playDice();
                      }}
                      onMouseEnter={() => setHoveredId(pair.id)}
                      onMouseLeave={() => setHoveredId(null)}
                      className={`relative inline-flex flex-col px-3 py-2 rounded-2xl cursor-help text-base font-medium transition-all duration-200 border-2 select-none ${
                        isSelected
                          ? "bg-emerald-500 text-white border-emerald-600 shadow-md shadow-emerald-500/15 scale-[1.01] w-full"
                          : isHovered
                          ? "bg-emerald-50 text-slate-900 border-emerald-400 scale-[1.01]"
                          : "bg-slate-50/70 text-slate-700 border-transparent hover:bg-slate-50 hover:border-slate-200"
                      }`}
                      id={`sentence-${pair.id}`}
                    >
                      <span>{pair.spanish}</span>

                      {/* Explicit translation inline under the checked spanish sentence */}
                      {isSelected && (
                        <motion.span
                          initial={{ opacity: 0, y: -4 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="mt-1.5 text-xs md:text-sm font-bold text-emerald-100 border-t border-emerald-400/50 pt-1.5 leading-relaxed"
                        >
                          {pair.armenian}
                        </motion.span>
                      )}

                      {/* Micro Speaker Indicator for hovered item */}
                      {isHovered && !isSelected && (
                        <span className="absolute -top-3.5 right-1 bg-emerald-600 text-white text-[9px] rounded px-1.5 py-0.5 flex items-center gap-0.5 shadow-sm font-bold">
                          <Volume2 className="w-2.5 h-2.5" /> Լսել
                        </span>
                      )}
                    </span>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
        <div className="mt-auto pt-3 border-t border-slate-100 italic text-slate-400 text-xs text-center font-bold">
          Սեղմեք յուրաքանչյուր նախադասության վրա թարգմանությունն ու բայերը տեսնելու համար:
        </div>
      </div>

      {/* Interactive Helper/Translation Pane (5/12 width) */}
      <div className="lg:col-span-5 flex flex-col space-y-4" id="translation-pane">
        <AnimatePresence mode="wait">
          {!selectedSentence ? (
            <motion.div
              key="blank-placeholder"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              className="bg-white rounded-3xl p-8 shadow-md border-4 border-dashed border-emerald-200 flex flex-col items-center justify-center text-center space-y-5 text-slate-500 min-h-[350px]"
            >
              <div className="w-16 h-16 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-500 border border-emerald-100 shadow-inner">
                <BookOpen className="w-8 h-8" />
              </div>
              <div className="space-y-2">
                <h3 className="text-lg font-black text-slate-800">Իսպաներենի թարգմանություն</h3>
                <p className="text-xs font-bold text-slate-500 max-w-xs leading-relaxed">
                  Սեղմեք տեքստի ցանկացած նախադասության վրա՝ կարդալու թարգմանությունը, լսելու արտասանությունը և ուսումնասիրելու բայերը:
                </p>
              </div>
              <div className="text-[10px] font-mono font-black text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-100">
                Selecciona una frase
              </div>
            </motion.div>
          ) : (
            <motion.div
              key={selectedSentence.id}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.15 }}
              className="bg-white rounded-3xl p-6 shadow-md border-4 border-emerald-100 flex flex-col space-y-4 text-slate-800"
              style={{ contentVisibility: "auto" }}
            >
              {/* Header with audio clicker */}
              <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-xl bg-emerald-500 flex items-center justify-center text-xs font-black text-white shadow-sm">
                    {selectedSentence.id}
                  </div>
                  <span className="text-xs font-bold text-slate-500">Նախադասություն {selectedSentence.id}</span>
                </div>
                <button
                  onClick={() => handleSpeak(selectedSentence.spanish, selectedSentence.id)}
                  className={`px-3.5 py-1.5 rounded-xl transition-all flex items-center gap-1.5 text-xs font-black shadow-sm ${
                    spokenId === selectedSentence.id
                      ? "bg-emerald-600 text-white animate-pulse"
                      : "bg-orange-500 hover:bg-orange-600 text-white hover:scale-103"
                  }`}
                  title="Նվագարկել Իսպաներենով"
                  id="btn-speak-sentence"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  {spokenId === selectedSentence.id ? "Ընթերցվում է..." : "Արտասանել"}
                </button>
              </div>

              {/* Bilingual interactive rows */}
              <div className="space-y-2.5">
                <div className="bg-slate-50 p-3.5 rounded-2xl border-2 border-slate-100 shadow-inner">
                  <span className="text-[10px] uppercase font-bold text-emerald-600 tracking-wider block mb-1">
                    Español (Իսպաներեն)
                  </span>
                  <p className="text-base md:text-lg font-extrabold text-slate-800 leading-snug">
                    {selectedSentence.spanish}
                  </p>
                </div>

                <div className="bg-emerald-500/5 p-3.5 rounded-2xl border-2 border-emerald-100/60 shadow-inner">
                  <span className="text-[10px] uppercase font-bold text-emerald-700 tracking-wider block mb-1">
                    Հայերեն թարգմանություն
                  </span>
                  <p className="text-sm md:text-base font-bold text-slate-700 leading-relaxed">
                    {selectedSentence.armenian}
                  </p>
                </div>
              </div>

              {/* Verbs used in the sentence */}
              {selectedSentence.verbs.length > 0 && (
                <div className="space-y-2">
                  <h4 className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                    <Flame className="w-3.5 h-3.5 text-orange-500 animate-pulse" />
                    Նախադասության Բայը (Verbo Activo)
                  </h4>
                  <div className="grid gap-2">
                    {selectedSentence.verbs.map((verb, idx) => (
                      <div key={idx} className="bg-slate-50/80 p-3 rounded-2xl border border-slate-200/65 flex flex-col gap-1">
                        <div className="flex justify-between items-center flex-wrap gap-1">
                          <span className="text-emerald-700 font-extrabold font-mono text-sm">{verb.spanish}</span>
                          <span className="text-xs text-slate-400 font-mono">({verb.infinitive})</span>
                        </div>
                        <div className="text-xs font-bold text-slate-600">
                          <span className="text-emerald-600">Իմաստը՝</span> {verb.armenian}
                        </div>
                        <div className="text-[9px] text-slate-500 font-bold bg-white px-2 py-0.5 rounded border border-slate-100 w-max">
                          {verb.role}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Word vocabulary breaks */}
              {selectedSentence.vocabulary.length > 0 && (
                <div className="space-y-2">
                  <h4 className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                    <Globe className="w-3.5 h-3.5 text-emerald-600" />
                    Բառարան (Vocabulario)
                  </h4>
                  <div className="grid grid-cols-2 gap-2">
                    {selectedSentence.vocabulary.map((vocab, index) => (
                      <div
                        key={index}
                        className="bg-slate-50 hover:bg-emerald-50 px-3 py-2 rounded-xl border border-slate-150 transition-colors"
                      >
                        <div className="text-xs font-black text-emerald-700 font-mono truncate">{vocab.es}</div>
                        <div className="text-[11px] text-slate-600 font-bold truncate mt-0.5">{vocab.hy}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Educational advice context */}
              <div className="border-t border-slate-100 pt-3 flex items-start gap-2 text-[10px] text-slate-500 leading-relaxed bg-slate-50 p-2.5 rounded-xl">
                <HelpCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-slate-700">Գրառում A1. </span> 
                  Իսպաներենում ներկա ժամանակը (Presente) ստեղծվում է բայի վերջավորության փոփոխությամբ։ Սեղմե՛ք այլ նախադասությունների վրա՝ նոր բայեր ուսումնասիրելու համար։
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
