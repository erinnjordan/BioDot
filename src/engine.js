// ---------- Rules: no drawing here ----------
// A map is 8 cells wide and up to 24 rows long. Start at the bottom, feed, then fruit on the sunlit stump at the top.
// Each move is one strand. Letting go moves you to its tip. If the strand closes a loop, the food inside is eaten.
// Stretch: a level step costs 1, each contour climbed costs 1 more, downhill and slug trails are free.
// Snow: about half the food, and you need nearly all of it. Slugs and frogs sleep, but the odd beetle does not.
// Habitats add one twist each. Rotten log: beetles, quicker than slugs. Glow bog: rain refills the mud. Lichen scree: sun costs double water.
// Water: every move dries you by 1, a bite by 2. Touching a puddle fills you up, once; then it is mud.
const C=8,R=24,N=C*R,LAST=150,MEAL=4,MERGE=2;
// Reach is biomass plus the height you rest at. Biomass grows by 1 for every 4 food, and by 2 when you merge with a dormant piece of your own kind.
const lift=(B,i)=>B.lv<3?0:B.h[i],reachOf=B=>B.mass+lift(B,B.s);
const stride=b=>b.k==='beetle'?3:1,biteOf=()=>2;
const hash=(a,b,s)=>{let h=Math.imul(a|0,374761393)^Math.imul(b|0,668265263)^Math.imul(s|0,1274126177);h=Math.imul(h^h>>>13,1103515245);h=Math.imul(h^h>>>15,2246822519);return((h^h>>>16)>>>0)/4294967296};
const smooth=t=>t*t*(3-2*t);
function noise(x,y,s){const a=Math.floor(x),b=Math.floor(y),u=smooth(x-a),v=smooth(y-b);return(hash(a,b,s)*(1-u)+hash(a+1,b,s)*u)*(1-v)+(hash(a,b+1,s)*(1-u)+hash(a+1,b+1,s)*u)*v}
const NB=[...Array(N)].map((_,i)=>{const r=i/C|0,c=i%C,o=r&1;return[[r,c-1],[r,c+1],[r+1,c+o-1],[r+1,c+o],[r-1,c+o-1],[r-1,c+o]].filter(([a,b])=>a>=0&&b>=0&&a<R&&b<C).map(([a,b])=>a*C+b)});
const EDGE=[...Array(N)].map((_,i)=>NB[i].length<6);
const AX=i=>{const r=i/C|0;return[i%C-((r-(r&1))>>1),r]},hexd=(a,b)=>{const[p,q]=AX(a),[u,v]=AX(b),x=p-u,y=q-v;return Math.max(Math.abs(x),Math.abs(y),Math.abs(x+y))};
const KINDS=['bacteria','yeast','oyster','algae'];
// name and rule of each stretch of six levels. Rules: 0 and 1 plain (one borrowed twist after level 30), 2 beetles, 3 rain, 4 sun, 5 snow, 6 a bit of everything
const LAND=[['Moss floor',0],['Leaf litter',1],['Rotten log',2],['Glow bog',3],['Lichen scree',4],['First snow',5],['Cherry blossom',1],['Violet heath',2],['Midnight spruce',3],['Red maple',4],['Silver birch',0],['Bluebell wood',1],['Burnt ground',2],['Alder swamp',3],['Polar night',5],['Starlit ferns',3],['Sand pines',4],['Red moon',2],['Cloud forest',3],['Amethyst wood',2],['Coral dawn',4],['Snowmelt',5],['Ink cap hollow',2],['Foxfire',3],['Old growth',6]];
const BIOMES=LAND.map(q=>q[0]),biomeOf=lv=>Math.floor((lv-1)/6)%BIOMES.length,ruleOf=lv=>LAND[biomeOf(lv)][1],snowy=lv=>ruleOf(lv)===5;
// which twist a level has: 2 beetles, 3 rain, 4 sun, 5 scarce food
const twist=lv=>{const r=ruleOf(lv);return r>1&&r<6?r:lv>30?2+Math.floor(hash(lv,8,5)*3):0};
const fed=B=>B.eaten>=B.need[0],stars=B=>B.need.filter(n=>B.eaten>=n).length;
const ground=t=>!t||t==='water'||t==='mud',open=(B,i)=>ground(B.t[i])&&!B.f[i]&&!B.slugs.some(b=>b.i===i)&&(i!==B.goal||fed(B));
const slick=(B,i)=>B.slugs.some(b=>b.tr.includes(i));
const stepCost=(B,a,b)=>{if(slick(B,b))return 0;const d=B.h[b]-B.h[a];return d>0?1+d:d<0?0:1};
const pathCost=(B,p)=>{let c=0;for(let k=1;k<p.length;k++)c+=stepCost(B,p[k-1],p[k]);return c};
// cells cut off from the outside by the strand
function inside(path){const v=new Uint8Array(N),q=[];for(const i of path)v[i]=2;for(let i=0;i<N;i++)if(EDGE[i]&&!v[i]){v[i]=1;q.push(i)}for(let k=0;k<q.length;k++)for(const j of NB[q[k]])if(!v[j]){v[j]=1;q.push(j)}const o=[];for(let i=0;i<N;i++)if(!v[i])o.push(i);return o}
// a loop holding two or more of one kind and no other food also draws in that kind from 3 cells around
function haul(B,cells){const f=cells.filter(i=>B.f[i]),k=f.length>1&&f.every(i=>B.f[i]===B.f[f[0]])?B.f[f[0]]:null;return{food:k?B.f.map((q,i)=>q===k&&f.some(j=>hexd(i,j)<=3)?i:-1).filter(i=>i>=0):f,pure:k,near:f}}
const SHAPES=(()=>{const D=[[1,0],[-1,0],[0,1],[0,-1],[1,-1],[-1,1]],norm=s=>{s=s.slice().sort((a,b)=>a[1]-b[1]||a[0]-b[0]);const[q,r]=s[0];return s.map(c=>[c[0]-q,c[1]-r])};let cur=[[[0,0]]],all=[...cur];for(let n=2;n<=5;n++){const m=new Map();for(const s of cur)for(const[q,r]of s)for(const[a,b]of D)if(!s.some(c=>c[0]===q+a&&c[1]===r+b)){const t=norm([...s,[q+a,r+b]]);m.set(t.join(),t)}cur=[...m.values()];all.push(...cur)}all.push(norm([[0,0],...D]));return all})();
const RINGS=SHAPES.map(s=>{const D=[[1,0],[-1,0],[0,1],[0,-1],[1,-1],[-1,1]],S=new Set(s.map(String)),m=new Map();for(const[q,r]of s)for(const[a,b]of D){const c=[q+a,r+b];if(!S.has(String(c)))m.set(String(c),c)}const all=[...m.values()],adj=(a,b)=>D.some(d=>a[0]+d[0]===b[0]&&a[1]+d[1]===b[1]),p=[all[0]],u=new Set([all[0]]);let n=0;const go=()=>{if(++n>4000)return false;if(p.length===all.length)return adj(p[p.length-1],p[0]);for(const c of all)if(!u.has(c)&&adj(p[p.length-1],c)){u.add(c);p.push(c);if(go())return true;p.pop();u.delete(c)}return false};return go()?p:null});
const LOOPS=[...Array(N)];function loopsAt(i){if(LOOPS[i])return LOOPS[i];const o=[],ax=(q,r)=>{const c=q+((r-(r&1))>>1);return r<0||r>=R||c<0||c>=C?-1:r*C+c},[q,r]=AX(i);SHAPES.forEach((s,k)=>{if(!RINGS[k])return;const cells=s.map(c=>ax(q+c[0],r+c[1]));if(cells.some(k=>k<0||EDGE[k]))return;o.push({cells,ring:RINGS[k].map(c=>ax(q+c[0],r+c[1]))})});return LOOPS[i]=o}
function reach(B){const RE=reachOf(B),d=new Int16Array(N).fill(99),p=new Int16Array(N).fill(-1),bk=[[B.s]];d[B.s]=0;for(let v=0;v<bk.length;v++){const q=bk[v]||[];for(let k=0;k<q.length;k++){const i=q[k];if(d[i]!==v)continue;for(const j of NB[i])if(open(B,j)){const w=v+stepCost(B,i,j);if(w<d[j]&&w<=RE){d[j]=w;p[j]=i;(bk[w]=bk[w]||[]).push(j)}}}}return{d,p}}
function ways(B,L,d){const RE=reachOf(B),o=[],g=L.ring,n=g.length;for(const s of[1,-1]){const w=[];let S=0;for(let k=0;k<n;k++){w[k]=stepCost(B,g[(k-s+n)%n],g[k]);S+=w[k]}for(let k=0;k<n;k++){const c=d[g[k]]+S-w[k];if(c<=RE)o.push([c,k,s])}}return o.sort((a,b)=>a[0]-b[0])}
function loops(B,rc=reach(B)){const o=[],sr=B.s/C|0;for(let a=Math.max(0,sr-11)*C;a<Math.min(R,sr+14)*C;a++)for(const L of loopsAt(a)){if(!L.cells.some(i=>B.f[i])||L.cells.includes(B.s)||L.ring.some(i=>rc.d[i]===99))continue;const w=ways(B,L,rc.d);if(w.length)o.push({L,w,h:haul(B,L.cells)})}return o}
function trace(B,L,w,rc){const S=new Set(L.ring),n=L.ring.length,o=[];for(const[,k,s]of w.slice(0,10)){const lead=[];for(let i=rc.p[L.ring[k]];i>=0;i=rc.p[i])lead.unshift(i);if(lead.some(i=>S.has(i)||L.cells.includes(i)))continue;o.push([...lead,...L.ring.map((_,j)=>L.ring[((k+s*j)%n+n)%n])]);if(o.length>3)break}return o}
// ---- slugs ----
const TURN=[[1,0],[0,1],[-1,1],[-1,0],[0,-1],[1,-1]];
const slugOk=(B,j,me)=>(!B.t[j]||B.t[j]==='mud')&&!B.f[j]&&j!==B.s&&j!==B.goal&&j!==B.frog&&!B.slugs.some(b=>b.i===j)&&!(me&&me===j);
function sluglead(B,b,to,gone){const d=new Map([[b.i,0]]),p=new Map(),q=[b.i];for(const i of q){if(d.get(i)>7)break;for(const j of NB[i]){if(j===to){const w=[];for(let k=i;k!==b.i;k=p.get(k))w.unshift(k);return w}if(!d.has(j)&&(slugOk(B,j)||gone&&gone.includes(j)||j===B.s&&j!==to)){d.set(j,d.get(i)+1);p.set(j,i);q.push(j)}}}return null}
// would a slug reach you if you stopped here?
function danger(B,end,gone){let n=0;for(const b of B.slugs)if(!b.full){const w=sluglead(B,b,end,gone);if(w&&w.length<=stride(b))n+=biteOf(b)}return n}
function slide(B,b,j){if(b.k!=='beetle')b.tr=[b.i,...b.tr.filter(k=>k!==j&&k!==b.i)].slice(0,6);const X=i=>i%C+((i/C|0)&1)/2;b.dir=X(j)>=X(b.i)?1:-1;b.i=j}
function crawl(B,b,rnd){const[q,r]=AX(b.i),go=a=>{const R1=r+TURN[a][1],c=q+TURN[a][0]+((R1-(R1&1))>>1);if(R1<1||R1>=B.rows-1||c<0||c>=C)return-1;const j=R1*C+c;return slugOk(B,j)&&!NB[B.s].includes(j)&&hexd(j,B.goal)>1?j:-1},o=[0,1,-1,2,-2,3].map(d=>(b.a+d+6)%6);if(rnd()<.25)o.unshift(o[1+Math.floor(rnd()*2)]);for(const a of o){const j=go(a);if(j<0||b.tr.slice(0,3).includes(j)&&a!==o[o.length-1])continue;b.a=a;slide(B,b,j);return true}return false}
// a frog hops up to 2 cells towards prey within 6, snaps up one animal within 2, then digests for 2 moves
function frogTurn(B,ev){if(B.frog<0||!B.slugs.length)return;if(B.sated){B.sated--;return}const near=()=>B.slugs.slice().sort((a,b)=>hexd(a.i,B.frog)-hexd(b.i,B.frog))[0],p=near(),d=hexd(p.i,B.frog);if(d>6)return;
  if(d>2){let to=-1,m=d;for(let i=0;i<B.rows*C;i++)if(hexd(i,B.frog)<=2&&!B.t[i]&&!B.f[i]&&i!==B.s&&i!==B.goal&&!B.frags.includes(i)&&!B.slugs.some(b=>b.i===i||b.tr.includes(i))&&!NB[B.s].includes(i)){const e=hexd(i,p.i);if(e<m){m=e;to=i}}if(to>=0){ev.hop={from:B.frog,to};B.t[B.frog]='';B.frog=to;B.t[to]='frog'}}
  if(hexd(p.i,B.frog)<=2){B.slugs=B.slugs.filter(b=>b!==p);ev.caught.push({...p});B.sated=2}}
