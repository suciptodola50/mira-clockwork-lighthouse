// Pointer and keyboard input. The canvas is letterboxed to the window, so a
// pointer position is mapped back into the fixed 1280x720 stage coordinates
// before anything else sees it. Clicks are queued once and taken by the loop.
import { FIELD } from './config.js';

export function stagePoint(canvas, clientX, clientY) {
  const rect = canvas.getBoundingClientRect();
  const scale = Math.min(rect.width / FIELD.width, rect.height / FIELD.height);
  const offsetX = (rect.width - FIELD.width * scale) / 2;
  const offsetY = (rect.height - FIELD.height * scale) / 2;
  return {
    x: (clientX - rect.left - offsetX) / scale,
    y: (clientY - rect.top - offsetY) / scale,
  };
}

export function attachInput(canvas, { onClick, onMove, onRestart }) {
  canvas.addEventListener('pointerdown', (event) => {
    const point = stagePoint(canvas, event.clientX, event.clientY);
    onClick(point);
  });
  canvas.addEventListener('pointermove', (event) => {
    const point = stagePoint(canvas, event.clientX, event.clientY);
    onMove(point);
  });
  window.addEventListener('keydown', (event) => {
    if (event.key === 'r' || event.key === 'R') onRestart();
  });
}
