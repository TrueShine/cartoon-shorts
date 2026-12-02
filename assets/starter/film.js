'use strict';

const canvas = document.querySelector('#film');
const ctx = canvas.getContext('2d');
const W = 1080, H = 1920;
const ink = '#263442', cream = '#fff2d6', orange = '#f3a44e';
const linear = (t, start, stop) => Math.max(0, Math.min(1, (t - start) / (stop - start)));
const smooth = (t, start, stop) => {
  const u = linear(t, start, stop);
  return u * u * (3 - 2 * u);
};
const pulse = (t, start, peak, stop) => smooth(t, start, peak) - smooth(t, peak, stop);
const lerp = (a, b, u) => a + (b - a) * u;

function path(shape, fill, width = 10, stroke = ink) {
  const p = new Path2D(shape);
  if (fill) { ctx.fillStyle = fill; ctx.fill(p); }
  if (width) { ctx.lineWidth = width; ctx.strokeStyle = stroke; ctx.stroke(p); }
}

function oval(x, y, rx, ry, fill, stroke = null, width = 10) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, 2 * Math.PI);
  ctx.fillStyle = fill;
  ctx.fill();
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.stroke(); }
}

function kitchen() {
  ctx.fillStyle = '#fff1c9';
  ctx.fillRect(0, 0, W, H);
  // The morning light is cut by the crossbar of an offscreen window.
  path('M0 395 L690 0 H920 L0 620 Z M0 680 L1000 0 H1080 V100 L0 846 Z', '#ffe5a6', 0);
  path('M0 1050 H1080 V1920 H0 Z', '#ffdda6', 0);
  path('M0 1050 H1080', null, 6, '#eaba88');
  path('M0 1393 H1080 V1920 H0 Z', '#a4d5c7', 0);
  path('M0 1393 H1080', null, 9, '#527d78');
  path('M0 1498 H1080 M0 1520 H1080', null, 6, '#88bdad');
  oval(540, 1384, 270, 34, '#e7ba83');
}

function fruit(x, y, rotation) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotation);
  path('M0 -37 C-60 -59 -78 4 -45 36 C-24 59 30 57 52 33 C80 0 56 -56 0 -37 Z', '#ff762e', 9);
  path('M-2 -35 Q5 -63 5 -67', null, 8);
  path('M1 -49 Q-38 -90 -59 -63 Q-39 -39 1 -49 Z', '#4c9771', 6);
  path('M-37 -11 Q-41 -2 -40 4', null, 8, '#ffcb7a');
  oval(35, 20, 4, 3, '#cd5127');
  oval(25, 27, 3, 2, '#cd5127');
  ctx.restore();
}

function catHead(t, headY, tilt) {
  const wide = pulse(t, 2.10, 2.45, 4.22);
  const pleased = smooth(t, 4.30, 4.78);
  const blink = pulse(t, 3.88, 4.02, 4.22);
  ctx.save();
  ctx.translate(540, headY);
  ctx.rotate(tilt);
  path('M-185 -90 L-201 -234 Q-201 -254 -180 -241 L-77 -170 Q0 -191 70 -170 L164 -245 Q184 -254 183 -223 L174 -106 Q218 -50 196 17 Q175 104 6 111 Q-153 115 -195 47 Q-230 -15 -185 -90 Z', orange);
  path('M-179 -203 L-171 -129 L-121 -156 Z M155 -203 L107 -161 L150 -139 Z', '#e98479', 0);
  path('M-52 -171 Q-47 -137 -29 -121 Q-17 -144 -20 -174 Z M7 -175 Q10 -143 28 -125 Q42 -145 40 -172 Z', '#cf743d', 0);
  path('M-169 30 Q-140 -22 -77 -4 Q-29 15 0 10 Q32 -7 84 -10 Q158 -19 175 35 Q144 98 0 104 Q-134 105 -169 30 Z', cream, 0);
  const lookUp = smooth(t, 2, 2.5) - .65 * pleased;
  for (const side of [-1, 1]) {
    const x = side * 79;
    if (pleased > .88 || blink > .78) {
      path('M' + (x - 19) + ' -44 q18 -24 38 -2', null, 10);
    } else {
      const height = (24 + 10 * wide) * (1 - .86 * blink) * (1 - .76 * pleased);
      oval(x, -49, 17 + 5 * wide, height, ink);
      oval(x - 4 - 4 * (1 - lookUp), -51 - height * .38, 4, Math.min(5, height * .35), '#fffaf0');
    }
    oval(side * 127, 0, 27, 10, '#f3b19a');
    path('M' + side * 139 + ' 7 l' + side * 70 + ' -14 m' + -side * 61 + ' 31 l' + side * 64 + ' 10', null, 5);
  }
  path('M-16 -10 Q0 -17 16 -10 Q7 8 0 7 Q-7 5 -16 -10 Z', '#ac6260', 5);
  if (wide > .72) oval(0, 34, 14, 19, ink);
  else path('M0 9 Q-2 36 -26 28 M0 9 Q5 37 29 26', null, 6);
  ctx.restore();
}

