"use client";

import { useCallback, useEffect, useState } from "react";
import { api, type CustomCard } from "@/lib/api";

export function useCustomCards(profileId: number | undefined) {
  const [cards, setCards] = useState<CustomCard[]>([]);
  const [loaded, setLoaded] = useState(false);

  const reload = useCallback(async () => {
    if (!profileId) return;
    try {
      const rows = await api<CustomCard[]>(`/api/cards?profileId=${profileId}`);
      setCards(rows);
    } finally {
      setLoaded(true);
    }
  }, [profileId]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void reload();
  }, [reload]);

  return { cards, loaded, reload, setCards };
}
