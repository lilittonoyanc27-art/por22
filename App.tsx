/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import InteractiveText from "./InteractiveText";
import StoryQuiz from "./StoryQuiz";
import BoardGame3D from "./BoardGame3D";
import { 
  BookOpen, Trophy, Swords, Sparkles, MessageSquare, GraduationCap, 
  MapPin, Clock, Compass, HelpCircle, Landmark, TreePine
} from "lucide-react";
import { sound } from "./audio";

export default function App() {
  const [activeTab, setActiveTab] = useState<"text" | "quiz" | "game">("text");

  const changeTab = (tab: "text" | "quiz" | "game") => {
    setActiveTab(tab);
    sound.playPowerup();
  };

  return (
    <div className="min-h-screen bg-[#F0FDF4] text-slate-800 flex flex-col font-sans selection:bg-emerald-200 selection:text-slate-900" id="main-app-container">
      {/* Header aligned with the Vibrant Palette theme */}
      <header className="h-20 md:h-24 bg-white border-b-4 border-emerald-200 flex flex-col md:flex-row items-center justify-between px-6 shrink-0 shadow-sm relative z-10 gap-3 py-2 md:py-0" id="primary-header">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center text-white font-black italic text-lg shadow-sm">LS</div>
          <div>
            <h1 className="text-xl md:text-2xl font-black text-emerald-600 tracking-tight flex items-center gap-1.5 flex-wrap">
              LinguaCity
              <span className="font-semibold text-slate-400 text-xs md:text-sm">| A1 Spanish-Armenian</span>
            </h1>
            <p className="text-[10px] md:text-xs font-bold text-slate-500">Ինտերակտիվ իսպաներեն-հայերեն դասընթաց</p>
          </div>
        </div>

        {/* Global tab Switcher bar with Vibrant Palette styling */}
        <div className="flex gap-2.5 bg-slate-100/80 p-1 rounded-2xl border border-slate-200 shrink-0 select-none text-xs md:text-sm font-bold" id="tab-navigation-bar">
          {[
            { id: "text", label: "Texto Interactivo", translation: "Տեքստ", icon: BookOpen, activeColor: "bg-emerald-500 text-white shadow-emerald-500/10 border-emerald-400" },
            { id: "quiz", label: "Quiz de Lectura", translation: "Վիկտորինա", icon: HelpCircle, activeColor: "bg-orange-500 text-white shadow-orange-500/10 border-orange-400" },
            { id: "game", label: "Duelo 3D", translation: "Խաղ 3D", icon: Swords, activeColor: "bg-indigo-600 text-white shadow-indigo-600/10 border-indigo-400" }
          ].map((tab) => {
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => changeTab(tab.id as any)}
                className={`relative py-1.5 px-3 md:px-4 rounded-xl flex items-center gap-2 transition-all outline-none duration-250 border ${
                  isSelected 
                    ? `${tab.activeColor} border shadow-md font-extrabold scale-[1.02]` 
                    : "text-slate-600 hover:text-slate-900 hover:bg-white/50 border-transparent"
                }`}
                id={`tab-btn-${tab.id}`}
              >
                <tab.icon className="w-3.5 h-3.5" />
                <div className="text-left hidden xs:block">
                  <div className="text-xs font-bold leading-none">{tab.label}</div>
                  <div className="text-[9px] opacity-75 mt-0.5 leading-none font-semibold">{tab.translation}</div>
                </div>
                {/* Fallback for small viewports */}
                <span className="xs:hidden text-xs">{tab.translation}</span>
              </button>
            );
          })}
        </div>
      </header>

      {/* Main Body */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-6 relative" id="primary-content-frame">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="w-full"
          >
            {activeTab === "text" && <InteractiveText />}
            {activeTab === "quiz" && <StoryQuiz />}
            {activeTab === "game" && <BoardGame3D />}
          </motion.div>
        </AnimatePresence>

        {/* Grammar Reference Helper Card on appropriate pages with vibrant theme coloring */}
        {activeTab !== "game" && (
          <div className="max-w-6xl mx-auto px-4 mt-8" id="grammar-reference-card">
            <div className="bg-white rounded-3xl p-5 border-4 border-emerald-100 shadow-md flex flex-col md:flex-row gap-6 items-start">
              <div className="bg-emerald-50 p-3 rounded-2xl text-emerald-600 shrink-0 border-2 border-emerald-100">
                <GraduationCap className="w-8 h-8" />
              </div>
              <div className="space-y-3 flex-1">
                <div>
                  <h4 className="text-base font-black text-slate-800">
                    Ներկա Ժամանակ (Presente de Indicativo) • Quick Cheat Sheet
                  </h4>
                  <p className="text-xs font-semibold text-slate-500 mt-0.5">
                    Իսպաներեն կանոնավոր բայերի խոնարհումը ներկա ժամանակում՝
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                  {/* -AR verbs */}
                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                    <div className="font-black text-emerald-700 mb-1.5 border-b border-emerald-100 pb-1 flex justify-between">
                      <span>-AR (e.g., Caminar)</span>
                      <span className="text-[10px] font-medium text-slate-400">Քայլել</span>
                    </div>
                    <ul className="space-y-1 font-mono font-bold text-slate-600 list-inside">
                      <li>Yo camin<span className="text-emerald-600 font-extrabold">-o</span></li>
                      <li>Tú camin<span className="text-emerald-600 font-extrabold">-as</span></li>
                      <li>Él/Ella camin<span className="text-emerald-600 font-extrabold">-a</span></li>
                      <li>Nosotros camin<span className="text-emerald-600 font-extrabold">-amos</span></li>
                      <li>Ellos/Ellas camin<span className="text-emerald-600 font-extrabold">-an</span></li>
                    </ul>
                  </div>

                  {/* -ER verbs */}
                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                    <div className="font-black text-orange-600 mb-1.5 border-b border-orange-100 pb-1 flex justify-between">
                      <span>-ER (e.g., Comer)</span>
                      <span className="text-[10px] font-medium text-slate-400">Ուտել</span>
                    </div>
                    <ul className="space-y-1 font-mono font-bold text-slate-600 list-inside">
                      <li>Yo com<span className="text-orange-600 font-extrabold">-o</span></li>
                      <li>Tú com<span className="text-orange-600 font-extrabold">-es</span></li>
                      <li>Él/Ella com<span className="text-orange-600 font-extrabold">-e</span></li>
                      <li>Nosotros com<span className="text-orange-600 font-extrabold">-emos</span></li>
                      <li>Ellos/Ellas com<span className="text-orange-600 font-extrabold">-en</span></li>
                    </ul>
                  </div>

                  {/* -IR verbs */}
                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                    <div className="font-black text-indigo-700 mb-1.5 border-b border-indigo-100 pb-1 flex justify-between">
                      <span>-IR (e.g., Vivir)</span>
                      <span className="text-[10px] font-medium text-slate-400">Ապրել</span>
                    </div>
                    <ul className="space-y-1 font-mono font-bold text-slate-600 list-inside">
                      <li>Yo viv<span className="text-indigo-600 font-extrabold">-o</span></li>
                      <li>Tú viv<span className="text-indigo-600 font-extrabold">-es</span></li>
                      <li>Él/Ella viv<span className="text-indigo-600 font-extrabold">-e</span></li>
                      <li>Nosotros viv<span className="text-indigo-600 font-extrabold">-imos</span></li>
                      <li>Ellos/Ellas viv<span className="text-indigo-600 font-extrabold">-en</span></li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Styled Footer matching Vibrant Palette theme */}
      <footer className="h-14 bg-emerald-700 flex items-center px-8 text-white/90 text-xs shrink-0 mt-8 border-t border-emerald-800 shadow-xl">
        <div className="max-w-6xl w-full mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full bg-orange-400 animate-pulse" />
            <span className="font-extrabold text-white">LinguaCity Learner App</span>
            <span className="text-[10px] text-emerald-200 bg-emerald-800 px-2 py-0.5 rounded font-mono">A1 Presente</span>
          </div>
          <div className="text-center sm:text-right font-semibold text-emerald-100">
            Lección: Viajes y Ciudad (Presente) • {new Date().getFullYear()}
          </div>
        </div>
      </footer>
    </div>
  );
}

