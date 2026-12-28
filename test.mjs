import {database} from './local.mjs'
import assert from 'node:assert/strict'
import fs from 'node:fs'
const worker=(await import('./dist/server/index.js')).default
const db=database(),real=Date.now
let now=real();Date.now=()=>now
const api=async body=>(await worker.fetch(new Request('https://game/api',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)}),{DB:db})).json()
let keys=Array.from({length:7},()=>crypto.randomUUID())
let {begin,play,tick,view,stories,caseFiles,trait}=new Function(fs.readFileSync('engine.js','utf8')+';return {begin,play,tick,view,stories,caseFiles,trait}')()
function run(g,i,b){play(g,i,{step:g.p[i].steps,count:g.questions,...b,phase:g.stage,turn:g.turn},now)}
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
 while(g.stage==='before'){
 assert(++guard<=4)
 let turn=g.turn
 for(let i=0;i<n&&turn===g.turn;i++)if(i!==g.officer)run(g,i,action(g,i))
 }
 let c=g.officer,players=g.p.map((p,i)=>i).filter(j=>j!==c&&!g.p[j].bot)
 assert.equal(g.stage,'investigate')
 assert(g.p.every(p=>p.at===6))
 assert.equal(g.deadline,null)
 now+=9000000;tick(g,now)
 for(let i=0;i<n;i++){
 assert(!view(g,i,now).chat.length)
 run(g,i,{op:'visit',r:3});assert(!g.p[i].report)
 run(g,i,{op:'read',page:0})
 run(g,i,{op:'read',page:1})
 assert(view(g,i,now).chat.length)
 }
 assert(g.team.length===2||g.team.length===3)
 assert(!g.team.includes(c)&&!g.team.includes(g.k))
 for(let j of players){
 run(g,j,{op:'order',o:11});assert(!g.p[j].order)
 run(g,j,{op:'chat',text:'주방에서 일했어요.'})
 }
 if(c<n){assert.equal(g.reports.length,1);run(g,c,{op:'open'})
 for(let r=0;r<6;r++)run(g,c,{op:'visit',r})
 assert.equal(g.reports.length,6)
 assert(g.reports.every(a=>a.art.length===a.findings.length&&a.art.every(n=>n>=0&&n<12)))
 assert.deepEqual(g.trail.cards.filter(j=>g.trail.keys.includes(j)&&j!==g.trail.returned),[g.k])
 }
 assert(g.opened)
 assert.equal(Object.keys(g.alibis).length,5)
 if(c<n){
 for(let q=0;q<3;q++){
 let j=q===0?-1:q===1?g.k:g.h,len=g.chat.length
 run(g,c,{op:'ask',j,text:['어디서 뭘 했어?','누구와 같이 있었나요?','팔찌 문양이 뭐야?'][q]})
 assert.equal(g.chat.length-len,(q===0?2:1)+g.p.filter((p,i)=>p.bot&&(j===-1||j===i)).length)
 assert.equal(g.questions,q+1)
 for(let j of [...g.pending])run(g,j,{op:'chat',text:'답변을 거부합니다.'})
 }
 run(g,c,{op:'ask',j:-1,text:'네 번째 질문'});assert.equal(g.questions,4)
 }
 let rounds=0
 while(g.stage==='investigate'){
 assert(++rounds<=25)
 if(g.p.some(p=>p.leaving)){now+=180001;tick(g,now);if(g.stage!=='investigate')break}
 let turn=g.turn
 for(let j of [...g.pending])run(g,j,{op:'chat',text:'저는 모릅니다.'})
 for(let i=0;i<n&&g.turn===turn&&g.stage==='investigate';i++){
 let v=view(g,i,now);if(v.out||v.leaving)continue
 if(i===c){run(g,c,{op:'visit',r:(turn-5)%6});continue}
 let p=g.p[i],part=stories[p.id][5+p.bag.length]
 run(g,i,v.witness&&!v.witness.done?{op:'recall'}:v.team&&!v.team.signed?{op:'sign'}:!v.killer&&part?{op:'order',o:part[0],choice:p.answer}:v.job?{op:'hide'}:v.complete?{op:'exit'}:{op:'wait'})
 }
 }
 if(g.stage==='verdict')run(g,c,{op:'accuse',j:g.k})
 assert.equal(g.stage,'end')
 let end=view(g,0,now)
 assert.equal(end.p[g.k].won,!end.p[c].won)
 if(g.p[g.k].out)assert(!end.p[c].won)
}
console.log('210 games',solo)
let room=await api({key:keys[0],op:'create',volunteer:true}),code=room.code
const call=(i,b={})=>api({key:keys[i],code,...b})
for(let i=1;i<6;i++)await call(i,{op:'join',name:'player'+i})
assert((await call(6,{op:'join'})).error)
let x=await call(0,{op:'start'})
let cast=await Promise.all(keys.slice(0,6).map((_,i)=>call(i)))
let police=cast.findIndex(p=>p.cop),killer=cast.findIndex(p=>p.killer),helper=cast.findIndex((p,i)=>i!==killer&&i!==police)
assert.equal(police,0)
now+=201000
x=await call(police)
const doAct=(i,b)=>call(i,{phase:x.stage,turn:x.turn,...b})
for(let page of [0,1])await Promise.all(cast.map((_,i)=>doAct(i,{op:'read',page})))
let people=[1,2,3,4,5]
assert(!(await doAct(police,{op:'open'})).opened)
await Promise.all(people.map(i=>doAct(i,{op:'chat',text:'진술 '+i})))
x=await doAct(police,{op:'open'});assert(x.opened)
assert(!x.p.some(p=>'mark' in p))
const privateText='제가 다른 방에 있었다고 해 주세요.'
await doAct(killer,{op:'whisper',j:helper,text:privateText})
assert((await call(helper)).mail[0].text===privateText)
assert(!(await call(police)).mail.length)
assert(!(await call(police)).chat.some(m=>m.text===privateText))
assert(!(await call(helper)).team)
assert(!(await call(helper)).witness)
await doAct(helper,{op:'whisper',j:police,text:'거절합니다.'})
assert.equal((await call(police)).mail.length,1)
assert.equal((await call(killer)).mail.length,1)
x=await doAct(police,{op:'ask',count:0,j:helper,text:'누구를 봤나요?'})
assert.deepEqual(x.pending,[helper])
await doAct(killer,{op:'chat',count:1,text:'모릅니다'})
assert.equal((await doAct(police,{op:'accuse',j:killer})).stage,'investigate')
await doAct(helper,{op:'chat',count:1,text:'말하지 않겠습니다.'})
helper=(await Promise.all(cast.map((_,i)=>call(i)))).findIndex(p=>p.helper)
await Promise.all(cast.map((p,i)=>doAct(i,i===police?{op:"visit",r:5}:i===killer?{op:'hide'}:{op:'wait'})))
x=await call(police);assert.equal(x.turn,6)
assert.equal((await call(killer)).seal,0)
await Promise.all(cast.map((p,i)=>doAct(i,i===police?{op:"visit",r:0}:i===killer?{op:'order',o:16,erase:true}:i===helper?{op:'order',o:11}:{op:'wait'})))
x=await call(helper)
await doAct(helper,{op:'tip',n:2})
assert.equal((await call(police)).intel.length,1)
assert.equal((await call(killer)).intel.length,0)
assert.equal((await call(killer)).erased,1)
now+=3600000
x=await call(police);assert.equal(x.stage,'investigate')
assert.equal((await doAct(helper,{op:'accuse',j:killer})).stage,'investigate')
assert.equal((await doAct(police,{op:'accuse',j:helper})).p[helper].won,false)
console.log('Volunteer, concurrent statements, interviews, hidden tasks, no investigation timeout, evidence, verdict passed')
for(let stop of [true,false]){
 const g={p:keys.slice(0,6).map((key,i)=>({key,volunteer:i===2||i===3}))}
 begin(g,now);let c=g.officer,k=g.k
 assert([2,3].includes(c))
 tick(g,now+205000)
 for(let i=0;i<6;i++){
 for(let page of [0,1])run(g,i,{op:'read',page})
 if(i!==c)run(g,i,{op:'chat',text:'답변 거부'})
 }
 run(g,c,{op:'open'})
 assert(!view(g,k,now).job)
 run(g,k,{op:'hide'});assert(!g.p[k].order)
 run(g,c,{op:'ask',j:k,text:'열쇠를 빌렸나요?'})
 assert(view(g,k,now).job)
 run(g,k,{op:'chat',text:'빌리지 않았어요.'})
 let round=op=>{for(let j=0;j<6;j++)run(g,j,j===k?{op}:{op:'wait'})}
 round('hide');round('hide');round('hide')
 assert.equal(g.p[k].seal,3)
 round('exit');assert(g.p[k].leaving&&!g.p[k].out)
 assert.equal(g.p[k].leaveAt,now+180000)
 now+=179999;tick(g,now);assert(!g.p[k].out)
 if(stop)run(g,c,{op:'accuse',j:k})
 else {now++;tick(g,now)}
 assert.equal(g.stage,'end')
 assert.equal(!!g.p[k].out,!stop)
 assert.equal(view(g,c,now).p[c].won,stop)
}
console.log('Multiple volunteers, escape and interception passed')
const pageHTML=await (await worker.fetch(new Request('https://game/'),{DB:db})).text()
assert(pageHTML.includes("cop?'조사하기'")&&!pageHTML.includes('현장 단서 확인 · 첫 질문'))
assert(pageHTML.includes('reviewStatements()')&&pageHTML.includes('sceneArt()'))
new Function(pageHTML.split('<script>')[1].split('</script>')[0])
let illustration=await worker.fetch(new Request('https://game/scene.webp'),{DB:db})
assert.equal(illustration.headers.get('content-type'),'image/webp')
assert.deepEqual(Buffer.from(await illustration.arrayBuffer()),fs.readFileSync('scene.webp'))
console.log('Scene illustration, investigation and statement review passed')

for(let img of ['evidence','objects']){
 let data=await worker.fetch(new Request('https://game/'+img+'.webp'),{DB:db})
 assert.deepEqual(Buffer.from(await data.arrayBuffer()),fs.readFileSync(img+'.webp'))
}
console.log('Evidence images and inventory art passed')
