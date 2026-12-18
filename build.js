// Builds the _site folder that GitHub Pages publishes.
// Scans ./syllabus for PDF/Word files and writes files.json automatically.
const fs = require('fs');
const path = require('path');

const SRC = 'syllabus';
const OUT = '_site';
const OK = new Set(['.pdf', '.doc', '.docx']);

fs.mkdirSync(SRC, { recursive: true });
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(path.join(OUT, SRC), { recursive: true });

const files = fs.readdirSync(SRC)
  .filter((n) => OK.has(path.extname(n).toLowerCase()))
  .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }))
  .map((n) => {
    fs.copyFileSync(path.join(SRC, n), path.join(OUT, SRC, n));
    return {
      file: n,
      title: path.basename(n, path.extname(n)),
      ext: path.extname(n).slice(1).toLowerCase(),
      size: fs.statSync(path.join(SRC, n)).size,
    };
  });

fs.writeFileSync(path.join(OUT, 'files.json'), JSON.stringify(files));
fs.copyFileSync('index.html', path.join(OUT, 'index.html'));
console.log('Built site with ' + files.length + ' file(s).');
