// Fable 5 风格快切复刻 —— 像素划分版。
// 270×270 逻辑像素 ×4 → 1080×1080；cue 表驱动 64 镜（59 静帧 Ken Burns + 5 动画序列）。
// 一切画面是 T 的纯函数：禁 Math.random / Date.now / 跨帧状态。
export const W = 270, H = 270, SCALE = 4;
export const TOTAL = 20.48;

let cues = [];
const imgs = new Map();

function loadImg(src) {
  return new Promise((res, rej) => {
    const im = new Image();
    im.onload = () => res(im);
    im.onerror = () => rej(new Error('img fail: ' + src));
    im.src = src;
  });
}

export async function preload() {
  cues = await (await fetch('cues.json')).json();
  const jobs = [];
  for (const c of cues) {
    if (c.type === 'still') jobs.push(loadImg(c.img).then((im) => imgs.set(c.img, im)));
    else for (let i = 1; i <= c.n; i++) {
      const p = `${c.dir}/f${String(i).padStart(2, '0')}.png`;
      jobs.push(loadImg(p).then((im) => imgs.set(p, im)));
    }
  }
  await Promise.all(jobs);
}

export function renderAt(T) {
  const cv = document.getElementById('screen');
  const g = cv.getContext('2d');
  const t = ((T % TOTAL) + TOTAL) % TOTAL;
  let cue = cues[0];
  for (const c of cues) { if (t >= c.t0 && t < c.t1) { cue = c; break; } }
  g.imageSmoothingEnabled = false;
  g.clearRect(0, 0, cv.width, cv.height);
  if (cue.type === 'still') {
    const dur = cue.t1 - cue.t0;
    const amp = 0.09 * Math.min(dur / 1.8, 1);
    const p = Math.min(1, (t - cue.t0) / Math.max(dur, 0.001));
    const zin = (cue.t0 * 100) % 2 >= 1 ? 1 : 0; // 奇偶镜交替推/拉，确定于 cue 本身
    const z = 1 + (zin ? amp * (1 - p) : amp * p);
    const sw = Math.max(64, Math.round(W / z));
    const sx = Math.round((W - sw) / 2);
    const im = imgs.get(cue.img);
    if (im) g.drawImage(im, sx, sx, sw, sw, 0, 0, cv.width, cv.height);
  } else {
    const fi = Math.min(cue.n - 1, Math.floor((t - cue.t0) * cue.fps) + 1);
    const im = imgs.get(`${cue.dir}/f${String(fi).padStart(2, '0')}.png`);
    if (im) g.drawImage(im, 0, 0, W, W, 0, 0, cv.width, cv.height);
  }
}

export const loadFont = async () => {};
