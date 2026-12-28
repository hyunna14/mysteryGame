import {database} from './local.mjs'
import assert from 'node:assert/strict'
import fs from 'node:fs'
const worker=(await import('./dist/server/index.js')).default
const db=database(),real=Date.now
let now=real();Date.now=()=>now
const api=async body=>(await worker.fetch(new Request('https://game/api',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)}),{DB:db})).json()
let keys=Array.from({length:7},()=>crypto.randomUUID())
let {begin,play,tick,view,stories,caseFiles,trait}=new Function(fs.readFileSync('engine.js','utf8')+';return {begin,play,tick,view,stories,caseFiles,trait}')()
function run(g,i,b){play(g,i,{...b,phase:g.stage,turn:g.turn},now)}
function action(g,i){
 let p=g.p[i],s=stories[p.id]
 if(i===g.k&&g.turn===2)return {op:'order',o:g.site*3+1,kill:true}
 if(i===g.officer)return {op:'visit',r:Math.floor(caseFiles(g)[(g.turn-5)%3]/3)}
 if(g.turn===1||i===g.k)return {op:'order',o:-1,r:g.site}
 return {op:'order',o:s[5+p.bag.length]?.[0]??0,choice:g.turn===4?(p.answer+1)%3:p.answer}
}
let solo=new Set()
for(let n=1;n<=6;n++)for(let loop=0;loop<35;loop++){
 let g={p:keys.slice(0,n).map(key=>({key})),solo:n===1}
 begin(g,now);tick(g,now)
 assert.equal(g.p.length,6);assert.equal(new Set(g.p.map(p=>p.id)).size,6)
 assert.equal(new Set([g.h,g.k,g.officer]).size,3)
 let first=view(g,0,now)
 if(n===1){solo.add(first.cop?'police':first.killer?'killer':first.helper?'helper':'civilian');if(first.cop)assert.equal(first.stage,'investigate')}
 assert(!JSON.stringify(first).includes(keys[1]))
 let guard=0
 while(g.stage!=='end'&&g.stage!=='verdict'){
 assert(++guard<=12)
 let turn=g.turn
 for(let i=0;i<n&&turn===g.turn;i++){
 if(g.stage==='before'&&i===g.officer)continue
 if(g.turn===5){
 if(i===g.officer)run(g,i,{op:'ask',j:g.k,q:0})
 else run(g,i,{op:'speak',kind:'claim',r:0})
 }
 run(g,i,action(g,i))
 }
 now+=100
 }
 if(g.stage==='verdict')run(g,g.officer,{op:'accuse',j:g.k})
 assert.equal(g.stage,'end')
 let end=view(g,0,now);assert.equal(end.p[g.k].won,!end.p[g.officer].won)
 for(let j=0;j<n;j++)if(j!==g.officer&&j!==g.k)assert.equal(g.p[j].bag.length,3)
 if(n===6){
 assert(!end.p[g.k].won);assert(end.p[g.officer].won)
 assert(g.p[g.h].notes.some(x=>x[1].includes('목격')))
 g.accused=g.h
 let falseVerdict=view(g,0,now)
 assert(!falseVerdict.p[g.h].won&&!falseVerdict.p[g.officer].won&&falseVerdict.p[g.k].won)
 }
}
console.log('210 simulations passed',solo)
let room=await api({key:keys[0],op:'create'}),code=room.code
const call=(i,b={})=>api({key:keys[i],code,...b})
for(let i=1;i<6;i++)await call(i,{op:'join',name:'player'+i})
assert((await call(6,{op:'join'})).error)
let start=await call(0,{op:'start'})
assert.equal(start.p.length,6)
let cast=await Promise.all(keys.slice(0,6).map((_,i)=>call(i)))
let police=cast.findIndex(p=>p.cop),helper=cast.findIndex(p=>p.helper),killer=cast.findIndex(p=>p.killer)
assert.equal(cast[police].kill,undefined)
now+=201000
let x=await call(police);assert.equal(x.stage,'investigate')
const doAct=(i,b)=>call(i,{phase:x.stage,turn:x.turn,...b})
await Promise.all(cast.map((p,i)=>doAct(i,i===police?{op:"visit",r:3}:{op:'order',o:i===helper?11:i===killer?16:0,erase:i===killer})))
x=await call(helper);assert.equal(x.turn,6)
assert.equal(x.evidence.length,1)
await doAct(helper,{op:'tip',n:2})
assert.equal((await call(police)).intel.length,1)
assert.equal((await call(killer)).intel.length,0)
assert.equal((await call(killer)).erased,1)
now+=7*70000
x=await call(police);assert.equal(x.stage,'verdict')
assert.equal((await doAct(helper,{op:'accuse',j:killer})).stage,'verdict')
assert.equal((await doAct(police,{op:'accuse',j:helper})).p[helper].won,false)
console.log('API, private tips, limits, concurrent turns, authority and timeout passed')
for(let site of [2,3,4]){
 let g={p:keys.slice(0,6).map(key=>({key})),solo:false}
 begin(g,now);g.site=site
 let w=g.h, cop=g.officer
 for(let t=1;t<=4;t++)for(let j=0;j<6;j++){
 if(j===cop)continue
 run(g,j,j===g.k&&t===2?{op:'order',o:site*3+1,kill:true}:{op:'order',o:-1,r:j===w?site:6})
 }
 assert.equal(g.stage,'investigate')
 assert(g.p.every(p=>p.at===6))
 assert(view(g,w,now).witness.text.includes('소리'))
 assert.equal(view(g,g.k,now).witness,null)
 run(g,cop,{op:'visit',r:site})
 let v=view(g,cop,now)
 assert.equal(v.report.findings.length,site===3?2:1)
 assert.equal(v.turn,5);assert(v.waiting)
 assert(!view(g,w,now).report)
 run(g,w,{op:'recall'})
 for(let j=0;j<6;j++)if(j!==cop&&j!==w)run(g,j,{op:'order',o:-1,r:6})
 assert(view(g,w,now).witness.done)
 assert(view(g,w,now).witness.recall.includes(trait(g.p[g.k],0)))
 assert.equal(g.turn,6)
 run(g,w,{op:'hall'});assert.equal(g.p[w].at,6)
 run(g,w,{op:'rest'});assert(!g.p[w].rest)
 g.p[w].bag=[1,2,3];run(g,w,{op:'rest'});assert(g.p[w].rest)
 run(g,w,{op:'hall'});assert(!g.p[w].rest)
}
console.log('Hall gathering, reports on entry, witness missions, rest and return passed')
