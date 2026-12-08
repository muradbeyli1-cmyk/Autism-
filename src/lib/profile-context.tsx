"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { api, sendLog, type LogKind, type Profile } from "@/lib/api";
import { chime } from "@/lib/speech";

type Ctx = {
  profiles: Profile[];
  profile: Profile | null;
  loading: boolean;
  setActive: (id: number) => void;
  reload: () => Promise<void>;
  patchProfile: (id: number, body: Record<string, unknown>) => Promise<Profile>;
  createProfile: (body: Record<string, unknown>) => Promise<Profile>;
  removeProfile: (id: number) => Promise<void>;
  log: (kind: LogKind, label?: string, correct?: boolean, itemKey?: string) => void;
  sfx: (kind: "ok" | "no" | "win") => void;
};

const ProfileCtx = createContext<Ctx | null>(null);

export function ProfileProvider({ children }: { children: ReactNode }) {
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [activeId, setActiveId] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);

  const reload = useCallback(async () => {
    try {
      const list = await api<Profile[]>("/api/profiles");
      setProfiles(list);
      const saved = Number(localStorage.getItem("autismplus:profile"));
      setActiveId((cur) => {
        const want = cur ?? (saved || null);
        if (want && list.some((p) => p.id === want)) return want;
        return list[0]?.id ?? null;
      });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void reload();
  }, [reload]);

  const profile = useMemo(
    () => profiles.find((p) => p.id === activeId) ?? null,
    [profiles, activeId],
  );

  // Sensor rejimi (sakit rənglər, animasiyasız)
  useEffect(() => {
    document.documentElement.dataset.calm = profile?.settings.calmMode ? "1" : "0";
    document.documentElement.dataset.large = profile?.settings.tileSize === "large" ? "1" : "0";
  }, [profile?.settings.calmMode, profile?.settings.tileSize]);

  const setActive = useCallback((id: number) => {
    setActiveId(id);
    localStorage.setItem("autismplus:profile", String(id));
  }, []);

  const patchProfile = useCallback(async (id: number, body: Record<string, unknown>) => {
    const updated = await api<Profile>(`/api/profiles/${id}`, {
      method: "PATCH",
      body: JSON.stringify(body),
    });
    setProfiles((list) => list.map((p) => (p.id === id ? updated : p)));
    return updated;
  }, []);

  const createProfile = useCallback(
    async (body: Record<string, unknown>) => {
      const created = await api<Profile>("/api/profiles", { method: "POST", body: JSON.stringify(body) });
      setProfiles((list) => [...list, created]);
      setActive(created.id);
      return created;
    },
    [setActive],
  );

  const removeProfile = useCallback(
    async (id: number) => {
      await api(`/api/profiles/${id}`, { method: "DELETE" });
      setProfiles((list) => {
        const rest = list.filter((p) => p.id !== id);
        if (activeId === id) {
          const next = rest[0]?.id ?? null;
          setActiveId(next);
          if (next) localStorage.setItem("autismplus:profile", String(next));
        }
        return rest;
      });
    },
    [activeId],
  );

  const log = useCallback(
    (kind: LogKind, label = "", correct?: boolean, itemKey = "") => {
      if (profile) sendLog(profile.id, kind, label, correct, itemKey);
    },
    [profile],
  );

  const sfx = useCallback(
    (kind: "ok" | "no" | "win") => {
      if (profile?.settings.soundEffects !== false) chime(kind);
    },
    [profile?.settings.soundEffects],
  );

  const value: Ctx = {
    profiles,
    profile,
    loading,
    setActive,
    reload,
    patchProfile,
    createProfile,
    removeProfile,
    log,
    sfx,
  };

  return <ProfileCtx.Provider value={value}>{children}</ProfileCtx.Provider>;
}

export function useProfile(): Ctx {
  const v = useContext(ProfileCtx);
  if (!v) throw new Error("ProfileProvider tapılmadı");
  return v;
}