function frame(t) {
  if (canvas.width !== innerWidth || canvas.height !== innerHeight) {
    canvas.width = innerWidth;
    canvas.height = innerHeight;
  }
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.fillStyle = '#fff1c9';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  const scale = Math.min(canvas.width / W, canvas.height / H);
  ctx.setTransform(scale, 0, 0, scale, (canvas.width - W * scale) / 2, (canvas.height - H * scale) / 2);
  ctx.save();
  ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.clip();
  ctx.lineCap = ctx.lineJoin = 'round';
  kitchen();
  const windup = pulse(t, .55, 1.52, 2.08);
  const leap = pulse(t, 1.83, 2.30, 2.87);
  const impact = pulse(t, 3.88, 4.04, 4.33);
  const settle = smooth(t, 4.22, 4.70);
  const headY = 987 + 54 * windup - 68 * leap + 39 * impact;
  const tilt = -.10 * windup + .07 * leap + .032 * settle;

  // Draw limbs around the torso in a stable back-to-front order.
  ctx.save();
  ctx.translate(610, 1295);
  ctx.rotate(-.08 + .10 * windup + .12 * leap);
  path('M-4 -16 C108 -5 155 -32 160 -119 C163 -190 253 -197 247 -119 C239 14 129 94 17 66 Z', orange);
  path('M179 -154 Q198 -120 241 -119', null, 13, '#cb733c');
  ctx.restore();
  ctx.save();
  ctx.translate(540, 1373);
  ctx.scale(1 + .07 * windup, 1 - .09 * windup + .10 * leap);
  path('M-162 -35 Q-173 -158 -108 -332 Q-11 -399 103 -332 Q174 -201 161 -37 Q103 9 -2 9 Q-104 8 -162 -35 Z', orange);
  oval(0, -170, 104, 145, cream);
  oval(-104, -13, 65, 29, cream, ink);
  oval(105, -13, 65, 29, cream, ink);
  ctx.restore();
  const strike = pulse(t, 1.68, 2.06, 2.77);
  ctx.save();
  ctx.translate(440, 1103 + 24 * windup - 44 * leap);
  ctx.rotate(.15 - .36 * windup + 1.38 * strike);
  path('M-24 -16 Q-67 49 -94 103 Q-119 145 -74 159 Q-49 166 -27 133 L32 25', cream);
  ctx.restore();
  path('M620 1104 Q677 1159 664 1206 Q650 1233 619 1214 L584 1157', cream);
  catHead(t, headY, tilt);

  // The fruit leaves its starting point only once the paw reaches it.
  const flight = linear(t, 2.02, 3.95);
  const endY = headY - 220;
  const fruitX = lerp(298, 536, flight);
  const fruitY = lerp(1136, endY, flight) - 600 * 4 * flight * (1 - flight);
  path('M0 1187 L318 1187 L283 1225 H0 Z', '#d58b65', 8);
  if (t >= 2.02 && t < 2.48) {
    const streak = pulse(t, 2.03, 2.14, 2.48);
    ctx.save(); ctx.globalAlpha = streak;
    path('M236 1099 l-35 -33 M249 1070 l-15 -42 M211 1122 l-39 -8', null, 8, '#d88253');
    ctx.restore();
  }
  fruit(fruitX, fruitY, flight * Math.PI * 2 + .10 * impact);
  ctx.restore();
}

window.DUR = 6;
window.render = frame;
frame(0);
window.READY = true;

// Offline preview controls appear in file previews or with ?preview=1.
const seek = document.querySelector('#seek');
const play = document.querySelector('#play');
if (location.protocol === 'file:' || new URLSearchParams(location.search).get('preview') === '1') {
  document.querySelector('nav').hidden = false;
  let animation = 0;
  function pause() { cancelAnimationFrame(animation); animation = 0; play.textContent = '재생'; }
  play.onclick = () => {
    if (animation) { pause(); return; }
    if (+seek.value >= window.DUR) seek.value = 0;
    const started = performance.now() - Number(seek.value) * 1000;
    play.textContent = '정지';
    const tick = now => {
      const t = Math.min(window.DUR, (now - started) / 1000);
      seek.value = t; frame(t);
      if (t < window.DUR) animation = requestAnimationFrame(tick);
      else pause();
    };
    animation = requestAnimationFrame(tick);
  };
  seek.oninput = () => { pause(); frame(Number(seek.value)); };
}
window.addEventListener('resize', () => frame(Number(seek.value)));
