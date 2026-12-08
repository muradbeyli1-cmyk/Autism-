"use client";

import { useRef, useState } from "react";
import { Recorder } from "@/components/Recorder";
import { useProfile } from "@/lib/profile-context";
import { useCustomCards } from "@/lib/use-cards";
import { api, type CustomCard } from "@/lib/api";
import { EMOJI_PICKER } from "@/lib/content";

const CATS = [
  { id: "menim", name: "📷 Mənim kartlarım (hər yerdə)" },
  { id: "yemek", name: "🍎 Yemək" },
  { id: "insanlar", name: "👨‍👩‍👧 İnsanlar" },
  { id: "hisler", name: "😊 Hisslər" },
  { id: "fealiyyet", name: "🏃 Fəaliyyət (Danış)" },
  { id: "yerler", name: "🏠 Yerlər (Danış)" },
  { id: "ehtiyac", name: "🚽 Ehtiyaclar (Danış)" },
  { id: "esas", name: "⭐ Əsas sözlər (Danış)" },
  { id: "heyvan", name: "🐱 Heyvanlar (Öyrən)" },
  { id: "esya", name: "⚽ Əşyalar (Öyrən)" },
  { id: "neqliyyat", name: "🚗 Nəqliyyat (Öyrən)" },
  { id: "beden", name: "🖐️ Bədən (Öyrən)" },
  { id: "reng", name: "🎨 Rənglər (Öyrən)" },
];

// Şəkli kiçildir ki, verilənlər bazası şişməsin
function resizeImage(file: File, max = 320): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Şəkil oxunmadı"));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("Şəkil açılmadı"));
      img.onload = () => {
        const scale = Math.min(1, max / Math.max(img.width, img.height));
        const w = Math.round(img.width * scale);
        const h = Math.round(img.height * scale);
        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        canvas.getContext("2d")!.drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL("image/jpeg", 0.8));
      };
      img.src = reader.result as string;
    };
    reader.readAsDataURL(file);
  });
}

