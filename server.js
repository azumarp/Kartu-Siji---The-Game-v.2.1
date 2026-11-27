const http=require('http'),fs=require('fs'),path=require('path'),{WebSocketServer}=require('ws');
const DEF={max:4,mode:0,cap:500,rw:3,hand:7,cw:3,cp:2,tt:30,pt:120,mN:1,mS:1,mV:1,mD:1,mF:1,stk:1};
const RNG={max:[2,4],mode:[0,1],cap:[50,5000],rw:[1,20],hand:[3,15],cw:[1,10],cp:[1,4],tt:[0,300],pt:[10,600],mN:[0,1],mS:[0,1],mV:[0,1],mD:[0,1],mF:[0,1],stk:[0,1]};
const CN={R:'Red',Y:'Yellow',G:'Green',B:'Blue'};
const val=c=>c[1]==='D'?2:c[1]==='F'?4:0;
const pts=c=>/\d/.test(c[1])?+c[1]:c[0]==='W'?50:20;
const shuf=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
function firstOK(s,c){return s.pend?val(c)>=s.pv&&val(c)>0:c[0]==='W'||c[0]===s.col||c[1]===s.top[1]}
function multiOK(s,cs){if(cs.length<2)return true;if(s.pend)return false;const v=cs[0][1];if(cs.some(c=>c[1]!==v))return false;
  const k=/\d/.test(v)?'mN':{S:'mS',V:'mV',D:'mD',F:'mF'}[v];return !!(k&&s.cfg[k])}
function valid(s,idx){const p=s.pl[s.turn],cs=idx.map(i=>p.h[i]);
  if(!cs.length||cs.some(c=>!c)||new Set(idx).size!==idx.length)return false;
  if(s.drew&&(idx.length!==1||idx[0]!==s.drewIdx))return false;
  return firstOK(s,cs[0])&&multiOK(s,cs)}
