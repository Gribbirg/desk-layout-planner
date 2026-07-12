import { useEffect, useRef } from "react";
import { NUDGE_STEP, NUDGE_STEP_LARGE, ROTATE_STEP } from "../constants.js";

/**
 * Вешает глобальные клавиатурные шорткаты на document:
 * стрелки — сдвиг выделенного предмета (Shift — крупный шаг),
 * [ / ] — поворот, Delete/Backspace — удалить, Escape — снять выделение,
 * Ctrl/Cmd+D — дублировать, Ctrl/Cmd+Z / Ctrl/Cmd+Shift+Z (или +Y) — undo/redo.
 * События из полей ввода игнорируются. Флаг isFirst (не e.repeat) позволяет
 * контейнеру писать в историю один шаг на зажатие клавиши.
 */
export function useKeyboardShortcuts(handlers) {
  // Живая ссылка, чтобы не перевешивать слушатель на каждый рендер.
  const ref = useRef(handlers);
  ref.current = handlers;

  useEffect(() => {
    const isEditable = (el) =>
      el && (el.tagName === "INPUT" || el.tagName === "TEXTAREA" || el.tagName === "SELECT" || el.isContentEditable);

    const onKeyDown = (e) => {
      if (isEditable(e.target)) return;
      const h = ref.current;
      const mod = e.ctrlKey || e.metaKey;

      // e.code вместо e.key — чтобы шорткаты работали на любой раскладке.
      if (mod && e.code === "KeyZ") {
        e.preventDefault();
        if (e.shiftKey) h.onRedo(); else h.onUndo();
        return;
      }
      if (mod && e.code === "KeyY") { e.preventDefault(); h.onRedo(); return; }

      const uid = h.selectedUid;
      if (uid === null || uid === undefined) return;

      if (mod && e.code === "KeyD") { e.preventDefault(); h.onDuplicate(uid); return; }
      if (e.code === "BracketLeft")  { e.preventDefault(); h.onRotate(uid, -ROTATE_STEP, !e.repeat); return; }
      if (e.code === "BracketRight") { e.preventDefault(); h.onRotate(uid, ROTATE_STEP, !e.repeat); return; }

      const step = e.shiftKey ? NUDGE_STEP_LARGE : NUDGE_STEP;
      switch (e.key) {
        case "ArrowLeft":  e.preventDefault(); h.onNudge(uid, -step, 0, !e.repeat); break;
        case "ArrowRight": e.preventDefault(); h.onNudge(uid, step, 0, !e.repeat); break;
        case "ArrowUp":    e.preventDefault(); h.onNudge(uid, 0, -step, !e.repeat); break;
        case "ArrowDown":  e.preventDefault(); h.onNudge(uid, 0, step, !e.repeat); break;
        case "Delete":
        case "Backspace":  e.preventDefault(); h.onRemove(uid); break;
        case "Escape":     h.onDeselect(); break;
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);
}
