import {database} from './local.mjs'
import assert from 'node:assert/strict'
import fs from 'node:fs'
const worker=(await import('./dist/server/index.js')).default
const DB=database(),request=(path,body)=>worker.fetch(new Request('https://game/'+path,body?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)}:{}),{DB})
const api=async b=>(await request('api',b)).json()
const html=await (await request('')).text()
new Function(html.split('<script>')[1].split('</script>')[0])
for(const a of ['pulse','traces','mansion'])assert.ok((await (await request(a+'.webp')).arrayBuffer()).byteLength>10000)
const {begin,play,tick,view,challenge,point}=new Function(['shared.js','engine.js'].map(f=>fs.readFileSync(f,'utf8')).join('\n')+';return {begin,play,tick,view,challenge,point}')()
let now=10000
for(let r=0;r<200;r++){
 let g={p:Array.from({length:r%6+1},()=>({}))}
 begin(g,now)
 assert.equal(g.p[g.c].id,5);assert.notEqual(g.h,g.c);assert.notEqual(g.k,g.c)
 assert.deepEqual(g.print.filter(a=>g.shock.includes(a)&&g.entry.includes(a)),[g.k])
 assert.deepEqual(g.safe.filter(a=>g.trust.includes(a)),[g.h])
 assert.equal(new Set(g.p.map(p=>p.id)).size,6)
 for(let i=0;i<=r%6;i++){assert.equal(g.stage,'intro');play(g,i,{op:'ready'},now)}
 assert.equal(g.stage,'play')
 let i=g.k,p=g.p[i];p.bot=false
 assert.equal(view(g,i,now).killer,undefined)
 for(let n=0;n<12;n++){
 if(n&&!(n%2))play(g,i,{op:'move',r:p.r,x:96,y:56,d:1},now+=2000)
 play(g,i,{op:'move',...point(n)},now+=2000)
 play(g,i,{op:'scan',n,answer:challenge(n,p.id,g.seed).answer},now)
 assert.equal(p.found.length,n+1)
 if(n===0){play(g,i,{op:'hide',n},now);assert.equal(g.blocked[n],i)}
 if(n===1){play(g,i,{op:'hide',n},now);assert.equal(g.blocked[n],undefined)}
 }
 assert.ok(view(g,i,now).phone.length>=10)
 play(g,i,{op:'publish',n:2},now)
 assert.ok(g.chat.at(-1).text.includes('상패'))
 play(g,i,{op:'file',killer:i,heir:g.h},now)
 assert.equal(g.deadline,now+180000,JSON.stringify([g.k,g.h,g.c,p.filed,g.stage]))
 tick(g,now+179999);assert.equal(g.stage,'play')
 tick(g,now+180000);assert.equal(g.stage,'end')
 assert.equal(view(g,i,now).killer,i)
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
assert.ok(g.p.slice(1).every(p=>p.found.length>=6))
g.p[0].found=[2,8,11];play(g,0,{op:'accuse',j:g.k},now)
assert.equal(g.stage,'end');assert.equal(g.accused,g.k)
console.log('OK: 200 cases, 12 stations, six clients, privacy, bots, endings')