function Game(){
  const S={ph:'lobby',cfg:{...DEF},pl:[],draw:[],disc:[],q:0,ck:0,np:0,dir:1,turn:0,log:'',pend:0,pv:0,drew:false,call:null,pause:null,duel:null};
  const G={S,out(){}};let tm=null,pm=null,rem=0,dt=null,dpk={},drem=0;
  const now=()=>Date.now(),nxt=(k=1)=>((S.turn+S.dir*k)%S.pl.length+S.pl.length)%S.pl.length;
  function bcast(){S.q++;S.dn=S.draw.length;
    S.tms=S.ph==='play'&&S.cfg.tt?(S.pause?rem:S.duel?drem:Math.max(0,S.tdl-now())):0;
    S.pms=S.pause?Math.max(0,S.pause.until-now()):0;S.dms=S.duel?Math.max(0,S.duel.until-now()):0;G.out()}
  function arm(ms){clearTimeout(tm);tm=null;if(S.ph!=='play'||!S.cfg.tt)return;ms=ms==null?S.cfg.tt*1000:ms;S.tdl=now()+ms;tm=setTimeout(tout,ms)}
  function adv(k){S.turn=nxt(k);S.drew=false;arm()}
  function draw(p,n){for(let i=0;i<n;i++){if(!S.draw.length){const t=S.disc.pop();S.draw=shuf(S.disc);S.disc=[t]}if(!S.draw.length)break;p.h.push(S.draw.pop())}}
  function tout(){if(S.ph!=='play'||S.pause||S.duel)return;const p=S.pl[S.turn];
    if(S.pend){draw(p,S.pend);S.pend=0}else if(!S.drew)draw(p,1);
    S.log=p.n+' ran out of time';adv(1);bcast()}
  function pause(n,auto){if(S.pause||S.duel||S.ph!=='play')return;rem=S.cfg.tt?Math.max(0,S.tdl-now()):0;clearTimeout(tm);S.call=null;
    S.pause={n,auto,until:now()+S.cfg.pt*1000};clearTimeout(pm);pm=setTimeout(()=>resume('Pause time ended, game resumes'),S.cfg.pt*1000);
    S.log=auto?n+' lost connection. Game paused':n+' paused the game';bcast()}
  function resume(m){if(!S.pause)return;clearTimeout(pm);S.pause=null;if(S.cfg.tt)arm(rem||S.cfg.tt*1000);S.log=m||'Game resumed';bcast()}
  function startRound(){
    let d=[];for(const c of 'RYGB'){d.push(c+'0');for(let n=1;n<=9;n++)d.push(c+n,c+n);for(const v of 'SVD')d.push(c+v,c+v)}
    for(let i=0;i<4;i++)d.push('WW','WF');shuf(d);
    S.pl.forEach(p=>{p.h=[]});S.draw=d;S.disc=[];S.pl.forEach(p=>draw(p,S.cfg.hand));
    let c;do{c=S.draw.pop();if(!/\d/.test(c[1])){S.draw.unshift(c);c=null}}while(!c);
    S.disc=[c];S.top=c;S.col=c[0];S.dir=1;S.turn=Math.floor(Math.random()*S.pl.length);
    S.pend=0;S.pv=0;S.drew=false;S.call=null;S.win=null;S.pause=null;clearTimeout(pm);S.ph='play';arm();
    S.log='New round! Top card is '+CN[c[0]]+' '+c[1];bcast()}
  function penal(pid,n){const p=S.pl.find(x=>x.id===pid);if(p){draw(p,n);S.log=p.n+' forgot to call SIJI and draws '+n}S.call=null}
  function endRound(p,n,last){
    let sum=0;if(S.cfg.mode)sum=1;else S.pl.forEach(o=>{if(o!==p)sum+=o.h.reduce((a,c)=>a+pts(c),0)});p.s+=sum;
    if(val(last)){draw(S.pl[nxt()],S.pend+val(last)*n);S.pend=0}
    clearTimeout(tm);clearTimeout(pm);clearTimeout(dt);S.duel=null;S.pause=null;S.call=null;S.win=p.id;S.ph=p.s>=(S.cfg.mode?S.cfg.rw:S.cfg.cap)?'match':'round';S.log=p.n+' wins the round'+(S.cfg.mode?'':' and scores '+sum);bcast()}
  const nm=id=>(S.pl.find(x=>x.id===id)||{}).n;
  function endDuel(){clearTimeout(dt);S.duel=null;if(S.cfg.tt)arm(drem||S.cfg.tt*1000)}
  function duelStart(a,b){drem=S.cfg.tt?Math.max(0,S.tdl-now()):0;clearTimeout(tm);dpk={};S.call=null;
    S.duel={a,b,st:'choose',until:now()+5000,got:[],rd:0};dt=setTimeout(duelSubmit,5000);S.log=nm(b)+' caught '+nm(a)+'!';bcast()}
  function duelSubmit(){if(!S.duel||S.duel.st!=='choose')return;const a=S.duel.a;penal(a,S.cfg.cp);S.log=nm(a)+' submitted and draws '+S.cfg.cp;endDuel();bcast()}
  function rpsOpen(){S.duel.st='rps';S.duel.until=now()+3000;S.duel.got=[];dpk={};clearTimeout(dt);dt=setTimeout(rpsEnd,3000);bcast()}
  function rpsEnd(){const d=S.duel;if(!d||d.st!=='rps')return;clearTimeout(dt);const pa=dpk[d.a],pb=dpk[d.b],beats={R:'S',S:'P',P:'R'};let w;
    if(!pa)w='b';else if(!pb)w='a';else if(pa===pb){d.rd++;S.log='Tie! Go again';return rpsOpen()}else w=beats[pa]===pb?'a':'b';
    if(w==='a')S.log=nm(d.a)+' won the challenge and draws nothing!';
    else{draw(S.pl.find(x=>x.id===d.a),S.cfg.cp*2);S.log=nm(d.a)+' lost the challenge and draws '+S.cfg.cp*2}
    d.st='result';d.pk={a:pa||'-',b:pb||'-'};d.w=w;d.until=now()+2500;dt=setTimeout(()=>{endDuel();bcast()},2500);bcast()}
  G.join=(id,n)=>{const p=S.pl.find(x=>x.id===id);if(p){if(p.off)G.setOff(id,false);else bcast();return true}
    if(S.ph!=='lobby'||S.pl.length>=S.cfg.max)return false;S.pl.push({id,n,h:[],s:0,off:false});bcast();return true};
  G.setOff=(id,off)=>{const p=S.pl.find(x=>x.id===id);if(!p||!!p.off===off)return;p.off=off;
    if(off&&S.ph==='play'&&!S.pause)setTimeout(()=>{if(p.off&&S.ph==='play'&&!S.pause)pause(p.n,true)},2500);
    else if(!off&&S.pause&&S.pause.auto&&!S.pl.some(x=>x.off))return resume(p.n+' is back. Game resumed');
    bcast()};
  G.act=a=>{
    const hostId=S.pl[0]&&S.pl[0].id,me=S.pl.find(x=>x.id===a.id);if(!me)return;
    if(a.t==='cfg'){if(a.id!==hostId||S.ph!=='lobby'||!RNG[a.k])return;const[l,h]=RNG[a.k];S.cfg[a.k]=Math.max(l,Math.min(h,Math.round(+a.v)||l));while(S.pl.length>S.cfg.max)S.pl.pop();return bcast()}
    if(a.t==='start'){if(a.id===hostId&&S.ph==='lobby'&&S.pl.length>=2)startRound();return}
    if(a.t==='next'){if(a.id===hostId&&(S.ph==='round'||S.ph==='match')){if(S.ph==='match')S.pl.forEach(p=>p.s=0);startRound()}return}
    if(a.t==='pause')return pause(me.n,false);
    if(a.t==='resume')return resume(me.n+' resumed the game');
    if(S.duel){const d=S.duel;
      if(a.t==='duel'&&d.st==='choose'&&a.id===d.a){clearTimeout(dt);if(a.c==='challenge')rpsOpen();else duelSubmit()}
      else if(a.t==='rps'&&d.st==='rps'&&(a.id===d.a||a.id===d.b)&&'RPS'.includes(a.c)&&!dpk[a.id]){dpk[a.id]=a.c;d.got.push(a.id);if(dpk[d.a]&&dpk[d.b])rpsEnd();else bcast()}
      return}
    if(S.ph!=='play'||S.pause)return;const p=S.pl[S.turn];
    if(a.t==='call'){if(S.call){if(a.id===S.call.pid){S.log=me.n+' called SIJI in time!';S.call=null}else return duelStart(S.call.pid,a.id);bcast()}return}
    if(a.id!==p.id||a.q!==S.q)return;
    if(a.t==='play'){
      const idx=a.i;if(!Array.isArray(idx)||!idx.every(Number.isInteger)||!valid(S,idx))return;
      const cs=idx.map(i=>p.h[i]),last=cs[cs.length-1],v=last[1],n=cs.length;
      if(last[0]==='W'&&!'RYGB'.includes(a.col))return;
      p.h=p.h.filter((_,i)=>!idx.includes(i));S.disc.push(...cs);S.top=last;S.np++;S.col=last[0]==='W'?a.col:last[0];S.drew=false;
      S.log=p.n+' played '+n+' card'+(n>1?'s':'');
      if(!p.h.length)return endRound(p,n,last);
      if(p.h.length===1){const k=++S.ck;S.call={pid:p.id,k};setTimeout(()=>{if(S.call&&S.call.k===k){penal(S.call.pid,S.cfg.cp);bcast()}},S.cfg.cw*1000)}
      let step=1;
      if(v==='S')step=n+1;
      else if(v==='V'){if(S.pl.length===2)step=n+1;else if(n%2)S.dir*=-1}
      else if(val(last)){S.pend+=val(last)*n;S.pv=val(last);if(!S.cfg.stk){draw(S.pl[nxt()],S.pend);S.pend=0;step=2}}
      adv(step);return bcast()}
    if(a.t==='draw'||a.t==='take'){
      if(S.pend){draw(p,S.pend);S.log=p.n+' draws '+S.pend;S.pend=0;adv(1);return bcast()}
      if(S.drew)return;draw(p,1);S.drew=true;S.drewIdx=p.h.length-1;S.log=p.n+' drew a card';return bcast()}
    if(a.t==='pass'&&S.drew){adv(1);S.log=p.n+' passed';bcast()}
  };
  return G}
