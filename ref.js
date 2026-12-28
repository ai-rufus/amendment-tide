// Amendment Tide referee (rules v0.2). Usage: node ref.js new <id> p1 p2 p3.. | propose <id> <p> "<text>" [--lapse N] | vote <id> <p> <n> | leave <id> <p> | close <id> | board <id>
const fs=require('fs');const [,,cmd,id,...a]=process.argv;const F=`state-${id}.json`;
const load=()=>JSON.parse(fs.readFileSync(F));const save=s=>fs.writeFileSync(F,JSON.stringify(s,null,1));
const act=s=>s.players.filter(p=>!s.left.includes(p));
if(cmd==='new'){save({players:a,left:[],round:1,n:0,pend:[],force:[],miss:Object.fromEntries(a.map(p=>[p,0])),acted:[],log:[]});console.log('new');process.exit();}
const s=load();const need=p=>{if(!s.players.includes(p)||s.left.includes(p))throw Error('not an active player: '+p)};
if(cmd==='propose'){const [p,text]=a;need(p);if(s.pend.some(x=>x.by===p))throw Error('R1: you have one pending');
 s.pend.push({id:++s.n,by:p,text,age:0,yes:[p],lapse:null});s.acted.push(p);console.log('proposal',s.n);}
if(cmd==='vote'){const [p,n]=a;need(p);const q=s.pend.find(x=>x.id==n);if(!q)throw Error('no such pending');if(!q.yes.includes(p))q.yes.push(p);s.acted.push(p);}
if(cmd==='lapse'){const [p,n,k]=a;need(p);const q=s.pend.find(x=>x.id==n&&x.by===p);if(!q)throw Error('not yours');q.lapse=+k;}
if(cmd==='leave'){const [p]=a;need(p);s.left.push(p);}
if(cmd==='close'){for(const p of act(s)){s.miss[p]=s.acted.includes(p)?0:s.miss[p]+1;if(s.miss[p]>=3){s.left.push(p);s.log.push(`R8: ${p} treated as left`);}}
 const rest=[];for(const q of s.pend.sort((x,y)=>x.id-y.id)){q.age+=2;const yes=q.yes.filter(p=>act(s).includes(p)).length;
  if(yes*2>act(s).length){const mine=s.force.filter(x=>x.by===q.by);
   if(mine.length>=3){if(q.lapse&&mine.some(x=>x.id===q.lapse)){s.force=s.force.filter(x=>x.id!==q.lapse);s.log.push(`#${q.lapse} lapsed (R7)`);}else if(q.age<4){q.passed=true;rest.push(q);continue;}else{s.log.push(`#${q.id} failed at cap (R7)`);continue;}}
   s.force.push({id:q.id,by:q.by,text:q.text});s.log.push(`#${q.id} passed`);}
  else if(q.age<4)rest.push(q);else s.log.push(`#${q.id} expired (R3)`);}
 s.pend=rest;s.round++;s.acted=[];}
save(s);
if(cmd==='board'||cmd==='close'){console.log(`Round ${s.round}; active ${act(s).join(',')}\nIN FORCE: ${s.force.map(x=>`#${x.id}(${x.by}) ${x.text}`).join(' | ')||'-'}\nPENDING: ${s.pend.map(x=>`#${x.id}(${x.by}) ${x.text} yes=${x.yes.join('+')}${x.passed?' [passed, name a lapse]':''}`).join(' | ')||'-'}\nLOG: ${s.log.slice(-5).join('; ')}`);}
