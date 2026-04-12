import { useEffect, useState } from "react";
import { loadSavesFromStorage, writeSavesToStorage } from "../lib/storage.js";

/**
 * Управляет списком именованных сохранений в localStorage.
 * Принимает колбэк applyLayout для загрузки снапшота в рабочее состояние.
 */
export function useSaves(applyLayout) {
  const [saves, setSaves] = useState(() => loadSavesFromStorage());

  useEffect(() => { writeSavesToStorage(saves); }, [saves]);

  const saveLayout = (name, snapshot) => {
    const trimmed = name.trim();
    if (!trimmed) return;
    setSaves((prev) => {
      const existing = prev.findIndex((s) => s.name === trimmed);
      const entry = {
        id: existing >= 0 ? prev[existing].id : Date.now(),
        name: trimmed,
        savedAt: new Date().toISOString(),
        data: snapshot,
      };
      if (existing >= 0) { const next = [...prev]; next[existing] = entry; return next; }
      return [entry, ...prev];
    });
  };

  const loadSave = (id) => {
    const s = saves.find((x) => x.id === id);
    if (s) applyLayout(s.data);
  };

  const deleteSave = (id) => {
    setSaves((prev) => prev.filter((s) => s.id !== id));
  };

  return { saves, saveLayout, loadSave, deleteSave };
}
