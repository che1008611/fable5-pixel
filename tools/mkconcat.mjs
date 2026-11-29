import fs from 'fs';
import path from 'path';
const files = fs.readdirSync('assets/px').filter(f => f.endsWith('.png')).sort();
const lst = files.map(f => "file '" + path.resolve('assets/px', f).replace(/\\/g, '/') + "'").join('\n') + '\n';
fs.writeFileSync('concat.txt', lst);
console.log(files.length, 'files');
