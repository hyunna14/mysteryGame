const rooms=['서재','음악실','온실','주방','연회장','암실','1층 복도','중앙 계단','2층 복도']
const jobs=['장부 대조','악보 정리','난초 관찰','식기 점검','좌석 확인','사진 인화']
const roles=[['한서윤','피아니스트','도진이 내 곡을 훔쳤다. 원본을 되찾으러 왔다.'],['윤태오','사진사','도진의 밀수 사진을 비싸게 팔 생각이다.'],['강유리','상속인','삼촌의 새 유언장에서 내 이름이 사라졌다.'],['문해준','지배인','호텔 빚이 내 명의로 넘어오기 직전이다.'],['이솔','기자','아버지에게 누명을 씌운 도진을 취재 중이다.'],['류단','마술사','도진이 공연료를 가로챘다. 금시계를 대신 챙겼다.'],['차미주','화가','도진에게 판 초상화가 위작인 걸 들켰다.']]
const floors=[[3,4,2],[0,1,5]]
const hall=r=>floors[0].includes(r)?6:8
function room(x,y){return Math.floor(x/11)}
function pos(i){return [i*11+5,2]}
function doors(r){
 if(r===7)return [[5,0,0,8,9,3],[5,5,2,6,9,3]]
 if(r<6)return [[5,5,2,hall(r),1+4*floors[hall(r)===6?0:1].indexOf(r),1]]
 return [...floors[r===6?0:1].map((j,i)=>[1+i*4,0,0,j,5,4]),[10,3,1,7,5,r===6?4:1]]
}
function move(x,y,d){
 let r=room(x,y),c=x%11
 let door=doors(r).find(([a,b,dir])=>d===dir&&(dir===1?c===a&&Math.abs(y-b)<=1:y===b&&Math.abs(c-a)<=1))
 if(door)return [door[3]*11+door[4],door[5]]
 let [u,v]=[[0,-1],[1,0],[0,1],[-1,0]][d]||[0,0]
 if(c+u<0||c+u>10||y+v<0||y+v>5||(r===7&&Math.abs(c+u-5)>1))return [x,y]
 return [x+u,y+v]
}
function near(x,y){let r=room(x,y),[a,b]=pos(r);return r<6&&Math.abs(x-a)+Math.abs(y-b)<=1}
function nextExit(r,goal){
 if(r===goal)return null
 if(r<6)return doors(r)[0]
 if(r===7)return doors(r).find(d=>d[3]===hall(goal))
 return doors(r).find(d=>d[3]===(hall(goal)===r?goal:7))
}
function clock(t){return '23:'+String(15+Math.floor(t/2)).padStart(2,'0')+ (t%2?':30':':00')}
const rnd=n=>Math.floor(Math.random()*n),mix=a=>{a=[...a];for(let j=a.length-1;j>0;j--){let k=rnd(j+1);[a[j],a[k]]=[a[k],a[j]]}return a}
const all=[0,1,2,3,4,5]
function begin(g,now,count,mode){
 while(g.p.length<count)g.p.push({bot:true})
 let ids=mix([0,2,4,6]).slice(0,Math.ceil(g.p.length/2)).concat(mix([1,3,5]).slice(0,Math.floor(g.p.length/2)));ids=mix(ids);let k=mode==='killer'?0:mode==='detect'?1+rnd(g.p.length-1):rnd(g.p.length)
 Object.assign(g,{stage:'walk',start:now+8000,k,t:-1,dish:mix([2,3,4])[0],chat:[],kill:-1})
 g.p.forEach((p,i)=>{
 let id=ids[i],home=[1,5,0,4,3,2,5][id],tasks=[home,...mix(all.filter(r=>r!==home)).slice(0,2)]
 Object.assign(p,{id,x:68+i,y:3,name:p.bot?roles[id][0]:p.name,tasks,done:0,log:[],seen:{},route:[],vote:null,credit:2,last:g.start,act:'',until:0,ready:false,goal:tasks[0],wait:0,seq:0})
 })
}
function note(p,t,msg){p.log.push([t,msg]);if(p.log.length>90)p.log.shift()}
function observe(g,i,t,action=''){
 let a=g.p[i],r=room(a.x,a.y)
 g.p.forEach((b,j)=>{
 if(room(b.x,b.y)!==r)return
 if(action){note(b,t,(i===j?'나':a.name)+' · '+rooms[r]+'에서 '+action);if(i!==j)b.seen[i+'-'+r]=t}
 else if(i!==j){
 for(let [p,q,h] of [[a,b,j],[b,a,i]]){
 let key=h+'-'+r
 if(p.seen[key]==null||t-p.seen[key]>=8)note(p,t,rooms[r]+'에서 '+q.name+' 목격')
 p.seen[key]=t
 }
 }
 })
}
function step(g,i,d,t){
 let p=g.p[i],before=room(p.x,p.y);[p.x,p.y]=move(p.x,p.y,d)
 let r=room(p.x,p.y)
 if(r!==before){p.route.push([t,r]);note(p,t,'나 · '+rooms[r]+' 입장');observe(g,i,t)}
}
function act(g,i,t,poison){
 let p=g.p[i],r=room(p.x,p.y)
 if(!near(p.x,p.y)||p.until>t)return
 if(poison){
 if(i!==g.k||g.kill>=0||r!==g.dish||t<20||t>79)return
 g.kill=t;p.act='건배주 만지기';note(p,t,'잔에 독을 넣었다. 다른 방에서 알리바이를 만들자.')
 }else{
 p.act=p.tasks[p.done]===r?jobs[r]:'주변 조사'
 if(p.tasks[p.done]===r)p.done++
 if([2,3,4].includes(r)&&t>=20){p.act='건배주 만지기';note(p,t,jobs[r]+' 중 잔을 옮겼다.')}
 }
 p.until=t+3;observe(g,i,t,p.act)
 if(!poison&&[2,3,4].includes(r)&&g.dish===r)note(p,t,'백도진의 잔에만 금빛 초승달이 새겨져 있다.')
 if(!poison&&r===5&&g.kill>=0&&t>g.kill)note(p,t,'인화지에 비친 옷깃 · '+(g.p[g.k].id%2?'은색':'금색')+' 핀')
}
function bot(g,i,t){
 let p=g.p[i],must=i===g.k&&t>=26&&g.kill<0
 if(must){p.goal=g.dish;p.wait=0}
 if(p.wait>t)return
 let [x,y]=pos(p.goal)
 if(p.x===x&&p.y===y){
 act(g,i,t,must)
 p.wait=t+3+rnd(5);p.goal=p.tasks[p.done]??mix(all.filter(r=>r!==p.goal))[0];return
 }
 let exit=nextExit(room(p.x,p.y),p.goal)
 let a=exit?exit[0]:5,b=exit?exit[1]:2,c=p.x%11
 let d=c!==a?(c<a?1:3):b!==p.y?(p.y<b?2:0):exit[2]
 step(g,i,d,t)
}
function say(g,i,text){g.chat.push([i,text]);g.chat=g.chat.slice(-100)}
function discuss(g,now){
 if(g.kill<0){g.stage='end';g.prevent=true;return}
 g.stage='talk';g.deadline=now+240000
 let k=g.p[g.k],pool=g.p.map((_,i)=>i).filter(i=>i!==g.k)
 g.sus=g.p.map((p,i)=>p.id%2===k.id%2?i:-1).filter(i=>i>=0)
 g.p.forEach((p,i)=>{
 p.x=47+i%5;p.y=2+Math.floor(i/5)
 if(p.bot){
 let last=p.route.filter(([t,r])=>t<=g.kill).at(-1)?.[1]??6
 p.claim=i===g.k?mix(all.filter(r=>r!==g.dish))[0]:last
 let evidence=p.log.find(([t,msg])=>t===g.kill&&msg.includes(k.name+' · '+rooms[g.dish]+'에서 건배주'))
 p.proof=!!evidence&&i!==g.k
 let seen=p.log.filter(([t,msg])=>Math.abs(t-g.kill)<7&&msg.includes('목격')).at(-1)
 say(g,i,clock(g.kill)+'에 '+rooms[p.claim]+'에 있었어요. '+(p.proof?evidence[1]+'를 봤어요.':i===g.k?'혼자였어요.':seen?clock(seen[0])+' '+seen[1]+'.':'근처에서 본 사람은 없어요.'))
 }
 })
}
function voting(g,now){
 g.stage='vote';g.deadline=now+60000
 g.p.forEach((p,i)=>{
 if(!p.bot)return
 let choices=g.sus.filter(j=>i!==j)
 if(!choices.length)choices=g.p.map((_,j)=>j).filter(j=>j!==i)
 let suspects=choices.filter(j=>Math.abs((p.seen[j+'-'+g.dish]??-100)-g.kill)<6)
 p.vote=p.proof?g.k:mix(suspects.length?suspects:choices)[0]
 })
}
function tick(g,now){
 if(g.stage==='walk'){
 let t=Math.min(90,Math.floor((now-g.start)/1000))
 while(g.t<t){
 g.t++
 if(g.t===90){discuss(g,g.start+90000);break}
 g.p.forEach((p,i)=>{if(p.bot){bot(g,i,g.t);bot(g,i,g.t);if(g.t%2)bot(g,i,g.t)}})
 }
 }
 let humans=g.p.filter(p=>!p.bot)
 if(g.stage==='talk'&&(now>=g.deadline||humans.every(p=>p.ready)))voting(g,now>=g.deadline?g.deadline:now)
 if(g.stage==='vote'&&(now>=g.deadline||humans.every(p=>p.vote!==null)))g.stage='end'
}
function play(g,i,b,now){
 let p=g.p[i];tick(g,now)
 if(g.stage==='lobby'&&i===0&&b.op==='start'){
 let count=Number.isInteger(b.count)?b.count:5
 begin(g,now,Math.min(7,Math.max(g.p.length,4,count)),g.solo?b.mode:'random')
 }else if(g.stage==='walk'&&g.t>=0&&b.seq>p.seq&&Number.isSafeInteger(b.seq)){
 p.seq=b.seq;p.credit=Math.min(8,p.credit+Math.max(0,now-p.last)/145);p.last=now
 for(let d of Array.isArray(b.moves)?b.moves.slice(0,8):[]){
 if(p.credit<1||![0,1,2,3].includes(d))break
 step(g,i,d,g.t);p.credit--
 }
 if(b.op==='act'||b.op==='poison')act(g,i,g.t,b.op==='poison')
 }else if(g.stage==='talk'){
 if(b.op==='chat'&&typeof b.text==='string'&&b.text.trim()&&now-(p.lastChat||0)>450){
 p.lastChat=now;say(g,i,b.text.trim().slice(0,140))
 let j=b.ask,q=g.p[j]
 if(Number.isInteger(j)&&q?.bot){
 let fact=q.log.filter(([t,m])=>Math.abs(t-g.kill)<14&&m.includes('목격')).at(-1)
 say(g,j,j===g.k?'그 시간에는 '+rooms[q.claim]+'에 있었다니까요.':q.proof?g.p[g.k].name+' 님이 잔을 만졌어요.':fact?clock(fact[0])+' '+fact[1]+'.':'저는 '+rooms[q.claim]+'에 있었고, '+jobs[q.tasks[0]]+' 임무를 받았어요.')
 }
 }
 if(b.op==='ready')p.ready=true
 }else if(g.stage==='vote'&&b.op==='vote'&&Number.isInteger(b.target)&&g.p[b.target]&&i!==b.target&&p.vote===null)p.vote=b.target
 tick(g,now)
}
function view(g,i,now){
 let me=g.p[i],r=room(me.x,me.y),end=g.stage==='end',after=['talk','vote','end'].includes(g.stage)
 let v={code:g.code,solo:g.solo,stage:g.stage,i,now,start:g.start,deadline:g.deadline,t:g.t,chat:g.chat,
 p:g.p.map((p,j)=>({name:p.name,bot:p.bot,id:p.id,ready:p.ready,voted:p.vote!=null,...(after||room(p.x,p.y)===r?{x:p.x,y:p.y,act:p.until>g.t?p.act:''}:{}),...(end?{done:p.done}:{})}))}
 if(g.stage!=='lobby')Object.assign(v,{tasks:me.tasks,done:me.done,log:me.log,seq:me.seq,bad:g.k===i,...(g.k===i?{dish:g.dish,armed:g.kill>=0}:{})})
 if(after)Object.assign(v,{dish:g.dish,kill:g.kill,sus:g.sus})
 if(end)Object.assign(v,{k:g.k,prevent:g.prevent,counts:g.p.map((_,j)=>g.p.filter(p=>p.vote===j).length)})
 return v
}
