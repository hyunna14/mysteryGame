import {database} from './local.mjs'
const worker=(await import('./dist/server/index.js')).default
import assert from 'node:assert/strict'
const DB=database(),real=Date.now;let t=real();Date.now=()=>t
let a=crypto.randomUUID(),b=crypto.randomUUID(),code
async function req(key,op,args={}){
 const res=await worker.fetch(new Request('http://localhost/api',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({op,key,code,...args})}),{DB})
 return res.json()
}
for(let n=4;n<=7;n++)for(let j=0;j<10;j++){
 let r=await req(a,'create',{solo:true,mode:'detect',count:n})
 code=r.code;assert(!r.bad);assert((await req(b,'join')).error)
 t+=159000;r=await req(a);assert.equal(r.stage,'talk');assert(r.sus.length>=2);assert(!('k' in r))
 r=await req(a,'chat',{text:'어디 있었나요?',ask:1});assert.equal(r.chat.length,n+1)
 r=await req(a,'ready');assert.equal(r.stage,'vote')
 r=await req(a,'vote',{target:1});assert.equal(r.stage,'end');assert(r.sus.includes(r.k))
}
let g=await req(a,'create',{name:'하나'});code=g.code
let h=await req(b,'join',{name:'둘'});assert.equal(h.p.length,2)
h=await req(b,'start');assert.equal(h.stage,'lobby')
g=await req(a,'start',{count:4});t+=10000
let [x,y]=await Promise.all([req(a,'step',{moves:[3,0,0,0,0],seq:1}),req(b,'step',{moves:[1,1,0,0,0,0],seq:1})])
assert.equal(x.p[0].y,4);assert.equal(y.p[1].y,4);assert.equal(y.p[0].x,undefined);assert(!JSON.stringify(x).includes(b))
t+=160000;assert(['end','talk'].includes((await req(a)).stage))
for(let j=0;j<8;j++){
 g=await req(a,'create',{solo:true,mode:'killer'});code=g.code;t+=30000
 let moves=g.dish===2?[1,1,1,1,1,1,1]:g.dish===3?[3]:[1,1,1]
 await req(a,'step',{moves,seq:1});t+=2000
 let d=0
 g=await req(a,'poison',{target:g.dish*3+1,moves:[d,d,d,d,d,d],seq:2});assert(g.armed)
 t+=132000;g=await req(a);assert.equal(g.stage,'talk')
}
console.log('Game and multiplayer tests passed')
g=await req(a,'create',{solo:true,mode:'detect'});code=g.code;t+=10000
let seq=0
async function walk(moves,expected){
 t+=1800
 const z=await req(a,'step',{seq:++seq,moves})
 assert.equal(Math.floor(z.p[0].x/11),expected)
}
await walk([1,1,1,1,1,1,1,1],6)
await walk([1],7)
await walk([0,0,0,0,0],8)
await walk([3,3,3,3,0,0,0,0],1)
await walk([2,2],8)
await walk([2,2,1,1,1,1,1,1],7)
await walk([2,2,2,2,2],6)
console.log('Stairs and exits passed')
import fs from 'node:fs'
const core=fs.readFileSync('engine.js','utf8')
const {room,spot,move,objectAt,begin,view,act}=new Function(core+';return {room,spot,move,objectAt,begin,view,act}')()
function path(start,o){
 let q=[[start,[]]],seen=new Set()
 for(let [p,list] of q){
 if(seen.has(p.join()))continue
 seen.add(p.join())
 if(objectAt(...p)===o)return list
 for(let d=0;d<4;d++)q.push([move(...p,d),[...list,d]])
 }
 throw Error('No route')
}
for(let role=0;role<7;role++){
 let r=await req(a,'create',{solo:true,role,mode:'detect',count:7})
 assert.equal(role,r.p[0].id);code=r.code;t+=9000;let seq=0
 for(let n=0;n<3;n++){
 let target=r.mission.target,steps=path([r.p[0].x,r.p[0].y],target)
 r=await req(a,'act',{seq:++seq,target});assert.equal(r.done,n)
 while(steps.length){
 t+=1500;r=await req(a,'move',{seq:++seq,moves:steps.splice(0,8)})
 }
 let choice
 if(n===2){
 choice=r.mission.choices.findIndex(x=>r.mission.bag[1].desc.includes(x))
 assert(choice>=0)
 r=await req(a,'act',{target,seq:++seq,choice:(choice+1)%3});assert.equal(r.done,2)
 t+=2200
 }
 r=await req(a,'act',{target,seq:++seq,choice});assert.equal(r.done,n+1);assert.equal(r.mission.bag.length,n+1)
 }
 t+=160000;r=await req(a,'ready');assert.equal(r.stage,'vote')
 r=await req(a,'vote',{target:1});assert(r.p.every(p=>p.done===3&&p.outcome))
}
let group={p:[{name:'A'},{name:'B'}],solo:true}
begin(group,t,4,'detect',0)
for(let p of group.p.slice(0,2))[p.x,p.y]=spot(3)
act(group,0,1,false,3)
let witness=JSON.stringify(view(group,1,t))
assert(witness.includes('악보대 수색'));assert(!witness.includes('찢어진 대출표'))
console.log('Seven character paths, incorrect answers and witness privacy passed')
