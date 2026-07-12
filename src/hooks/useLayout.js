import { useCallback, useRef, useState } from "react";
import { SNAP_STEP, DUPLICATE_OFFSET } from "../constants.js";

/**
 * Владеет состоянием рабочей области: размерами стола, списком предметов,
 * выделением и привязкой к сетке. Экспортирует чистые действия для
 * контейнера и компонентов.
 */
export function useLayout() {
  const [deskW, setDeskW] = useState(140);
  const [deskH, setDeskH] = useState(70);
  const [deskR, setDeskR] = useState(2);
  const [items, setItems] = useState([]);
  const [selected, setSelected] = useState(null);
  const [snap, setSnap] = useState(false);
  const uidRef = useRef(0);

  const addItem = useCallback((catItem) => {
    const uid = uidRef.current++;
    setItems((prev) => [
      ...prev,
      { ...catItem, uid, x: deskW / 2 - catItem.w / 2, y: deskH / 2 - catItem.h / 2, rotation: 0 },
    ]);
    setSelected(uid);
  }, [deskW, deskH]);

  const moveItem = useCallback((uid, x, y) => {
    const nx = snap ? Math.round(x / SNAP_STEP) * SNAP_STEP : x;
    const ny = snap ? Math.round(y / SNAP_STEP) * SNAP_STEP : y;
    setItems((p) => p.map((it) => (it.uid === uid ? { ...it, x: nx, y: ny } : it)));
  }, [snap]);

  const nudgeItem = useCallback((uid, dx, dy) => {
    setItems((p) => p.map((it) => (it.uid === uid ? { ...it, x: it.x + dx, y: it.y + dy } : it)));
  }, []);

  const removeItem = useCallback((uid) => {
    setItems((p) => p.filter((it) => it.uid !== uid));
    setSelected(null);
  }, []);

  const duplicateItem = useCallback((uid) => {
    const src = items.find((it) => it.uid === uid);
    if (!src) return;
    const newUid = uidRef.current++;
    setItems((prev) => [
      ...prev,
      { ...src, uid: newUid, x: src.x + DUPLICATE_OFFSET, y: src.y + DUPLICATE_OFFSET },
    ]);
    setSelected(newUid);
  }, [items]);

  const rotateItem = useCallback((uid, deg) => {
    setItems((p) => p.map((it) => (it.uid === uid ? { ...it, rotation: (it.rotation || 0) + deg } : it)));
  }, []);

  const moveZUp = useCallback((uid) => {
    setItems((p) => {
      const idx = p.findIndex((i) => i.uid === uid);
      if (idx < p.length - 1) { const n = [...p]; [n[idx], n[idx + 1]] = [n[idx + 1], n[idx]]; return n; }
      return p;
    });
  }, []);

  const moveZDown = useCallback((uid) => {
    setItems((p) => {
      const idx = p.findIndex((i) => i.uid === uid);
      if (idx > 0) { const n = [...p]; [n[idx], n[idx - 1]] = [n[idx - 1], n[idx]]; return n; }
      return p;
    });
  }, []);

  const applyLayout = useCallback((data) => {
    if (data.deskW) setDeskW(data.deskW);
    if (data.deskH) setDeskH(data.deskH);
    if (data.deskR != null) setDeskR(data.deskR);
    if (Array.isArray(data.items)) {
      setItems(data.items);
      uidRef.current = Math.max(0, ...data.items.map((i) => i.uid || 0)) + 1;
    }
    setSelected(null);
  }, []);

  const snapshot = useCallback(
    () => ({ deskW, deskH, deskR, items }),
    [deskW, deskH, deskR, items],
  );

  return {
    deskW, setDeskW,
    deskH, setDeskH,
    deskR, setDeskR,
    items,
    selected, setSelected,
    snap, setSnap,
    addItem, moveItem, nudgeItem, removeItem, duplicateItem, rotateItem, moveZUp, moveZDown,
    applyLayout, snapshot,
  };
}
