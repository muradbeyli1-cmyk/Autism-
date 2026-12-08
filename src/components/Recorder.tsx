"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  value: string | null;
  onChange: (v: string | null) => void;
  maxSeconds?: number;
};

export function Recorder({ value, onChange, maxSeconds = 12 }: Props) {
  const [recording, setRecording] = useState(false);
  const [secs, setSecs] = useState(0);
  const [error, setError] = useState("");
  const recRef = useRef<MediaRecorder | null>(null);
  const chunks = useRef<Blob[]>([]);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) clearInterval(timer.current);
      streamRef.current?.getTracks().forEach((t) => t.stop());
    };
  }, []);

  async function start() {
    setError("");
    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === "undefined") {
      setError("Bu brauzer səs yazmağı dəstəkləmir.");
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      const rec = new MediaRecorder(stream);
      chunks.current = [];
      rec.ondataavailable = (e) => {
        if (e.data.size > 0) chunks.current.push(e.data);
      };
      rec.onstop = () => {
        stream.getTracks().forEach((t) => t.stop());
        const blob = new Blob(chunks.current, { type: rec.mimeType || "audio/webm" });
        const reader = new FileReader();
        reader.onloadend = () => onChange(reader.result as string);
        reader.readAsDataURL(blob);
      };
      recRef.current = rec;
      rec.start();
      setRecording(true);
      setSecs(0);
      let elapsed = 0;
      timer.current = setInterval(() => {
        elapsed += 1;
        setSecs(elapsed);
        if (elapsed >= maxSeconds) stop();
      }, 1000);
    } catch {
      setError("Mikrofona icazə verilmədi.");
    }
  }

  function stop() {
    if (timer.current) clearInterval(timer.current);
    if (recRef.current && recRef.current.state !== "inactive") recRef.current.stop();
    setRecording(false);
  }

  function play() {
    if (value) new Audio(value).play().catch(() => {});
  }

  return (
    <div className="rounded-2xl border-2 border-dashed border-indigo-200 bg-indigo-50 p-3">
      <div className="flex flex-wrap items-center gap-2">
        {!recording ? (
          <button
            type="button"
            onClick={start}
            className="rounded-full bg-rose-500 px-4 py-2 font-bold text-white shadow hover:bg-rose-600"
          >
            🎙️ {value ? "Yenidən yaz" : "Səsimi yaz"}
          </button>
        ) : (
          <button
            type="button"
            onClick={stop}
            className="animate-pulse rounded-full bg-slate-800 px-4 py-2 font-bold text-white"
          >
            ⏹️ Dayandır ({secs}s)
          </button>
        )}
        {value && !recording && (
          <>
            <button
              type="button"
              onClick={play}
              className="rounded-full bg-emerald-500 px-4 py-2 font-bold text-white hover:bg-emerald-600"
            >
              ▶️ Dinlə
            </button>
            <button
              type="button"
              onClick={() => onChange(null)}
              className="rounded-full bg-white px-4 py-2 font-semibold text-slate-600 ring-1 ring-slate-300 hover:bg-slate-50"
            >
              🗑️ Sil
            </button>
          </>
        )}
      </div>
      <p className="mt-2 text-xs text-slate-600">
        Uşağınız sizin səsinizi daha rahat qəbul edir. Maksimum {maxSeconds} saniyə.
      </p>
      {error && <p className="mt-1 text-sm font-semibold text-red-600">{error}</p>}
    </div>
  );
}