// ---- one move ----
function play(B,path,rnd){const cells=path.length>5?inside(path):[],h=haul(B,cells),end=path[path.length-1],ev={cells:h.near.length?cells:[],food:h.food.map(i=>({i,k:B.f[i]})),pure:h.pure,walk:[],bites:[],caught:[]};
  const was=stars(B);for(const{i}of ev.food)B.f[i]=null;ev.grow=Math.floor((B.eaten+ev.food.length)/MEAL)-Math.floor(B.eaten/MEAL);B.eaten+=ev.food.length;ev.frags=B.frags.filter(i=>path.includes(i)||cells.includes(i));B.frags=B.frags.filter(i=>!ev.frags.includes(i));B.mass+=ev.grow+ev.frags.length*MERGE;ev.star=stars(B)>was;B.s=end;B.n++;ev.sun=path.some(i=>B.sun[i]);B.wet-=ev.sun?2:1;ev.drink=path.some(i=>B.t[i]==='water')&&B.wet<B.cap;ev.pool=[];if(ev.drink){B.wet=B.cap;const q=path.filter(i=>B.t[i]==='water');for(const i of q){if(ev.pool.includes(i))continue;ev.pool.push(i);for(const j of NB[i])if(B.t[j]==='water')q.push(j)}for(const i of ev.pool)B.t[i]='mud'}
  ev.win=end===B.goal;if(ev.win)return ev;
  if(B.rain&&--B.rain===0){B.rain=B.every;ev.rain=B.pools.filter(i=>B.t[i]==='mud');for(const i of ev.rain)B.t[i]='water';B.wet=B.t[B.s]==='water'?B.cap:Math.min(B.cap,B.wet+2)}
  for(const b of B.slugs.slice()){const via=[b.i],w=b.full?null:sluglead(B,b,B.s);if(b.full)b.full--;
    if(w){for(const j of w.slice(0,stride(b))){slide(B,b,j);via.push(j)}if(w.length<=stride(b)){b.full=5;B.wet-=biteOf(b);ev.bites.push({id:b.id,i:b.i,n:biteOf(b),k:b.k})}}else for(let k=0;k<(b.full||b.k==='beetle'?2:1);k++)if(crawl(B,b,rnd))via.push(b.i);
    if(via.length>1)ev.walk.push({id:b.id,via})}
  frogTurn(B,ev);
  ev.dry=B.wet<=0;return ev}
