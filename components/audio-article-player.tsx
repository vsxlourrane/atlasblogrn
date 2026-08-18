"use client";

import React, { useState, useEffect, useRef } from "react";
import { Volume2, Pause, Play, RotateCcw, Headphones } from "lucide-react";

interface AudioArticlePlayerProps {
  text: string;
  title: string;
}

export function AudioArticlePlayer({ text, title }: AudioArticlePlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [isSupported, setIsSupported] = useState(true);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  // Clean raw markdown text for speech synthesis
  const cleanText = `${title}. ${text.replace(/#/g, '').replace(/\*/g, '').replace(/\[.*?\]\(.*?\)/g, '')}`;
  const wordCount = cleanText.split(/\s+/).length;
  const readTimeMinutes = Math.ceil(wordCount / 180);

  useEffect(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      setIsSupported(true);
    } else {
      setIsSupported(false);
    }

    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const handlePlayPause = () => {
    if (!isSupported || typeof window === 'undefined') return;

    const synth = window.speechSynthesis;

    if (isPlaying && !isPaused) {
      synth.pause();
      setIsPaused(true);
      return;
    }

    if (isPaused) {
      synth.resume();
      setIsPaused(false);
      return;
    }

    // Start fresh speech synthesis
    synth.cancel();
    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.lang = "pt-BR";
    utterance.rate = 1.0;

    // Pick best Portuguese voice if available
    const voices = synth.getVoices();
    const ptVoice = voices.find(v => v.lang.includes("pt-BR") || v.lang.includes("pt"));
    if (ptVoice) utterance.voice = ptVoice;

    utterance.onend = () => {
      setIsPlaying(false);
      setIsPaused(false);
    };

    utterance.onerror = () => {
      setIsPlaying(false);
      setIsPaused(false);
    };

    utteranceRef.current = utterance;
    synth.speak(utterance);
    setIsPlaying(true);
    setIsPaused(false);
  };

  const handleReset = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsPlaying(false);
    setIsPaused(false);
  };

  if (!isSupported) return null;

  return (
    <div className="bg-creme rounded-xl p-4 md:p-5 flex flex-col sm:flex-row items-center justify-between gap-4 my-6 shadow-sm">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-atlantico/10 flex items-center justify-center text-atlantico">
          <Headphones className="w-5 h-5" />
        </div>
        <div>
          <h4 className="text-xs uppercase tracking-wider font-bold text-expresso">
            Ouça este artigo
          </h4>
          <p className="text-xs text-[#6B5E52]">
            Duração estimada: ~{readTimeMinutes} min de leitura em áudio
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
        {isPlaying && (
          <button
            onClick={handleReset}
            className="p-2 rounded-full text-[#6B5E52] hover:text-expresso hover:bg-[#EAE3D5] transition-colors"
            title="Reiniciar áudio"
            aria-label="Reiniciar áudio"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        )}

        <button
          onClick={handlePlayPause}
          className="px-4 py-2 rounded-full bg-atlantico hover:bg-expresso text-areia text-xs font-semibold uppercase tracking-wider transition-all shadow flex items-center gap-2 cursor-pointer"
        >
          {isPlaying && !isPaused ? (
            <>
              <Pause className="w-4 h-4" />
              <span>Pausar</span>
            </>
          ) : isPaused ? (
            <>
              <Play className="w-4 h-4" />
              <span>Continuar</span>
            </>
          ) : (
            <>
              <Volume2 className="w-4 h-4" />
              <span>🎧 Ouvir Artigo</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
