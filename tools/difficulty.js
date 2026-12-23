// Shows how often a careful bot gets all three fruiting bodies, in blocks of six levels. Run: node tools/difficulty.js [runs]
const g = require('./engine.js'), runs = +process.argv[2] || 8;
for (let a = 1; a <= g.LAST; a += 6) {
  let reach = 0, full = 0, n = 0; const end = Math.min(g.LAST, a + 5);
  for (let lv = a; lv <= end; lv++) for (let s = 1; s <= runs; s++) for (const aim of [0, 2]) {
    const Q = g.makeLevel(lv), seen = {}; let k = s * 997 + aim; const rnd = () => g.hash(k++, s, lv); if (!aim) n++;
    while (Q.n < 60) { seen[Q.s] = (seen[Q.s] || 0) + 1; const p = g.plan(Q, aim, rnd, seen); if (!p) break; const e = g.play(Q, p, rnd); if (e.win) { aim ? full += g.stars(Q) === 3 : reach++; break; } if (e.dry) break; }
  }
  console.log(`${String(a).padStart(2)}-${String(end).padEnd(2)} ${g.BIOMES[g.biomeOf(a)].padEnd(16)} reaches stump ${String(Math.round(reach / n * 100)).padStart(3)}%   all three ${String(Math.round(full / n * 100)).padStart(3)}%`);
}
