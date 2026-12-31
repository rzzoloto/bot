import { drawFace, FACE_SIZE } from './face.js';
import { drawTool } from './tool.js';

// Холст: комната стримера, лицо и инструмент. Ввод пальцем или мышью.
export function createScene(canvas, { isLive, onFirstTouch }) {
  const ctx = canvas.getContext('2d');
  const tool = { x: 300, y: 390, pressed: false };
  let view = { w: 0, h: 0, scale: 1, dx: 0, dy: 0 };
  let pointerId = null;

  function resize() {
    const { width: w, height: h } = canvas.getBoundingClientRect();
    const ratio = Math.min(globalThis.devicePixelRatio || 1, 2);
    canvas.width = Math.round(w * ratio);
    canvas.height = Math.round(h * ratio);
    const scale = Math.min(w / FACE_SIZE.w, h / FACE_SIZE.h);
    view = { w, h, ratio, scale, dx: (w - FACE_SIZE.w * scale) / 2, dy: h - FACE_SIZE.h * scale };
  }

  function move(event) {
    const box = canvas.getBoundingClientRect();
    // На сенсорном экране петля чуть выше пальца, чтобы палец её не закрывал.
    const lift = event.pointerType === 'touch' ? 48 : 0;
    const x = (event.clientX - box.left - view.dx) / view.scale;
    const y = (event.clientY - box.top - lift - view.dy) / view.scale;
    tool.x = Math.min(FACE_SIZE.w, Math.max(0, x));
    tool.y = Math.min(FACE_SIZE.h, Math.max(0, y));
  }

  canvas.addEventListener('pointerdown', (event) => {
    if (pointerId !== null) return;
    pointerId = event.pointerId;
    canvas.setPointerCapture(pointerId);
    tool.pressed = true;
    move(event);
    onFirstTouch();
  });
  canvas.addEventListener('pointermove', (event) => {
    if (event.pointerId === pointerId) move(event);
  });
  const release = (event) => {
    if (event.pointerId !== pointerId) return;
    pointerId = null;
    tool.pressed = false;
  };
  canvas.addEventListener('pointerup', release);
  canvas.addEventListener('pointercancel', release);
  new ResizeObserver(resize).observe(canvas);
  resize();

  function draw(time) {
    ctx.setTransform(view.ratio, 0, 0, view.ratio, 0, 0);
    const wall = ctx.createLinearGradient(0, 0, 0, view.h);
    wall.addColorStop(0, isLive() ? '#4b2152' : '#2b2340');
    wall.addColorStop(1, '#1d1729');
    ctx.fillStyle = wall;
    ctx.fillRect(0, 0, view.w, view.h);
    // кольцевая лампа горит только в эфире
    ctx.beginPath();
    ctx.arc(view.w / 2, view.h * 0.45, Math.min(view.w, view.h) * 0.46, 0, Math.PI * 2);
    ctx.strokeStyle = isLive() ? 'rgba(255,238,220,.75)' : 'rgba(255,255,255,.08)';
    ctx.lineWidth = 12;
    ctx.stroke();

    ctx.translate(view.dx, view.dy);
    ctx.scale(view.scale, view.scale);
    drawFace(ctx, { blink: time % 3800 < 140 });
    drawTool(ctx, tool);
    requestAnimationFrame(draw);
  }
  requestAnimationFrame(draw);
}
