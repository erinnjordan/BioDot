// Joins src/ into one playable index.html. Run: node tools/build.js
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..'), read = f => fs.readFileSync(path.join(root, 'src', f), 'utf8');
const code = read('engine.js') + read('lang.js') + read('sprites.js') + read('biomes.js') + read('scenes.js') + read('game.js');
new Function(code); // stop here on a syntax error
const html = read('page.html').replace('/*CODE*/', () => code);
if (process.argv.includes('--check')) {
  if (fs.readFileSync(path.join(root, 'index.html'), 'utf8') !== html) { console.error('index.html is out of date. Run: node tools/build.js'); process.exit(1); }
  console.log('index.html is up to date');
} else { fs.writeFileSync(path.join(root, 'index.html'), html); console.log('Built index.html,', Math.round(html.length / 1024), 'KB'); }
