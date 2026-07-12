import { useCallback, useRef, useState } from "react";
import { HISTORY_LIMIT } from "../constants.js";

/**
 * Владеет историей изменений раскладки: стеки past/future из снапшотов.
 * record() вызывается ПЕРЕД мутацией — запоминает состояние «до» и
 * обнуляет redo-ветку. undo/redo восстанавливают снапшоты через restore.
 */
export function useHistory(getSnapshot, restore) {
  // Живые ссылки на колбэки, чтобы undo/redo не замыкались на устаревшие
  // версии snapshot/applyLayout из прошлых рендеров.
  const getRef = useRef(getSnapshot);
  const restoreRef = useRef(restore);
  getRef.current = getSnapshot;
  restoreRef.current = restore;

  const [past, setPast] = useState([]);
  const [future, setFuture] = useState([]);

  const record = useCallback(() => {
    const snap = getRef.current();
    setPast((p) => [...p.slice(-(HISTORY_LIMIT - 1)), snap]);
    setFuture([]);
  }, []);

  const undo = useCallback(() => {
    if (!past.length) return;
    const prev = past[past.length - 1];
    const cur = getRef.current();
    setFuture((f) => [...f, cur]);
    setPast(past.slice(0, -1));
    restoreRef.current(prev);
  }, [past]);

  const redo = useCallback(() => {
    if (!future.length) return;
    const next = future[future.length - 1];
    const cur = getRef.current();
    setPast((p) => [...p, cur]);
    setFuture(future.slice(0, -1));
    restoreRef.current(next);
  }, [future]);

  return { record, undo, redo, canUndo: past.length > 0, canRedo: future.length > 0 };
}
