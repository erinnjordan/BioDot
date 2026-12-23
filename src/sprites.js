// ---------- Pixel art ----------
const INK='#160c1e',P={k:'#2b2433',w:'#fff8e4',r:'#c9313d',R:'#ef6a58',d:'#7f1b38',b:'#7d4b2e',B:'#b87c48',n:'#4b2a22',y:'#f8cb35',o:'#e6862c',g:'#4d8a3e',G:'#8cc04e',e:'#2b5638',s:'#7f7b8c',S:'#bab6c0',q:'#4d485b',p:'#ea8ca4',c:'#f3dfb4',C:'#d2aa78',l:'#5a90d4',L:'#aadcf2',v:'#7a4ea0',V:'#bd8edb',a:'#a67a52',A:'#d8b184',x:'#8a5f3e',z:'#33487c',P:'#ffc0d0',t:'#3aa85c',T:'#8df07a',u:'#5673b8',U:'#9db8ee'};
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const BAY=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5].map(v=>(v+.5)/16),bay=(x,y)=>BAY[(y&3)*4+(x&3)];
function outline(c){const w=c.width+2,h=c.height+2,o=mk(w,h),q=o.getContext('2d');for(const[a,b]of[[0,1],[2,1],[1,0],[1,2]])q.drawImage(c,a,b);q.globalCompositeOperation='source-in';q.fillStyle=INK;q.fillRect(0,0,w,h);q.globalCompositeOperation='source-over';q.drawImage(c,1,1);return o}
function spr(rows,swap={}){const w=Math.max(...rows.map(r=>r.length)),c=mk(w,rows.length),q=c.getContext('2d');rows.forEach((r,y)=>[...r].forEach((ch,x)=>{if(ch==='.'||ch===' ')return;q.fillStyle=swap[ch]||P[ch];q.fillRect(x,y,1,1)}));return outline(c)}
const art={
beetle:[[
'...........k...',
'....nnnn....k..',
'..nnbbBBnn.k...',
'.nbbBBwBbbnnk..',
'.nbbbBBBbbnkkk.',
'nbbbbbbbbbnkkwk',
'nnbbbbbbbnnkkkk',
'.nnnnnnnnnkkk..',
'..k..k..k..k...',
'.k..k....k..k..'],[
'............k..',
'....nnnn...k...',
'..nnbbBBnn..k..',
'.nbbBBwBbbnnk..',
'.nbbbBBBbbnkkk.',
'nbbbbbbbbbnkkwk',
'nnbbbbbbbnnkkkk',
'.nnnnnnnnnkkk..',
'...k..k.k...k..',
'..k...k..k...k.']],
slug:[[
'..................k.',
'................k.k.',
'.......AAAA.....k.A.',
'....AAAACCAAA...AAA.',
'..AAACnACCnAAAAAACC.',
'.AACCnCCnCCACnACCkC.',
'AACCCCCnCCnCCCCCCCC.',
'aCCnCCCCCCCCCnCCCCc.',
'.aaaaaaaaaaaaaaaaa..'],[
'................k...',
'..............k.k...',
'......AAAAA...k.A...',
'...AAAACCCAA..AAA...',
'..AACnACCnAAAAACC...',
'.AACCnCCnCCACnCCkC..',
'.ACCCCCnCCnCCCCCCC..',
'.aCnCCCCCCCCCnCCCc..',
'..aaaaaaaaaaaaaaa...']],
louse:[[
'...sSSSs....',
'.qsSqSSqSs..',
'qsSqSSqSSqs.',
'qSsqSsqSsqSk',
'qssqssqssqkw',
'.qqqqqqqqqk.',
'.k.k.k.k.k.k'],[
'...sSSSs....',
'.qsSqSSqSs..',
'qsSqSSqSSqs.',
'qSsqSsqSsqSk',
'qssqssqssqkw',
'.qqqqqqqqqk.',
'k.k.k.k.k.k.']],
ball:[[
'..sSSs..',
'.sSqSSs.',
'sSqSSqSs',
'sqSSqSSs',
'qSsqSsqs',
'qsqssqsq',
'.qssqsq.',
'..qqqq..']],
tail:[[
'.......k.',
'..VVVV.k.',
'.VvVvVVVV',
'vVvVvVVwV',
'vvvvvvvv.',
'.k.k.k..k'],[
'......k..',
'..VVVV.k.',
'.VvVvVVVV',
'vVvVvVVwV',
'vvvvvvvv.',
'k..k..k.k']],
frog:[[
'...........GGG...',
'....ggGg..GwkGg..',
'..gGGGGGggGkkGGg.',
'.gGGbGGGGGGGGGGGg',
'gGbGGGGbGGGGGGGGk',
'gGGGbGGGGGGcccccc',
'ggGGGGgGGGGccccc.',
'gGGGGgeGGGcccccc.',
'eggGgeegGGcccc...',
'.eeegGGgeeGge....',
'..gGgGg..gGgGg...'],[
'.................',
'....ggGg...GGG...',
'..gGGGGGggGkkGg..',
'.gGGbGGGGGGGGGGg.',
'gGbGGGGbGGGGGGGGk',
'gGGGbGGGGGGcccccc',
'ggGGGGgGGGGcccccc',
'gGGGGgeGGGcccccc.',
'eggGgeegGGcccc...',
'.eeegGGgeeGge....',
'..gGgGg..gGgGg...']],
newt:[[
'..................kkk...',
'......kkkkkkkkk..kyykkk.',
'....kkkyykkkyykkkkkkkwkk',
'..kkkkkkkykkkkykkyykkkkk',
'kkkykkkkkkkkkkkkkkkykkk.',
'kykk.kkkkkkkkkkkkkkkk...',
'.kk...kk.......kk.......',
'.....yk.........ky......'],[
'..................kkk...',
'......kkkkkkkkk..kyykkk.',
'....kkkyykkkyykkkkkkkwkk',
'.kkkkkkkkykkkkykkyykkkkk',
'kykykkkkkkkkkkkkkkkykkk.',
'kkkk.kkkkkkkkkkkkkkkk...',
'.......kk.....kk........',
'........ky...yk.........']],
yeast:[[
'...cww....',
'..cwwwc...',
'..cwwCccw.',
'.ccCCcwwwc',
'cwwcccwwCc',
'cwwwccCCC.',
'ccwCCcw...',
'.CCC.CC...']],
cap:[[
'....rrRr....',
'..rRRwwRrr..',
'.rRwRRRRrrr.',
'rRRRRwwRrwrd',
'rwRRRwwrrrrd',
'rrRrrrrrwrdd',
'.dccccccccd.',
'...dcwwCd...',
'....cwwC....',
'....cwwC....',
'...ccwwCC...']],
berry:[[
'....G.g....',
'..gGgGGg...',
'...gGgG....',
'..rrRgrrr..',
'.rRRRyRrrr.',
'.rRyRRRryr.',
'.rRRRyRrrd.',
'.rryRRRrrd.',
'..rrRyrrd..',
'...rrrrd...',
'....rdd....']],
firefly:[[
'..k...k..',
'...k.k...',
'..CCCCC..',
'.CnCCCnC.',
'.xxxkxxx.',
'.xxakxax.',
'.xxakxax.',
'.xxakxax.',
'.xxxkxxx.',
'..xxkxx..',
'..yyyyy..',
'..ywwwy..',
'...yyy...']],
bacteria:[[
'...pPp.....',
'..pPwPp.pp.',
'..pPPpr.pPp',
'...prr.ppPr',
'.ppp...pwPr',
'pPwPp..pPpr',
'pPPPprp.rr.',
'pPPprpPp...',
'.prr.pwPr..',
'.....pPpr..',
'......rr...']],
algae:[[
'...tTt.....',
'..tTwTt.tt.',
'.tTTTTttTTt',
'.tTtTTTTwTt',
'tTwTtTTTTte',
'tTTTTtTTtTe',
'ttTTwTTtTTe',
'.etTTTTTte.',
'..eetTwTe..',
'....eTTe...',
'.....ee....']],
oyster:[[
'...uuUUu...',
'..uUUwUUu..',
'.uUUUUUUUu.',
'uUUwUUUUuzu',
'uuUUUUuuzUU',
'.wcccccwuUw',
'..wcwcw.cwc',
'uUUucw.cwc.',
'UUwUUu.cw..',
'.wcwcwcwc..',
'...cwcwc...']],
bramble:[[
'....g.G....',
'...GgGg....',
'..g.gG.g...',
'..vVvvVv...',
'.vVwVvVVv..',
'.VvVvVwVvz.',
'.vVVvVvVvz.',
'.vvVwVvVzz.',
'..vVvVvzz..',
'...vvvzz...',
'....zz.....']],
spore:[[
'..yyy..',
'.ywwyo.',
'ywwyyoo',
'ywyyyoo',
'yyyyooo',
'.yooob.',
'..ooo..']],
moth:[[
'S.....S',
'SS...SS',
'cSS.SSc',
'.cSqSc.',
'..SqS..'],[
'.......',
'..S.S..',
'.SS.SS.',
'.cSqSc.',
'..SqS..']]};
const SP={};for(const k in art)SP[k]=art[k].map(f=>spr(f));
SP.capb=[spr(art.cap[0],{r:'#3b63b8',R:'#6fa8ea',d:'#27346f',w:'#e8fbff'})];SP.capo=[spr(art.cap[0],{r:'#c2702a',R:'#eba94e',d:'#74371c',w:'#ffe9b0'})];SP.caps=[spr(art.cap[0],{r:'#9a7a5c',R:'#cdb08a',d:'#5e4538'})];
const CAPS=0;
const FS={bacteria:SP.bacteria[0],yeast:SP.yeast[0],oyster:SP.oyster[0],algae:SP.algae[0]};
SP.fruit=[spr(['..yyyy..','.ywwyyo.','ywwyyyoo','ywyyyyoo','yyyyyooo','yyyyoooo','.yyoooo.','..oooo..','...bb...','...bb...','...bb...','..bbb...','..bb....','..bb....']),spr(['..qqqq..','.q....q.','q......q','q......q','q......q','q......q','.q....q.','..qqqq..','...qq...','...qq...','...qq...','..qqq...','..qq....','..qq....'])];
// shaded blob: light falls from the upper left, tones are dithered
function ball(q,cx,cy,rx,ry,t,f){for(let y=Math.floor(cy-ry);y<=cy+ry;y++)for(let x=Math.floor(cx-rx);x<=cx+rx;x++){const a=(x+.5-cx)/rx,b=(y+.5-cy)/ry,d=a*a+b*b;if(d>1)continue;let l=.52-a*.34-b*.46-d*.16+(bay(x,y)-.5)*.2;const o=f&&f(a,b,x,y,l);if(o===0)continue;q.fillStyle=o||t[Math.max(0,Math.min(t.length-1,Math.floor(l*t.length)))];q.fillRect(x,y,1,1)}}
function draw2(w,h,fn){const c=mk(w,h);fn(c.getContext('2d'));return outline(c)}
const rockT=[['#3d3948','#5a5566','#7d788a','#a5a0ae','#cbc7cf'],['#4a3a36','#6a554c','#8f776a','#b59c8a','#d6c2ae'],['#4a3a36','#6a554c','#8f776a','#b59c8a','#d6c2ae'],['#262c50','#384270','#525f92','#7886b4','#a6b2d4'],['#47424f','#67616d','#8c8590','#b4adb4','#dcd6d6']],mossT=['#2f5a34','#4d8a3e','#7ab04a','#a6cf62'];
SP.rock=rockT.map((t,b)=>draw2(24,18,q=>{ball(q,8,12,7,5.5,t);ball(q,15,9.5,8,8,t,(x,y,X,Y,l)=>y<-.25+.25*Math.sin(X*1.3)&&b!==4?mossT[Math.max(0,Math.min(3,Math.floor(l*3.6)))]:b===4&&hash(X>>1,Y>>1,3)>.8?'#e6a03c':null);ball(q,20.5,14,3,3,t)}));
SP.stump=[draw2(24,22,q=>{const bk=['#3a241f','#553529','#754c36','#966747'];for(let y=7;y<20;y++)for(let x=3-(y>16?y-16:0);x<21+(y>16?y-16:0);x++){const l=1-(x-3)/18,n=hash(x,y>>2,4);q.fillStyle=bk[Math.max(0,Math.min(3,Math.floor(l*3.2+n*1.3-.5)))];if(y<18||x%4)q.fillRect(x,y,1,1)}
  for(let y=1;y<13;y++)for(let x=2;x<22;x++){const a=(x+.5-12)/9.5,b=(y+.5-7)/5.2,d=Math.hypot(a,b);if(d<1){q.fillStyle=d>.86?'#6b4631':['#c79a63','#e2bd84'][Math.floor(d*8+Math.sin(x)*.3)&1];q.fillRect(x,y,1,1)}}
  for(const[x,y,w]of[[1,13,6],[3,16,5]]){q.fillStyle='#e6862c';q.fillRect(x,y,w,1);q.fillStyle='#ffd08a';q.fillRect(x,y+1,w-1,1)}q.fillStyle='#7ab04a';for(let x=12;x<20;x++)if(hash(x,2,8)>.35)q.fillRect(x,2+(x%3),2,1+(x%2))})];
