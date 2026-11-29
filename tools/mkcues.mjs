import fs from 'fs';
const segs = JSON.parse(fs.readFileSync('segments.json', 'utf8'));
const SEQ = { '13.125': 0, '13.875': 1, '14.708': 2, '16.167': 3, '18.583': 4 };
const DUR = 20.48;
const cues = [];
for (let i = 0; i < segs.length; i++) {
  const [t0, t1] = segs[i];
  const t1c = i === segs.length - 1 ? DUR : t1;
  if (SEQ[t0.toFixed(3)] !== undefined) {
    const dir = 'assets/seq/s0' + SEQ[t0.toFixed(3)];
    const frames = fs.readdirSync(dir).filter(f => f.endsWith('.png')).length;
    cues.push({ t0, t1: t1c, type: 'seq', dir, fps: 12, n: frames });
  } else {
    cues.push({ t0, t1: t1c, type: 'still', img: 'assets/px/k' + String(i).padStart(3, '0') + '.png' });
  }
}
fs.writeFileSync('cues.json', JSON.stringify(cues, null, 1));
console.log('cues:', cues.length, '| stills:', cues.filter(c => c.type === 'still').length, '| seqs:', cues.filter(c => c.type === 'seq').length);
