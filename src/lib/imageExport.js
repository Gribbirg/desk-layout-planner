import { GRID_STEP, PNG_PIXEL_RATIO, PNG_PADDING } from "../constants.js";

// Цвета «физической» сцены — совпадают с DeskCanvas/DeskItem, одинаковы в обеих темах.
const DESK_GRADIENT = ["#3e2f1c", "#5a4230", "#4a3628"];
const DESK_BORDER = "#6b5540";
const GRID_COLOR = "rgba(255,255,255,0.08)";
const ITEM_BORDER = "rgba(255,255,255,0.12)";
const ITEM_LABEL_COLOR = "rgba(255,255,255,0.7)";
const MIN_SIZE_FOR_LABEL = 40; // px, как в DeskItem

function roundedRectPath(ctx, x, y, w, h, r) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}

/**
 * Рисует снапшот раскладки в canvas и скачивает как PNG.
 * labelForItem — колбэк (item) => строка подписи на текущем языке.
 * background — цвет полей вокруг стола (фон текущей темы).
 * Глушит собственные ошибки; возвращает false при неудаче.
 */
export function exportLayoutAsPng(snapshot, scale, labelForItem, background, fileName = "desk-layout.png") {
  try {
    const { deskW, deskH, deskR = 0, items = [] } = snapshot;
    const w = deskW * scale;
    const h = deskH * scale;

    const canvas = document.createElement("canvas");
    canvas.width = (w + PNG_PADDING * 2) * PNG_PIXEL_RATIO;
    canvas.height = (h + PNG_PADDING * 2) * PNG_PIXEL_RATIO;
    const ctx = canvas.getContext("2d");
    ctx.scale(PNG_PIXEL_RATIO, PNG_PIXEL_RATIO);

    ctx.fillStyle = background;
    ctx.fillRect(0, 0, w + PNG_PADDING * 2, h + PNG_PADDING * 2);
    ctx.translate(PNG_PADDING, PNG_PADDING);

    // Столешница
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, DESK_GRADIENT[0]);
    grad.addColorStop(0.4, DESK_GRADIENT[1]);
    grad.addColorStop(1, DESK_GRADIENT[2]);
    roundedRectPath(ctx, 0, 0, w, h, deskR * scale);
    ctx.fillStyle = grad;
    ctx.fill();
    ctx.strokeStyle = DESK_BORDER;
    ctx.lineWidth = 2;
    ctx.stroke();

    // Сетка, обрезанная по форме стола
    ctx.save();
    roundedRectPath(ctx, 0, 0, w, h, deskR * scale);
    ctx.clip();
    ctx.strokeStyle = GRID_COLOR;
    ctx.lineWidth = 0.5;
    for (let gx = GRID_STEP; gx < deskW; gx += GRID_STEP) {
      ctx.beginPath();
      ctx.moveTo(gx * scale, 0);
      ctx.lineTo(gx * scale, h);
      ctx.stroke();
    }
    for (let gy = GRID_STEP; gy < deskH; gy += GRID_STEP) {
      ctx.beginPath();
      ctx.moveTo(0, gy * scale);
      ctx.lineTo(w, gy * scale);
      ctx.stroke();
    }
    ctx.restore();

    // Предметы — в порядке массива (z-порядок), с поворотом вокруг центра
    for (const item of items) {
      const dw = item.w * scale;
      const dh = item.h * scale;
      const rad = ((item.rotation || 0) * Math.PI) / 180;
      ctx.save();
      ctx.translate((item.x + item.w / 2) * scale, (item.y + item.h / 2) * scale);
      ctx.rotate(rad);
      roundedRectPath(ctx, -dw / 2, -dh / 2, dw, dh, 4);
      ctx.fillStyle = item.color || "#6b5540";
      ctx.fill();
      ctx.strokeStyle = ITEM_BORDER;
      ctx.lineWidth = 1.5;
      ctx.stroke();

      const minSide = Math.min(dw, dh);
      const withLabel = minSide > MIN_SIZE_FOR_LABEL;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.font = `${minSide * 0.4}px 'IBM Plex Sans', system-ui, sans-serif`;
      ctx.fillText(item.emoji || "", 0, withLabel ? -minSide * 0.08 : 0);
      if (withLabel) {
        ctx.font = "9px 'IBM Plex Sans', system-ui, sans-serif";
        ctx.fillStyle = ITEM_LABEL_COLOR;
        ctx.fillText(labelForItem(item), 0, minSide * 0.28);
      }
      ctx.restore();
    }

    canvas.toBlob((blob) => {
      if (!blob) return;
      try {
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = fileName;
        a.click();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
      } catch {}
    }, "image/png");
    return true;
  } catch {
    return false;
  }
}
