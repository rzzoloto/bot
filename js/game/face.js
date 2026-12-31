// Оригинальный персонаж крупным планом. Рисуется в поле 400×500 единиц.
export const FACE_SIZE = { w: 400, h: 500 };

function ellipse(ctx, x, y, rx, ry, fill, rot = 0) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  ctx.fillStyle = fill;
  ctx.fill();
}

function line(ctx, points, color, width) {
  const [x1, y1, cx, cy, x2, y2] = points;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo(cx, cy, x2, y2);
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.stroke();
}

export function drawFace(ctx, { blink }) {
  // волосы сзади, шея, футболка
  ellipse(ctx, 200, 215, 178, 190, '#3b2a55');
  ctx.fillStyle = '#d99a7c';
  ctx.fillRect(150, 360, 100, 100);
  ellipse(ctx, 200, 515, 180, 80, '#5ee0c0');
  // уши и голова
  ellipse(ctx, 50, 250, 24, 38, '#e8ac8c');
  ellipse(ctx, 350, 250, 24, 38, '#e8ac8c');
  const skin = ctx.createRadialGradient(170, 200, 30, 200, 260, 210);
  skin.addColorStop(0, '#ffd3b6');
  skin.addColorStop(1, '#eeb091');
  ellipse(ctx, 200, 250, 152, 180, skin);
  // чёлка
  ctx.beginPath();
  ctx.moveTo(48, 215);
  ctx.bezierCurveTo(40, 30, 360, 20, 352, 215);
  ctx.bezierCurveTo(320, 110, 270, 140, 250, 100);
  ctx.bezierCurveTo(210, 155, 90, 115, 48, 215);
  ctx.fillStyle = '#4a3670';
  ctx.fill();
  // брови и глаза
  line(ctx, [98, 190, 132, 172, 166, 188], '#3b2a55', 9);
  line(ctx, [234, 188, 268, 172, 302, 190], '#3b2a55', 9);
  for (const x of [134, 266]) {
    if (blink) {
      line(ctx, [x - 24, 224, x, 236, x + 24, 224], '#3b2a55', 5);
    } else {
      ellipse(ctx, x, 224, 25, 19, '#fff');
      ellipse(ctx, x, 226, 11, 12, '#2b1d40');
      ellipse(ctx, x + 4, 221, 4, 4, '#fff');
    }
  }
  // нос, румянец, рот
  line(ctx, [196, 232, 180, 300, 204, 302], '#c98669', 5);
  ellipse(ctx, 108, 296, 30, 17, 'rgba(255,90,110,.18)');
  ellipse(ctx, 292, 296, 30, 17, 'rgba(255,90,110,.18)');
  line(ctx, [158, 350, 200, 378, 242, 350], '#a8505c', 8);
}