const stool=(cap,sp,st,g)=>draw2(24,24,q=>{ball(q,12,17,3,6.5,st);ball(q,12,9,11,8.5,cap,(a,b,x,y)=>b>.42?0:[[5,6,2],[12,4,2.4],[18,8,1.9],[9,10,1.7],[14,10,1.4]].some(([X,Y,R])=>Math.hypot(x+.5-X,(y+.5-Y)*1.3)<R)?sp:null);q.fillStyle=g;q.fillRect(3,12,18,1);q.fillRect(5,13,14,1);ball(q,4.5,20,1.4,3,st);ball(q,4.5,17.5,3.4,2.6,cap,(a,b)=>b>.5?0:null)});
SP.shroom=[stool(['#7f1b38','#a8243c','#c9313d','#ea5a4e','#ff9478'],'#fff8e4',['#b79a78','#dcc6a0','#fff1d0'],'#e8d2a8'),stool(['#70351c','#9a4e20','#c97a2c','#eeb04c','#ffd98a'],'#ffe9b0',['#b79a78','#dcc6a0','#fff1d0'],'#c99b62'),stool(['#5e4538','#7f6048','#a8875f','#ceb086','#ecd8b0'],'#f8ecd0',['#b79a78','#dcc6a0','#fff1d0'],'#8b6b4e'),stool(['#1d4a86','#2574ae','#37a5c8','#6fdcdf','#c6fff0'],'#f2ffe8',['#4a78a8','#86c4d8','#d4fff4'],'#9ff5ea'),stool(['#70351c','#9a4e20','#c97a2c','#eeb04c','#ffd98a'],'#ffe9b0',['#b79a78','#dcc6a0','#fff1d0'],'#c99b62')];
// ferns: arching fronds, four sway frames
const FG=[['#1f4a30','#35713a','#5b9a40','#94c654'],['#5a2e1c','#8d4a22','#c07a30','#e8b04c'],['#2c4a34','#4a7040','#76964e','#a9bd6c'],['#173a5c','#23608a','#3c94a8','#7ed8cc'],['#4a4a3c','#6d6a4a','#98905a','#c8be78']];
const fernOf=g=>[0,1,2,1].map(sw=>{const c=mk(34,26),q=c.getContext('2d');for(const[d,H,W]of[[0,22,1],[-1,20,8],[1,20,8],[-1,14,13],[1,14,13],[-1,7,14],[1,7,14]]){const n=20,dir=d||1;let lx=17,ly=25;for(let i=0;i<=n;i++){const t=i/n,X=17+dir*W*Math.sin(t*1.45)*(d?1:.6)+(sw-1)*t*t*1.4,Y=25-H*Math.sin(t*2.05)*1.05,w=Math.round(4.4*Math.sin(Math.PI*Math.min(1,.18+t*.86)));const a=Math.atan2(Y-ly,X-lx)+1.57;if(i%2)for(const s of[-1,1])for(let k=1;k<=w;k++){q.fillStyle=g[Math.max(0,Math.min(3,(s<0?2:1)+(k===w?1:0)-(H>18?1:0)))];q.fillRect(Math.round(X+Math.cos(a)*k*s-Math.sin(a)*k*-.45),Math.round(Y+Math.sin(a)*k*s+k*.3),1,1)}q.fillStyle=g[0];q.fillRect(Math.round(X),Math.round(Y),1,1);lx=X;ly=Y}}return outline(c)});
SP.fern=FG.map(fernOf);
// 5x7 numerals for things that float over the board
const F5={0:'01110100011001110101110011000101110',1:'00100011000010000100001000010001110',2:'01110100010000100110010001000011111',3:'11110000010000101110000010000111110',4:'00010001100101010010111110001000010',5:'11111100001111000001000011000101110',6:'01110100001000011110100011000101110',7:'11111000010001000100010000100001000',8:'01110100011000101110100011000101110',9:'01110100011000101111000010000101110','+':'00000001000010011111001000010000000','-':'00000000000000011111000000000000000',x:'00000000001000101010001000101010001','!':'00100001000010000100001000000000100'};
const txtC={};function text(s,col){const k=s+col;if(txtC[k])return txtC[k];const c=mk(s.length*6-1,7),q=c.getContext('2d');q.fillStyle=col;[...s].forEach((ch,i)=>[...(F5[ch]||'')].forEach((b,j)=>{if(b==='1')q.fillRect(i*6+j%5,j/5|0,1,1)}));return txtC[k]=outline(c)}
// ---------- Wood and its fungi ----------
const BARK=['#33211d','#4c3128','#684434','#855c44','#a37a5a'];
function bark(q,x0,y0,w,h,flip){for(let y=0;y<h;y++)for(let x=0;x<w;x++){const l=flip?1-y/h:1-x/w,n=flip?hash(x>>2,y,4):hash(x,y>>2,4);q.fillStyle=BARK[Math.max(0,Math.min(4,Math.floor(l*3.4+n*1.5-.4)))];q.fillRect(x0+x,y0+y,1,1)}}
// turkey tail: a thin fan with coloured bands
function fan(q,cx,cy,r){const b=['#4a3a4c','#8a5a3a','#5d6f8c','#b5793f','#7a4630','#d9b27a','#fff3d6'];for(let y=-r;y<=Math.ceil(r*.45);y++)for(let x=-r;x<=r;x++){const d=Math.hypot(x,(y-r*.3)*1.25)/r;if(d>1.02||y>r*.4)continue;q.fillStyle=b[Math.min(6,Math.floor(d*7))];q.fillRect(cx+x,cy+y,1,1)}q.fillStyle=INK+'99';q.fillRect(cx-r+1,cy+Math.ceil(r*.45),r*2-1,1)}
// chicken of the woods: thick orange shelves with a sulphur rim
function shelf(q,cx,cy,w){for(let y=0;y<5;y++)for(let x=-w;x<=w;x++){const e=1-(x*x)/(w*w+1);if(y<2-e*2||y>2+e*2.4)continue;q.fillStyle=y>=1.4+e*2?'#fff08a':y>=.6+e*1.6?'#ffd23c':(x+y)%5===0?'#ffb057':x<0?'#ff9a3c':'#ea7424';q.fillRect(cx+x,cy+y,1,1)}q.fillStyle=INK+'88';q.fillRect(cx-w+2,cy+5,w*2-3,1)}
const logS=f=>draw2(30,20,q=>{bark(q,1,8,25,11,1);ball(q,25.5,13.5,3.6,5.6,['#8a6242','#b98d60','#d8b483','#edd2a4']);q.fillStyle='#8a6242';for(const[a,b]of[[25,11],[27,13],[25,16],[24,13]])q.fillRect(a,b,1,1);q.fillStyle='#7ab04a';for(let x=2;x<24;x++)if(hash(x,1,8)>.55)q.fillRect(x,7+(x%2),1,2);f(q)});
SP.log=[logS(q=>{fan(q,6,7,5);fan(q,14,5,5);fan(q,20,9,4);fan(q,11,12,4)}),logS(q=>{shelf(q,8,3,6);shelf(q,14,7,7);shelf(q,7,11,5)}),logS(q=>{fan(q,17,6,5);fan(q,9,9,5);fan(q,20,12,3)})];
const snagS=f=>draw2(24,46,q=>{bark(q,5,6,14,38);for(let x=5;x<19;x++){const h=Math.floor(hash(x>>1,3,7)*7);q.clearRect(x,0,1,h+2);if(h<5)bark(q,x,h+2,1,6)}q.fillStyle=BARK[1];for(const[x,y,w]of[[3,42,3],[18,41,4],[2,44,5],[18,43,5]])q.fillRect(x,y,w,2);q.fillStyle=BARK[0];q.fillRect(10,22,4,6);q.fillRect(11,21,2,8);f(q)});
SP.snag=[snagS(q=>{shelf(q,15,12,7);shelf(q,9,18,6);shelf(q,16,25,7);shelf(q,8,33,6)}),snagS(q=>{fan(q,8,13,5);fan(q,15,17,5);fan(q,7,22,4);fan(q,15,29,5);fan(q,8,35,5)})];
SP.tt=[draw2(18,14,q=>{fan(q,6,6,5);fan(q,12,5,5);fan(q,9,10,5)})];SP.cow=[draw2(20,17,q=>{shelf(q,8,1,6);shelf(q,11,6,8);shelf(q,7,11,6)})];
