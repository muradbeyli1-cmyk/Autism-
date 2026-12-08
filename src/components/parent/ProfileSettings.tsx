"use client";

import { useState } from "react";
import { ProfileForm } from "@/components/ProfileForm";
import { useProfile } from "@/lib/profile-context";

export function ProfileSettings() {
  const { profile, profiles, setActive, patchProfile, createProfile, removeProfile } = useProfile();
  const [adding, setAdding] = useState(false);
  const [msg, setMsg] = useState("");
  if (!profile) return null;

  return (
    <div className="space-y-4">
      <section className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
        <h2 className="mb-3 text-xl font-extrabold">Profillər</h2>
        <div className="flex flex-wrap gap-2">
          {profiles.map((p) => (
            <button
              key={p.id}
              onClick={() => setActive(p.id)}
              className={`flex items-center gap-2 rounded-2xl px-4 py-2 font-bold ${
                p.id === profile.id ? "bg-indigo-100 ring-4 ring-indigo-400" : "bg-slate-50 ring-1 ring-slate-200"
              }`}
            >
              <span className="text-3xl">{p.avatar}</span>
              {p.name}
            </button>
          ))}
          <button
            onClick={() => setAdding((v) => !v)}
            className="rounded-2xl bg-emerald-50 px-4 py-2 font-bold text-emerald-700 ring-1 ring-emerald-200"
          >
            ➕ Yeni profil
          </button>
        </div>
      </section>

      {adding && (
        <section className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
          <h2 className="mb-3 text-xl font-extrabold">Yeni profil</h2>
          <ProfileForm
            submitLabel="Profil yarat"
            onSubmit={async (d) => {
              await createProfile(d);
              setAdding(false);
              sessionStorage.removeItem("autismplus:unlocked:new");
            }}
          />
        </section>
      )}

      <section className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
        <h2 className="mb-3 text-xl font-extrabold">
          {profile.avatar} {profile.name} – məlumatları redaktə et
        </h2>
        <ProfileForm
          key={profile.id}
          hidePin
          initial={{ name: profile.name, age: profile.age, avatar: profile.avatar, level: profile.level }}
          submitLabel="💾 Yadda saxla"
          onSubmit={async (d) => {
            await patchProfile(profile.id, { name: d.name, age: d.age, avatar: d.avatar, level: d.level });
            setMsg("Yadda saxlanıldı ✅");
            setTimeout(() => setMsg(""), 2500);
          }}
        />
        {msg && <p className="mt-2 font-bold text-green-600">{msg}</p>}
      </section>

      <section className="rounded-3xl bg-rose-50 p-5 ring-1 ring-rose-200">
        <h2 className="mb-2 text-xl font-extrabold text-rose-800">⚠️ Təhlükəli zona</h2>
        <p className="mb-3 text-rose-900">
          Profil silindikdə bütün kartlar, cədvəl və hesabat məlumatları həmişəlik silinir.
        </p>
        <button
          onClick={async () => {
            if (confirm(`${profile.name} profili və bütün məlumatları silinsin?`)) {
              await removeProfile(profile.id);
            }
          }}
          className="rounded-2xl bg-rose-600 px-5 py-3 font-extrabold text-white"
        >
          🗑️ Profili sil
        </button>
      </section>
    </div>
  );
}
