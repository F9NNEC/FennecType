// Information about FennecType

import React from "react";
import { Info, Terminal } from "lucide-react";
import type { Language } from "@/hooks/useWordGeneration";

interface AboutViewProps {
  language: Language;
}

export const AboutView: React.FC<AboutViewProps> = ({ language }) => {
  return (
    <div className="w-full max-w-3xl bg-surface-container/20 border border-outline-variant/10 rounded-2xl p-6 md:p-8 backdrop-blur-sm shadow-xl animate-fade-in">
      <div className="flex items-center gap-3 border-b border-outline-variant/15 pb-4 mb-6">
        <Info className="w-6 h-6 text-primary" />
        <h2 className="font-sans font-bold text-xl text-on-surface">
          {language === "indonesian" ? "Tentang FennecType" : "About FennecType"}
        </h2>
      </div>

      <div className="font-sans text-sm text-on-surface-variant/80 space-y-6 leading-relaxed">
        <div>
          <h3 className="font-sans font-bold text-on-surface text-base mb-1.5 uppercase tracking-wide">
            {language === "indonesian" ? "Filosofi Desain" : "The Core Philosophy"}
          </h3>
          <p>
            {language === "indonesian"
              ? "FennecType dirancang dengan filosofi Minimalis Gurun Pasir Premium yang sunyi, bertekstur tenang, dan netral. Menumpas habis polusi visual digital (noises/notifications) demi mendukung kelancaran aliran batin penuh fokus (flow state). Kami fokus secara mendalam pada kenyamanan mata saat latihan berdurasi tinggi."
              : "FennecType is a minimalist typing speed test designed with a Slate-Desert aesthetic tone. It prioritizes the focused 'flow state' required for typing performance by removing all intrusive indicators. Generous visual breathing space prevents muscular or optic strain during extended typing drills."}
          </p>
        </div>

        <div>
          <h3 className="font-sans font-bold text-on-surface text-base mb-1.5 uppercase tracking-wide">
            {language === "indonesian" ? "Instrumen Audio Mekanik Retro" : "Atmospheric Acoustic Keystroke Synth"}
          </h3>
          <p>
            {language === "indonesian"
              ? "Aplikasi membawa sirkuit audio fisik yang di-synthesize secara independen langsung pada tingkat thread browser (Web Audio API). Tidak memerlukan penundaan unduhan file audio MP3. Anda dapat memilih getaran sakelar mekanis favorit Anda: Snappy Snaps (Tactile Brown), Loud Plinks (Clicky Blue), Cushion Tap (Linear Red), atau Wooden Thocks (Retro Wood)."
              : "The keyboard acoustic sound engine is generated programmatically on-the-fly directly inside your browser cycle using node oscillators (Web Audio API) with 0ms buffering latencies. Personalize your key acoustic feedback switches: Snappy Snaps (Tactile Brown), Loud Plinks (Clicky Blue), Cushion Tap (Linear Red), or hollow Wooden Thocks (Retro Wood)."}
          </p>
        </div>

        <div>
          <h3 className="font-sans font-bold text-on-surface text-base mb-1.5 uppercase tracking-wide">
            {language === "indonesian" ? "Kalkulasi WPM & Akurasi" : "Keystroke Arithmetic Mechanics"}
          </h3>
          <p>
            {language === "indonesian"
              ? "FennecType mematuhi standardisasi kecepatan ketik internasional: 1 Kata dihitung setara dengan akumulasi 5 karakter ketukan kunci yang benar. Rumus WPM dihitung meluncur mulus tiap detik: (Kombinasi ketukan benar / 5) dibagi (Lama durasi berlalu dalam menit)."
              : "Our math engine strictly enforces the standard shorthand: 1 typing word equivalent is equal to 5 correct character strokes. Complete formula yields: WPM = (True letters typed / 5) / (Elapsed minutes duration). Incomplete words are analyzed for mistypes and compiled into the diagnostics."}
          </p>
        </div>

        <div className="bg-surface-container/60 border border-outline-variant/10 rounded-xl p-4 flex items-start gap-3">
          <Terminal className="w-5 h-5 text-primary shrink-0 mt-0.5" />
          <div>
            <div className="text-xs font-mono font-bold uppercase text-on-surface mb-1">
              {language === "indonesian" ? "Instruksi Pelatih AI Fennec" : "AI Coaching agent Rules"}
            </div>
            <p className="text-xs text-[#a38c85]/80">
              {language === "indonesian"
                ? "Kami secara eksklusif menghubungkan server Next.js Anda menuju Gemini 3.5 Flash guna me-review statistik kecepatan Anda dan mengekstrak diagnosa posisi jari."
                : "We bridge your raw speed telemetry parameters into server-side Gemini logic systems to extract precise ergonomic wrist and posture corrections dynamically."}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
