"use client";

let currentAudio: HTMLAudioElement | null = null;

function pickVoice(): SpeechSynthesisVoice | null {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return null;
  const voices = window.speechSynthesis.getVoices();
  // Azərbaycan dili səsi varsa onu, yoxsa ona ən yaxın türk dili səsini seçirik
  return (
    voices.find((v) => v.lang.toLowerCase().startsWith("az")) ??
    voices.find((v) => v.lang.toLowerCase().startsWith("tr")) ??
    null
  );
}

export function stopSpeech() {
  if (typeof window === "undefined") return;
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  if (currentAudio) {
    currentAudio.pause();
    currentAudio = null;
  }
}

export function speak(text: string, rate = 0.85): Promise<void> {
  return new Promise((resolve) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window) || !text.trim()) {
      resolve();
      return;
    }
    stopSpeech();
    const u = new SpeechSynthesisUtterance(text);
    const v = pickVoice();
    if (v) {
      u.voice = v;
      u.lang = v.lang;
    } else {
      u.lang = "az-AZ";
    }
    u.rate = rate;
    u.pitch = 1.05;
    u.onend = () => resolve();
    u.onerror = () => resolve();
    window.speechSynthesis.speak(u);
  });
}

export function playAudio(dataUrl: string): Promise<void> {
  return new Promise((resolve) => {
    if (typeof window === "undefined") return resolve();
    stopSpeech();
    const a = new Audio(dataUrl);
    currentAudio = a;
    a.onended = () => resolve();
    a.onerror = () => resolve();
    a.play().catch(() => resolve());
  });
}

/** Valideynin yazdığı səs varsa onu, yoxsa səsləndirmə (TTS) istifadə edir */
export function say(text: string, opts?: { audioData?: string | null; rate?: number }) {
  if (opts?.audioData) return playAudio(opts.audioData);
  return speak(text, opts?.rate ?? 0.85);
}

// Kiçik səs effektləri
let ctx: AudioContext | null = null;
export function chime(kind: "ok" | "no" | "win") {
  if (typeof window === "undefined") return;
  try {
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AC) return;
    ctx = ctx ?? new AC();
    const notes = kind === "ok" ? [660, 880] : kind === "win" ? [523, 659, 784, 1047] : [300];
    notes.forEach((f, i) => {
      const o = ctx!.createOscillator();
      const g = ctx!.createGain();
      o.type = "sine";
      o.frequency.value = f;
      const t = ctx!.currentTime + i * 0.13;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.12, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.25);
      o.connect(g).connect(ctx!.destination);
      o.start(t);
      o.stop(t + 0.28);
    });
  } catch {
    /* ignore */
  }
}