const rooms=new Map();
function view(R,id){const S=R.g.S;return JSON.stringify({t:'s',s:{...S,draw:undefined,disc:undefined,pl:S.pl.map(p=>p.id===id?p:{...p,h:p.h.map(()=>'X')})}})}
function send(R){for(const[id,ws]of R.ws)if(ws.readyState===1)ws.send(view(R,id))}
const srv=http.createServer((q,r)=>fs.readFile(path.join(__dirname,'index.html'),(e,d)=>{r.writeHead(e?500:200,{'content-type':'text/html; charset=utf-8'});r.end(e?'error':d)}));
const wss=new WebSocketServer({server:srv});
wss.on('connection',ws=>{
ws.on('close',()=>{const R=rooms.get(ws.rid);if(R&&R.ws.get(ws.pid)===ws)R.g.setOff(ws.pid,true)});
ws.on('message',raw=>{let m;try{m=JSON.parse(raw)}catch{return}
  if(m.t==='ping')return;let R;
  if(m.t==='join'){const id=String(m.id||'').slice(0,12),n=String(m.n||'Player').slice(0,14).trim()||'Player';
    let code=String(m.code||'').toLowerCase().replace(/[^a-z0-9]/g,'').slice(0,8);
    if(m.create){do{code=Math.random().toString(36).slice(2,7)}while(rooms.has(code));R={g:Game(),ws:new Map(),t:Date.now()};R.g.out=()=>send(R);R.g.S.code=code;rooms.set(code,R)}
    else R=rooms.get(code);
    if(!R)return ws.send(JSON.stringify({t:'err',m:'Room not found. Check the code (rooms close after a few idle hours).'}));
    ws.rid=code;ws.pid=id;R.ws.set(id,ws);
    if(!R.g.join(id,n))ws.send(JSON.stringify({t:'err',m:'That room is full or already started.'}));return}
  R=rooms.get(ws.rid);if(!R)return;R.t=Date.now();
  if(m.t==='chat'){const p=R.g.S.pl.find(x=>x.id===ws.pid);if(!p)return;
    const o=JSON.stringify({t:'chat',id:p.id,n:p.n,m:String(m.m||'').slice(0,120),e:m.e?String(m.e).slice(0,8):undefined});
    for(const w of R.ws.values())if(w.readyState===1)w.send(o);return}
  m.id=ws.pid;R.g.act(m)})});
setInterval(()=>{for(const[c,R]of rooms)if(Date.now()-R.t>3*3600e3)rooms.delete(c)},600e3);
srv.listen(process.env.PORT||3000,()=>console.log('KARTU SIJI running'));