export function CardsManager() {
  const { profile } = useProfile();
  const { cards, reload } = useCustomCards(profile?.id);
  const [editing, setEditing] = useState<number | null>(null);
  const [label, setLabel] = useState("");
  const [emoji, setEmoji] = useState("⭐");
  const [category, setCategory] = useState("menim");
  const [image, setImage] = useState<string | null>(null);
  const [audio, setAudio] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  if (!profile) return null;

  function reset() {
    setEditing(null);
    setLabel("");
    setEmoji("⭐");
    setCategory("menim");
    setImage(null);
    setAudio(null);
    setError("");
    if (fileRef.current) fileRef.current.value = "";
  }

  function edit(c: CustomCard) {
    setEditing(c.id);
    setLabel(c.label);
    setEmoji(c.emoji);
    setCategory(c.category);
    setImage(c.imageData);
    setAudio(c.audioData);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function save(e: React.FormEvent) {
    e.preventDefault();
    if (!profile) return;
    if (!label.trim()) {
      setError("Kartın adını (sözü) yazın");
      return;
    }
    setBusy(true);
    setError("");
    try {
      const body = { label, emoji, category, imageData: image, audioData: audio };
      if (editing) {
        await api(`/api/cards/${editing}`, { method: "PATCH", body: JSON.stringify(body) });
      } else {
        await api("/api/cards", { method: "POST", body: JSON.stringify({ ...body, profileId: profile.id }) });
      }
      await reload();
      reset();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Xəta");
    } finally {
      setBusy(false);
    }
  }

  async function remove(id: number) {
    if (!confirm("Bu kartı silmək istəyirsiniz?")) return;
    await api(`/api/cards/${id}`, { method: "DELETE" });
    if (editing === id) reset();
    await reload();
  }

  return (
    <div className="space-y-4">
      <section className="rounded-3xl bg-indigo-50 p-4 ring-1 ring-indigo-200">
        <h2 className="text-xl font-extrabold">🎙️ Doğma səslə xüsusi kartlar</h2>
        <p className="text-slate-700">
          Uşağınızın sevdiyi oyuncağın, yaxınların və ya yerlərin şəklini yükləyin, öz səsinizlə sözü yazın.
          Kartlar “Danış”, “Öyrən” və “Oyunlar” bölmələrində görünəcək.
        </p>
      </section>

      <form onSubmit={save} className="space-y-4 rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
        <h3 className="text-lg font-extrabold">{editing ? "Kartı redaktə et" : "Yeni kart"}</h3>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="mb-1 block font-bold">Söz / ad</span>
            <input
              value={label}
              onChange={(e) => setLabel(e.target.value)}
              maxLength={60}
              placeholder="Məsələn: Maşın, Nənə, Mavi top"
              className="w-full rounded-2xl border-2 border-slate-200 px-4 py-3 text-lg"
            />
          </label>
          <label className="block">
            <span className="mb-1 block font-bold">Kateqoriya</span>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full rounded-2xl border-2 border-slate-200 bg-white px-4 py-3 text-lg"
            >
              {CATS.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div>
          <span className="mb-1 block font-bold">Şəkil (istəyə bağlı)</span>
          <div className="flex flex-wrap items-center gap-3">
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              onChange={async (e) => {
                const f = e.target.files?.[0];
                if (!f) return;
                try {
                  setImage(await resizeImage(f));
                } catch {
                  setError("Şəkil yüklənmədi");
                }
              }}
              className="max-w-full text-sm"
            />
            {image && (
              <>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={image} alt="Seçilmiş şəkil" className="h-20 w-20 rounded-2xl object-cover ring-2 ring-indigo-200" />
                <button
                  type="button"
                  onClick={() => {
                    setImage(null);
                    if (fileRef.current) fileRef.current.value = "";
                  }}
                  className="text-sm font-bold text-rose-600 underline"
                >
                  Şəkli sil
                </button>
              </>
            )}
          </div>
          <p className="mt-1 text-sm text-slate-500">Şəkil yoxdursa, aşağıdakı emoji göstəriləcək.</p>
        </div>

        <div>
          <span className="mb-1 block font-bold">Emoji</span>
          <div className="flex flex-wrap gap-1">
            {EMOJI_PICKER.map((e) => (
              <button
                type="button"
                key={e}
                onClick={() => setEmoji(e)}
                className={`h-11 w-11 rounded-xl text-2xl ${emoji === e ? "bg-indigo-100 ring-4 ring-indigo-400" : "bg-slate-50"}`}
              >
                {e}
              </button>
            ))}
          </div>
        </div>

        <div>
          <span className="mb-1 block font-bold">Səsiniz</span>
          <Recorder value={audio} onChange={setAudio} />
        </div>

        {error && <p className="font-semibold text-red-600">{error}</p>}

        <div className="flex gap-3">
          <button
            disabled={busy}
            className="rounded-2xl bg-indigo-600 px-6 py-3 text-lg font-extrabold text-white shadow disabled:opacity-60"
          >
            {editing ? "💾 Yadda saxla" : "➕ Kart əlavə et"}
          </button>
          {editing && (
            <button type="button" onClick={reset} className="rounded-2xl bg-white px-6 py-3 font-bold ring-1 ring-slate-300">
              Ləğv et
            </button>
          )}
        </div>
      </form>

      <section className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
        <h3 className="mb-3 text-lg font-extrabold">Mənim kartlarım ({cards.length})</h3>
        {cards.length === 0 ? (
          <p className="text-slate-500">Hələ xüsusi kart yaradılmayıb.</p>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {cards.map((c) => (
              <div key={c.id} className="flex items-center gap-3 rounded-2xl bg-slate-50 p-3 ring-1 ring-slate-200">
                {c.imageData ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={c.imageData} alt="" className="h-16 w-16 rounded-xl object-cover" />
                ) : (
                  <span className="flex h-16 w-16 items-center justify-center rounded-xl bg-white text-4xl">{c.emoji}</span>
                )}
                <div className="min-w-0 flex-1">
                  <div className="truncate font-extrabold">{c.label}</div>
                  <div className="text-xs text-slate-500">
                    {CATS.find((x) => x.id === c.category)?.name ?? c.category} {c.audioData ? "• 🎙️ səs var" : ""}
                  </div>
                  <div className="mt-1 flex gap-3 text-sm font-bold">
                    {c.audioData && (
                      <button onClick={() => new Audio(c.audioData!).play().catch(() => {})} className="text-emerald-600">
                        ▶️
                      </button>
                    )}
                    <button onClick={() => edit(c)} className="text-indigo-600">
                      ✏️ Dəyiş
                    </button>
                    <button onClick={() => remove(c.id)} className="text-rose-600">
                      🗑️
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
