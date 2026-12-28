// Amendment Tide sim: 3 bots, 12 rounds. Rules are data. Bots propose self-scoring amendments.
// Params: pointsPerAmend (R4), majority rule R2. Look for runaway: does one seat get > half points?
const CAP=+process.argv[2]||99;
function game(seed){let s=seed;const rnd=()=>(s=(s*1664525+1013904223)>>>0)/4294967296;
 const P=[0,1,2];const R={ppa:1,threshold:'all'};let pend=[],inforce=[],pts=[0,0,0],log=[];let n=0;
 for(let r=1;r<=12;r++){
  for(const p of P){ if(!pend.some(x=>x.by===p)&&rnd()<.7){pend.push({id:++n,by:p,age:0,yes:new Set([p]),kind:rnd()<.25?'bonus':'plain'});}}
  for(const q of pend)for(const p of P)if(!q.yes.has(p)){ // vote yes if own, or 40% otherwise (bonus for others: 10%)
    const pr=q.by===p?1:q.kind==='bonus'?.1:.4; if(rnd()<pr)q.yes.add(p);}
  const rest=[];pend.sort((a,b)=>a.id-b.id);
  for(const q of pend){q.age++;if(q.yes.size*2>P.length){if(inforce.filter(x=>x.by===q.by).length<CAP)inforce.push(q);}else if(q.age<2)rest.push(q);}
  pend=rest;
  for(const q of inforce)pts[q.by]+=q.kind==='bonus'?3:R.ppa; // bonus amendments score 3 each round they're in force (runaway test)
 }
 return pts;}
let win=[0,0,0],tot=0,maxshare=0;const N=5000;let big=0;
for(let i=1;i<=N;i++){const p=game(i*7919);const t=p.reduce((a,b)=>a+b,0)||1;const m=Math.max(...p);if(m/t>.6)big++;const w=p.indexOf(m);win[w]++;}
console.log('wins',win,'games with a seat >60% of all points:',big,'/',N);