// ---- maps ----
const rowsOf=lv=>[12,14,16,16,18,18][lv-1]||18+2*Math.floor(hash(lv,3,91)*4);
// how many separate routes lead from start to stump (counts up to 4); food can be eaten away, so only terrain blocks
function routes(B){const ok=i=>ground(B.t[i]),used=new Set();let n=0;const go=NB[B.goal].filter(ok);while(n<4){const p=new Map(),q=[];for(const j of NB[B.s])if(ok(j)&&!used.has(j)){p.set(j,-1);q.push(j)}let hit=-1;for(const i of q){if(go.includes(i)){hit=i;break}for(const j of NB[i])if(j!==B.s&&j!==B.goal&&ok(j)&&!used.has(j)&&!p.has(j)){p.set(j,i);q.push(j)}}if(hit<0)break;for(let i=hit;i!==-1;i=p.get(i))used.add(i);n++}return n}
const TUNED=[[0,9],[0,7],[0,7],[0,7],[4,7],[4,7],[4,5],[2,7],[3,6],[1,6],[4,5],[2,5],[3,6],[1,7],[0,5],[2,7],[1,7],[2,7],[2,6],[1,4],[7,4],[1,5],[3,5],[4,5],[3,8],[1,8],[2,7],[6,8],[1,7],[7,6],[3,6],[1,7],[5,7],[2,4],[4,6],[1,5],[4,6],[5,4],[6,5],[2,5],[3,5],[1,6],[0,5],[0,5],[2,6],[1,6],[1,6],[1,6],[7,6],[2,5],[6,4],[6,6],[1,4],[1,4],[0,5],[3,5],[4,6],[1,8],[5,8],[6,5],[4,5],[5,6],[5,5],[4,7],[0,4],[1,5],[2,6],[4,4],[2,5],[1,6],[4,5],[6,6],[0,6],[7,4],[0,5],[2,6],[7,5],[0,6],[7,5],[8,4],[3,5],[13,5],[0,4],[13,6],[0,5],[5,6],[0,5],[4,6],[3,5],[2,7],[1,5],[6,4],[7,4],[0,4],[7,5],[15,4],[2,8],[2,5],[2,4],[10,6],[2,6],[6,6],[8,9],[4,5],[2,4],[0,6],[3,6],[1,7],[5,4],[2,4],[7,4],[2,4],[11,5],[3,6],[1,5],[5,5],[1,5],[4,6],[6,7],[1,5],[0,4],[5,6],[0,6],[1,5],[0,7],[8,5],[6,6],[2,6],[1,6],[3,6],[4,6],[5,6],[6,5],[1,4],[3,6],[5,5],[0,8],[3,6],[3,9],[10,6],[0,5],[4,4],[2,4],[9,4],[6,4],[9,4],[10,4],[5,5],[0,6],[1,4]]; // [terrain variant, water] per level, chosen by simulated play
const makeLevel=(lv,from,cap)=>{const B=genLevel(lv>LAST?37+(lv-LAST-1)%60:lv,from,cap);B.lv=lv;return B};
function genLevel(lv,from=(TUNED[lv-1]||[0,8])[0],cap=(TUNED[lv-1]||[0,8])[1]){for(let salt=from;;salt++){const s=lv*7919+salt*104729,q=k=>hash(k,lv,s),rows=rowsOf(lv);let g=1;const rnd=()=>hash(g++,lv,s+77);
  const tw=twist(lv),B={v:12,sated:0,mass:lv<3?12:10,frags:[],tw,rain:0,every:0,pools:[],sun:Array(N).fill(0),lv,salt,rows,s:0,goal:0,t:Array(N).fill(''),h:Array(N).fill(0),f:Array(N).fill(null),slugs:[],frog:-1,eaten:0,need:[],cap,wet:cap,n:0};
  B.s=C+2+Math.floor(q(1)*4);B.goal=(rows-2)*C+2+Math.floor(q(2)*4);
  for(let i=0;i<N;i++){const r=i/C|0,x=i%C+(r&1)/2;if(r>=rows){B.t[i]='off';B.h[i]=1;continue}B.h[i]=lv<3?1:Math.max(0,Math.min(4,Math.floor(((.82*noise(x/2.9,r/3.4,s)+.18*noise(x/1.5+40,r/1.7,s+5))-.24)*8.6)))}
  if(lv>2)for(const i of[B.goal,...NB[B.goal]])if(B.t[i]!=='off')B.h[i]=Math.max(2,B.h[i]);
  // puddles sit in hollows, spaced so that you must plan the dry stretches
  if(lv>1){const gap=lv<5?6:(tw===3?7.5:6.5)+q(5)*1.5;for(let r=lv===2?5:4+q(6)*2,k=0;r<rows-3;r+=gap,k++){const c=1+Math.floor((k%2?q(7):1-q(7))*.9*(C-2)+q(20+k)),i=Math.floor(r)*C+Math.min(C-2,c),pud=[i];for(const j of NB[i])if(q(40+k*7+pud.length)<.55&&pud.length<5)pud.push(j);for(const j of pud)if(j!==B.s&&hexd(j,B.goal)>2){B.t[j]='water';B.h[j]=0;for(const e of NB[j])if(!B.t[e])B.h[e]=Math.min(B.h[e],1+(lv>2&&q(300+e)<.4?1:0))}}}
  const rocks=lv<2?0:Math.round(rows*(.18+q(8)*.2));for(let k=0;k<rocks;k++){const i=Math.floor(rnd()*rows*C);if(!B.t[i]&&hexd(i,B.s)>1&&hexd(i,B.goal)>1)B.t[i]='rock'}
  if(tw===3){B.pools=B.t.map((t,i)=>t==='water'?i:-1).filter(i=>i>=0);B.every=B.rain=4+Math.floor(q(12)*2)}
  if(tw===4){const k=Math.round(rows/5.5);for(let j=0;j<k;j++){const r=3+Math.floor((j+.15+q(400+j)*.7)/k*(rows-6)),c=Math.floor(q(420+j)*C),m=r*C+c;for(let i=0;i<rows*C;i++)if(hexd(i,m)<=(q(440+j)<.5?2:1.5)&&ground(B.t[i])&&B.t[i]!=='water'&&hexd(i,B.s)>1&&hexd(i,B.goal)>1)B.sun[i]=1}
    // there is always a shaded way through
    const v=new Set([B.s]);for(const i of v)for(const j of NB[i])if(ground(B.t[j])&&!B.sun[j])v.add(j);if(!v.has(B.goal))continue}
  if(routes(B)<3)continue;
  {const d=field2(B,[B.s]);for(let i=0;i<rows*C;i++)if(ground(B.t[i])&&d[i]===99){B.t[i]='rock';B.h[i]=Math.max(1,B.h[i])}}
  const kinds=KINDS.filter(k=>k!=='algae'||ruleOf(lv)!==0).map((k,i)=>[lv===1?i:q(60+i),k]).sort((a,b)=>a[0]-b[0]).map(a=>a[1]).slice(0,lv<3?2:3),small=i=>{const v=[i];for(const a of v)for(const j of NB[a])if(B.f[j]&&!v.includes(j))v.push(j);return v.length<4},ok=i=>!B.t[i]&&!B.f[i]&&NB[i].length===6&&NB[i].every(j=>ground(B.t[j]))&&small(i)&&hexd(i,B.s)>1&&hexd(i,B.goal)>1;
  const cl=Math.round(rows/(tw===5?3.5:2.4));for(let k=0;k<cl;k++){const r=3+(k+.2+rnd()*.7)/cl*(rows-6),i=Math.floor(r)*C+1+Math.floor(rnd()*(C-2)),kd=kinds[Math.floor(rnd()*kinds.length)],near=[...Array(N).keys()].filter(j=>ok(j)&&hexd(i,j)<=2).map(j=>[hexd(i,j)+rnd()*1.6,j]).sort((a,b)=>a[0]-b[0]);const n=tw===5?2+Math.floor(rnd()*3):3+Math.floor(rnd()*3);let put=0;for(const[,j]of near)if(put<n&&ok(j)&&++put)B.f[j]=rnd()<.8?kd:kinds[Math.floor(rnd()*kinds.length)]}
  const F=B.f.filter(Boolean).length,share=lv<3?[.3,.5,.7]:lv<8?[.33,.52,.7]:lv<13?[.36,.56,.74]:tw===5?[.5,.72,.92]:[.36+Math.min(lv,80)*.001,.56+Math.min(lv,80)*.0006,.75];B.need=share.map(x=>Math.round(F*x));if(F<(tw===5?9:12))continue;
  const nb=tw===2?(lv>30&&q(13)<.4||lv%6===0?2:1):0,ns=tw===5?lv%6===0||lv>90&&q(9)<.45?1:0:lv<5?0:lv<9?1:lv%6===0?3:Math.max(nb,1+Math.floor(q(9)*2));for(let k=0;k<ns;k++){const sp=[...Array(rows*C).keys()].filter(i=>!B.t[i]&&!B.f[i]&&hexd(i,B.s)>7&&hexd(i,B.goal)>2&&B.slugs.every(b=>hexd(b.i,i)>5));if(!sp.length)break;const b={id:k+1,k:k<nb||tw===5?'beetle':'slug',i:sp[Math.floor(rnd()*sp.length)],dir:1,tr:[],a:Math.floor(rnd()*6),full:0};B.slugs.push(b);for(let j=0;j<5;j++)crawl(B,b,rnd)}
  if(lv===8||lv>9&&B.slugs.length>1&&q(11)<.6){const sp=[...Array(rows*C).keys()].filter(i=>!B.t[i]&&!B.f[i]&&!B.slugs.some(b=>hexd(b.i,i)<4)&&hexd(i,B.s)>4&&hexd(i,B.goal)>2&&(i%C)>0&&(i%C)<C-1&&!NB[i].some(j=>B.f[j])),by=i=>Math.min(...B.slugs.map(b=>hexd(b.i,i))),close=sp.filter(i=>by(i)<=6);if(close.length){sp.length=0;sp.push(...close)}if(sp.length){B.frog=sp[Math.floor(rnd()*sp.length)];B.t[B.frog]='frog';if(routes(B)<3)continue}}
  if(!patches(B).every(p=>p.ok))continue;
  // dormant pieces lie off the direct line, mostly on high ground
  if(lv>3){const n=rows>20?2:1;for(let k=0;k<n;k++){const lo=4+k*(rows-7)/n,hi=4+(k+1)*(rows-7)/n,sp=[];for(let i=Math.floor(lo)*C;i<Math.floor(hi)*C;i++)if(!B.t[i]&&!B.f[i]&&hexd(i,B.s)>3&&hexd(i,B.goal)>2&&!B.slugs.some(b=>b.i===i))sp.push([B.h[i]+Math.abs(i%C-3.5)*.45+q(500+i)*1.6,i]);sp.sort((a,b)=>b[0]-a[0]);if(sp.length)B.frags.push(sp[0][1])}}return B}}
