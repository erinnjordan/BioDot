// Checks every level. Run: node tools/check.js
// A level passes when it has 3 separate routes to the stump, no cut-off ground, food that can all be circled, and a bot can finish it.
const g = require('./engine.js');
// The icons in Story and levels come from a table in src/game.js, which has to match the levels.
const HAS = require('fs').readFileSync(require('path').join(__dirname, '../src/game.js'), 'utf8').match(/const HAS='(\w+)'/)[1];
let failed = 0;
for (let lv = 1; lv <= g.LAST; lv++) {
  const B = g.makeLevel(lv), bad = [], has = k => B.slugs.some(s => s.k === k);
  if (parseInt(HAS[lv - 1], 16) !== (B.sun.some(x => x) ? 1 : 0) + (B.every ? 2 : 0) + (has('slug') ? 4 : 0) + (has('beetle') ? 8 : 0)) bad.push('icons do not match');
  if (g.routes(B) < 3) bad.push('fewer than 3 routes');
  if (!g.patches(B).every(p => p.ok)) bad.push('food that cannot be circled');
  const d = g.field2(B, [B.s]);
  for (let i = 0; i < B.rows * g.C; i++) if (g.ground(B.t[i]) && d[i] === 99) { bad.push('cut-off ground'); break; }
  let won = false;
  for (let seed = 1; seed <= 10 && !won; seed++) {
    const Q = g.makeLevel(lv), seen = {}; let k = seed * 997;
    const rnd = () => g.hash(k++, seed, lv);
    while (Q.n < 60) {
      seen[Q.s] = (seen[Q.s] || 0) + 1;
      const p = g.plan(Q, 0, rnd, seen); if (!p) break;
      if (g.pathCost(Q, p) > g.reachOf(Q)) { bad.push('bot overreached'); break; }
      const e = g.play(Q, p, rnd); if (e.win) { won = true; break; } if (e.dry) break;
    }
  }
  if (!won) bad.push('bot never finished it');
  if (bad.length) { failed++; console.log(`Level ${lv}: ${bad.join(', ')}`); }
}
console.log(failed ? `${failed} levels failed` : `All ${g.LAST} levels pass`);
process.exit(failed ? 1 : 0);
