const mix=a=>{a=a.slice();for(let n=a.length-1;n>0;n--){let j=Math.floor(Math.random()*(n+1));[a[n],a[j]]=[a[j],a[n]]}return a}
const guests=g=>g.p.map((_,j)=>j).filter(j=>j!==g.c)
const valid=(g,j)=>Number.isInteger(j)&&guests(g).includes(j)
const msg=(g,j,text)=>{g.chat.push({j,text,num:++g.num});g.chat=g.chat.slice(-90)}
function begin(g,now){
 while(g.p.length<6)g.p.push({bot:true})
 let applicants=g.p.map((p,j)=>p.volunteer?j:-1).filter(j=>j>=0)
 g.c=mix(applicants.length?applicants:[0,1,2,3,4,5])[0]
 let ids=mix([0,1,2,3,4]),codes=mix(['A7','B4','C2','D9','E5'])
 Object.assign(g,{seed:Math.floor(Math.random()*72),stage:'intro',chat:[],num:0,blocked:{},last:now,deadline:null,requests:[],q:0})
 g.p.forEach((p,j)=>{
 let id=j===g.c?5:ids.pop(),[x,y]=seats[id]
 Object.assign(p,{id,x,y,r:0,badge:id===5?'POL':codes.pop(),found:[],private:[],ready:!!p.bot,moveAt:now,scroll:0,shared:[],flag:false,hidden:false})
 })
 let k=slot(g,0),[a,b,c,d]=mix(guests(g).filter(i=>i!==k))
 Object.assign(g,{k,shock:mix([k,a,b]),print:mix([k,b,c]),entry:mix([k,c,a])})
 g.p.forEach(p=>p.order=[...roles[p.id][2],...(p.id===2?[5]:[]),...mix([...Array(12).keys()])])
}
function start(g,now){
 g.stage='play';g.last=now;g.start=now
 g.p.forEach((p,j)=>{p.moveAt=now;p.next=now+1000+j*440;p.r=0})
 msg(g,g.c,'유태건 회장이 방금 집무실에서 살해됐습니다. 18시부터 18시 30분까지의 기록을 복구해 주세요.')
}
function collect(g,i,n){
 let p=g.p[i]
 if(!p.found.includes(n))p.found.push(n)
 if(g.blocked[n]!=null)delete g.blocked[n]

}
function lock(g,i,n){
 let p=g.p[i]
 if(!p.hidden&&p.found.includes(n)&&g.blocked[n]==null&&!g.p.some(x=>x.shared.includes(n))&&i!==g.c){
 g.blocked[n]=i;p.hidden=true
 msg(g,-1,rooms[n>>1]+'의 기록 하나가 잠겼습니다. 현장에서 사본을 복원할 수 있습니다.')
 }
}
function moveBot(g,i,now,dt){
 let p=g.p[i]
 if(p.next>now||p.filed)return
 let n=p.order.find(k=>!p.found.includes(k))
 if(n==null)return
 let t=point(n),d=(t.r-p.r+6)%6,dir=d<=3?1:-1
 if(d){t.x=dir>0?97:3;t.y=56}
 let len=dist(p,t),speed=Math.min(len,dt*0.021)
 if(len>2){walk(p,p.x+(t.x-p.x)*speed/len,p.y+(t.y-p.y)*speed/len);return}
 if(d){door(p,dir);return}
 if(!p.scanning){p.scanning=true;p.next=now+3000;return}
 p.scanning=false;collect(g,i,n);p.next=now+2500
 if(p.id===5&&p.found.length%2===0&&p.found.length<=6)ask(g,-1,['무엇을 보러 왔습니까?','집무실에서 뭘 봤나요?','배지를 단 사람이 있었습니까?'][p.found.length/2-1])
 if(done(p)&&p.id!==5){
 if(p.id===0)lock(g,i,2)
 decide(g,i,p.id===2?1:p.id===1?Number(g.p[slot(g,0)].filed?.choice===0):0,now)
 }
}
function ask(g,j,text){
 if(j!==-1&&!valid(g,j))return
 g.q++;msg(g,g.c,(j<0?'모두에게':nameOf(g.p[j])+' 님에게')+' · '+text)
 for(let a of guests(g))if(j<0||a===j){
 let p=g.p[a]
 if(p.bot)msg(g,a,ai(g,a,text));else p.question=text
 }
}
function finish(g,now){
 const humans=g.p.filter(p=>!p.bot),cop=g.p[g.c]
 if(humans.every(p=>p.filed)&&g.p.every(p=>p.filed||p.id===5&&done(p))||g.deadline&&now>=g.deadline){
 if(cop.bot&&done(cop)){
 const suspect=guests(g).find(i=>[g.shock,g.entry,g.print].every(list=>list.includes(i)))
 const culprit=g.p[suspect]
 const misled=culprit.hidden&&culprit.filed?.choice===1&&valid(g,culprit.lead)&&culprit.lead!==suspect
 decide(g,g.c,misled?culprit.lead:suspect,now)
 }
 settle(g)
 }
}
function tick(g,now){
 if(g.stage!=='play')return
 let dt=Math.min(1800,now-g.last)
 if(dt>=350){g.last=now;g.p.forEach((p,j)=>{if(p.bot)moveBot(g,j,now,dt)})}
 finish(g,now)
}
function play(g,i,b,now){
 tick(g,now)
 let p=g.p[i]
 if(g.stage==='lobby'){
 if(b.op==='volunteer')p.volunteer=!!b.on
 if(b.op==='start'&&i===0)begin(g,now)
 return
 }
 if(g.stage==='intro'){
 if(b.op==='ready')p.ready=true
 if(g.p.every(x=>x.ready))start(g,now)
 return
 }
 if(g.stage!=='play')return
 let {op,j,n}=b,text=typeof b.text==='string'?b.text.trim().slice(0,180):''
 if(op==='move'&&Number.isFinite(b.x)&&Number.isFinite(b.y)){
 let next={x:b.x,y:b.y},elapsed=now-p.moveAt
 if(p.r===b.r&&dist(p,next)<=Math.min(145,elapsed*.077+9)){
 walk(p,b.x,b.y);p.moveAt=now
 if((b.d===1||b.d===-1)&&Math.abs(p.y-56)<=13&&(b.d===1?p.x>=94:p.x<=6))door(p,b.d)
 }
 }
 if(op==='scan'&&near(p,n)){
 let hard=g.blocked[n]!=null||i!==g.c
 if(!hard||b.answer===challenge(n,p.id,g.seed).answer)collect(g,i,n)
 else throw Error('신호가 맞지 않습니다. 다시 시도하세요.')
 }
 if(op==='hide')lock(g,i,n)
 if(op==='publish'&&p.found.includes(n)&&!p.shared.includes(n)){
 p.shared.push(n);delete g.blocked[n];msg(g,i,'[자료 공유] '+points[n]+' · '+evidence(g,n))
 }
 if(op==='chat'&&text){
 if(i===g.c)ask(g,j,text)
 else {msg(g,i,text);p.question=''}
 }
 if(op==='dm'&&text&&Number.isInteger(j)&&g.p[j]&&j!==i){
 let save=(from,to,t)=>{let m={from,to,text:t,num:++g.num};for(let a of [from,to])g.p[a].private=[...g.p[a].private,m].slice(-50)}
 save(i,j,text)
 if(g.p[j].bot){
 if(j===g.c&&/범인|의심|수상/.test(text))p.lead=guests(g).find(a=>text.includes(nameOf(g.p[a])))
 save(j,i,ai(g,j,text))
 }
 }
 if(op==='file'){decide(g,i,b.choice,now);finish(g,now)}
}
function challenge(n,id,seed){
 const a=(n*5+id*7+seed)%9+1,b=a%9+1,c=(a+4)%9+1
 if(n%3===0)return {type:0,seq:[a,c,b],answer:''+a+c+b}
 if(n%3===1)return {type:1,hz:a*4+72,answer:String(a*4+72)}
 let target=(a*3+2)%8+1
 return {type:2,target,answer:String(target)}
}
function view(g,i,now){
 let p=g.p[i],v={stage:g.stage,now,solo:g.solo,code:g.code,i,c:g.c,players:g.p.map(a=>({id:a.id,name:a.name,bot:a.bot,volunteer:a.volunteer,ready:a.ready,submitted:!!a.filed}))}
 if(g.stage==='lobby')return v
 v.cop=i===g.c;v.me=p.id;v.badge=p.badge;v.role=brief(p);v.reunited=reunited(p)
 if(g.stage==='intro')return v
 Object.assign(v,{deadline:g.deadline,chat:g.chat,mail:p.private,question:p.question,phone:phone(g,i),position:{r:p.r,x:p.x,y:p.y},nearby:g.p.map((a,j)=>a.r===p.r?{j,x:a.x,y:a.y,scan:a.scanning}:null).filter(Boolean),
 found:p.found.map(n=>({n,text:evidence(g,n),public:g.p.some(x=>x.shared.includes(n)),shared:p.shared.includes(n)})),hidden:p.hidden,blocked:Object.keys(g.blocked).map(Number),filed:p.filed,
 readyToFile:done(p)})
 v.challenges=[p.r*2,p.r*2+1].map(n=>{let {answer,...desc}=challenge(n,p.id,g.seed);return desc})
 if(g.stage==='end')v.outcome=g.outcome
 return v
}
