import {database} from './local.mjs'
import assert from 'node:assert/strict'
import fs from 'node:fs'
const worker=(await import('./dist/server/index.js')).default
const DB=database(),request=(path,body)=>worker.fetch(new Request('https://game/'+path,body?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)}:{}),{DB})
const api=async b=>(await request('api',b)).json()
const html=await (await request('')).text()
new Function(html.split('<script>')[1].split('</script>')[0])
for(const a of ['pulse','traces','mansion'])assert.ok((await (await request(a+'.webp')).arrayBuffer()).byteLength>10000)
const {begin,play,tick,view,challenge,point}=new Function(['shared.js','case.js','engine.js'].map(f=>fs.readFileSync(f,'utf8')).join('\n')+';return {begin,play,tick,view,challenge,point}')()
let now=10000
for(let r=0;r<200;r++){
 let g={p:Array.from({length:r%6+1},()=>({}))}
 begin(g,now)
 assert.equal(g.p[g.c].id,5);assert.notEqual(g.k,g.c)
 assert.deepEqual(g.print.filter(a=>g.shock.includes(a)&&g.entry.includes(a)),[g.k])
 assert.equal(new Set(g.p.map(p=>p.id)).size,6)
 for(let i=0;i<=r%6;i++){assert.equal(g.stage,'intro');play(g,i,{op:'ready'},now)}
 assert.equal(g.stage,'play')
 let i=g.k,p=g.p[i];p.bot=false;g.p[g.c].bot=false
 assert.equal(view(g,i,now).killer,undefined)
 for(let n=0;n<12;n++){
 if(n&&!(n%2))play(g,i,{op:'move',r:p.r,x:96,y:56,d:1},now+=2000)
 play(g,i,{op:'move',...point(n)},now+=2000)
 play(g,i,{op:'scan',n,answer:challenge(n,p.id,g.seed).answer},now)
 assert.equal(p.found.length,n+1)
 if(n===0){play(g,i,{op:'hide',n},now);assert.equal(g.blocked[n],i)}
 if(n===1){play(g,i,{op:'hide',n},now);assert.equal(g.blocked[n],undefined)}
 }
 assert.ok(view(g,i,now).phone.length>=4)
 play(g,i,{op:'publish',n:2},now)
 assert.ok(g.chat.at(-1).text.includes('상패'))
 play(g,i,{op:'file',choice:0},now)
 assert.equal(g.deadline,now+180000,JSON.stringify([g.k,g.h,g.c,p.filed,g.stage]))
 tick(g,now+179999);assert.equal(g.stage,'play')
 tick(g,now+180000);assert.equal(g.stage,'end')
 assert.equal(view(g,i,now).outcome.killer,i)
}
let key=crypto.randomUUID(),{code}=await api({op:'create',key,volunteer:true})
let group=[key,...Array.from({length:5},()=>crypto.randomUUID())]
let run=(i,op,data={})=>api({key:group[i],code,op,...data})
await Promise.all(group.slice(1).map((_,i)=>run(i+1,'join',{name:'P'+i})))
assert.equal((await run(0,'start')).players.length,6)
for(let i=0;i<6;i++)assert.equal((await run(i,'ready')).stage,i<5?'intro':'play')
await run(1,'dm',{j:2,text:'secret'})
assert.equal((await run(2)).mail[0].text,'secret')
assert.equal((await run(0)).mail.length,0)
for(let i=0;i<6;i++)await run(0,'chat',{j:1,text:'밴드'+i})
assert.equal((await run(1)).question,'밴드5')
let g={p:[{volunteer:true}]}
begin(g,now);play(g,0,{op:'ready'},now)
for(let i=0;i<360;i++)tick(g,now+=500)
assert.ok(g.p.slice(1).every(p=>p.found.length>=3))
g.p[0].found=[2,8,11,10];play(g,0,{op:'file',choice:g.k},now)
assert.equal(g.stage,'end');assert.equal(g.outcome.accused,g.k)
console.log('OK: 200 cases, 12 stations, six clients, privacy, bots, endings')
for(let mask=0;mask<48;mask++)for(let arrest=0;arrest<5;arrest++){
 let game={p:Array.from({length:6},()=>({}))}
 begin(game,now)
 const seat=id=>game.p.findIndex(p=>p.id===id)
 for(let i=0;i<6;i++)play(game,i,{op:'ready'},now)
 for(let id=0;id<6;id++){
 let i=seat(id),choice=id===5?seat(arrest):id===2&&mask>=32?2:mask>>(mask>=32&&id>2?id-1:id)&1
 play(game,i,{op:'file',choice},now)
 assert.equal(game.p[i].filed,undefined)
 assert.equal(view(game,i,now).outcome,undefined)
 game.p[i].found=Array.from({length:12},(_,i)=>i)
 play(game,i,{op:'file',choice},now)
 }
 let o=game.outcome
 assert.equal(o.results[game.c].win,arrest===0)
 assert.equal(o.results[seat(arrest)].win,false)
 assert.equal(o.results[seat(1)].win,arrest!==1&&!(mask&1))
 assert.equal(o.results[seat(3)].win,mask>=32&&arrest!==3&&!(mask&4))
 assert.equal(o.results[seat(2)].win,mask<32&&arrest!==2&&!!(mask&4))
 assert.equal(o.results[seat(4)].win,arrest!==4&&!(mask&(mask>=32?8:16)))
}
console.log('240 endings OK')
let z={p:Array.from({length:6},()=>({}))}
begin(z,now)
let si=z.p.findIndex(x=>x.id===2)
assert.match(view(z,si,now).role[1],/생사 확인하기.*불법 실험 폭로하기/)
assert.deepEqual(view(z,si,now).role[4],[])
for(let i=0;i<6;i++)play(z,i,{op:'ready'},now)
z.p[si].found=[4,0,9]
assert.match(view(z,si,now).role[1],/폭로하고/)
assert.equal(view(z,si,now).readyToFile,false)
z.p[si].found.push(5,1)
assert.equal(view(z,si,now).readyToFile,true)
assert.match(view(z,si,now).phone.at(-1),/익명/)
play(z,si,{op:'file',choice:2},now)
assert.equal(z.p[si].filed.choice,2)
console.log('Secretary mission progression OK')