function patches(B){const o=[],v=new Set();for(let i=0;i<N;i++)if(B.f[i]&&!v.has(i)){const c=[i];v.add(i);for(const a of c)for(const j of NB[a])if(B.f[j]&&!v.has(j)){v.add(j);c.push(j)}const ring=new Set();for(const a of c)for(const j of NB[a])if(!c.includes(j))ring.add(j);const L=c.flatMap(a=>loopsAt(a)).find(l=>l.cells.length===c.length&&l.cells.every(q=>c.includes(q)));let best=99;if(L&&[...ring].every(j=>ground(B.t[j])&&!B.f[j]))for(const s of[1,-1]){const n=L.ring.length,w=L.ring.map((g,k)=>{const d=B.h[g]-B.h[L.ring[(k-s+n)%n]];return d>0?1+d:d<0?0:1}),S=w.reduce((a,b)=>a+b);w.forEach((q,k)=>{best=Math.min(best,S-q-lift(B,L.ring[k]))})}o.push({c,cost:best,ok:best<=(B.lv<3?12:10)})}return o}
// ---- a planner: demo, hints and tests ----
function field2(B,from){const d=new Int16Array(N).fill(99),q=[];for(const i of from){d[i]=0;q.push(i)}for(const i of q)for(const j of NB[i])if(d[j]===99&&ground(B.t[j])){d[j]=d[i]+1;q.push(j)}return d}
function plan(B,greed=0,rnd=()=>.5,seen={}){const rc=reach(B),gd=field2(B,[B.goal]),pools=B.t.map((t,i)=>t==='water'?i:-1).filter(i=>i>=0),wd=pools.length?field2(B,pools):null,tries=d=>Math.ceil(d/7.5);
  let want=B.need[greed]-B.eaten;const spare=B.wet-tries(gd[B.s]),near=wd?tries(wd[B.s]):99;if(want>0&&stars(B)&&spare<=1&&near>=B.wet)want=0;
  const fl=B.frags.slice();for(let i=0;i<N;i++)if(B.f[i])for(const j of NB[i])if(open(B,j))fl.push(j);const fd=field2(B,fl),out=[],cand=[];
  const rate=(p,h)=>{const end=p[p.length-1];if(end===B.goal)return want<=0||stars(B)>greed?999:B.wet<3?60:-20;const drink=p.some(i=>B.t[i]==='water'),bit=danger(B,end,h&&h.near),w=Math.min(B.cap,(drink?B.cap:B.wet-(p.some(i=>B.sun[i])?2:1))+(B.rain===1?2:0))-bit;if(w<=0)return-900+w;
    let v=0;const got=h?h.food.length:0,home=want-got<=0&&B.eaten+got>=B.need[0],b1=home?tries(gd[end]):99,b2=wd&&!(drink&&wd[end]<3)?tries(wd[end]):99;if(w<Math.min(b1,b2))v-=30;else if(w===Math.min(b1,b2))v-=2;
    v+=Math.min(got,Math.max(0,want))*1.3+got*.1;if(want<=0)v+=(gd[B.s]-gd[end])*1.1;else{v+=(gd[B.s]-gd[end])*.16;if(!got)v+=(fd[B.s]-fd[end])*.35-1.2}
    v-=bit*3;if(!drink&&p.some(i=>B.sun[i]))v-=1.1;v+=B.frags.filter(i=>p.includes(i)).length*3.4+(want>0?B.h[end]*.3:0);if(drink)v+=(B.cap-B.wet)*1.1-2.5;return v-(seen[end]||0)*2.5+rnd()*.9};
  for(const o of loops(B,rc))cand.push([o.h.food.length+rnd()*.8+(o.h.pure?.3:0),o]);cand.sort((a,b)=>b[0]-a[0]);
  for(const[,o]of cand.slice(0,24))for(const p of trace(B,o.L,o.w,rc))out.push([rate(p,haul(B,inside(p))),p]);
  for(let i=0;i<N;i++)if(rc.d[i]<=reachOf(B)&&i!==B.s){const p=[];for(let k=i;k>=0;k=rc.p[k])p.unshift(k);if(p.length>5&&inside(p).some(j=>B.f[j]))continue;out.push([rate(p),p])}
  out.sort((a,b)=>b[0]-a[0]);return out.length?out[0][1]:null}
