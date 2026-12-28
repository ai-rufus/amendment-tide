// 5 players, players 0-2 a bloc (always yes to bloc members' proposals, no to outsiders'), 3,4 vote yes 40%. R4 scoring at end only (1 pt each in force) ; cap varies.
function game(seed,CAP){let s=seed;const rnd=()=>(s=(s*1664525+1013904223)>>>0)/4294967296;const N=5;let pend=[],force=[],n=0;
 for(let r=1;r<=12;r++){for(let p=0;p<N;p++)if(!pend.some(x=>x.by===p)&&rnd()<.7)pend.push({id:++n,by:p,age:0,yes:new Set([p])});
  const used=Array(N).fill(0);for(const q of pend)for(let p=0;p<N;p++)if(!q.yes.has(p)&&used[p]<global.B){const bloc=p<3,qb=q.by<3;const pr=bloc?(qb?1:0):.4;if(rnd()<pr){q.yes.add(p);used[p]++;}}
  const rest=[];for(const q of pend){q.age++;if(q.yes.size*2>N){if(force.filter(x=>x.by===q.by).length<CAP)force.push(q);}else if(q.age<2)rest.push(q);}pend=rest;}
 const pts=Array(N).fill(0);force.forEach(q=>pts[q.by]++);return pts;}
for(const B of [99,3,2,1]){const CAP=3;global.B=B;let blocShare=0,blocWin=0;const T=3000;for(let i=1;i<=T;i++){const p=game(i*104729,CAP);const t=p.reduce((a,b)=>a+b,0)||1;blocShare+=(p[0]+p[1]+p[2])/t;if(p.indexOf(Math.max(...p))<3)blocWin++;}
console.log('yes-budget',B,'per round; bloc share of points',(100*blocShare/T).toFixed(0)+'%','bloc seat wins',(100*blocWin/T).toFixed(0)+'%');}
