// Петля-экстрактор: первый инструмент. Характеристики и улучшения появятся на этапе 2.
export function drawTool(ctx, { x, y, pressed }) {
  ctx.save();
  ctx.translate(x, y);
  if (pressed) {
    ctx.beginPath();
    ctx.ellipse(0, 4, 24, 16, 0, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(150,50,60,.22)';
    ctx.fill();
    ctx.scale(0.93, 0.93);
  }
  ctx.rotate(0.6);
  ctx.lineCap = 'round';
  const metal = ctx.createLinearGradient(-6, 0, 6, 0);
  metal.addColorStop(0, '#6f7c8c');
  metal.addColorStop(0.5, '#f4f8ff');
  metal.addColorStop(1, '#7b8899');
  ctx.strokeStyle = metal;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.ellipse(0, 0, 11, 14, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(0, 14);
  ctx.lineTo(0, 60);
  ctx.stroke();
  ctx.lineWidth = 14;
  ctx.beginPath();
  ctx.moveTo(0, 66);
  ctx.lineTo(0, 150);
  ctx.stroke();
  ctx.restore();
}
