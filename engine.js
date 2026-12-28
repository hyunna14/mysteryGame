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
 let [k,a,b,c,d]=mix(guests(g)),[h,e,f,u,v]=mix(guests(g))
 Object.assign(g,{k,h,a,b,d,e,f,u,v,shock:mix([k,a,b]),print:mix([k,b,c]),entry:mix([k,c,a]),safe:mix([h,e]),trust:mix([h,f]),donors:mix([h,e,u]),pair:mix(guests(g)).slice(0,2)})
 g.p.forEach((p,j)=>{if(j!==g.c)p.order=mix([2,4,6,8,10,0]).flatMap(n=>mix([n,n+1]));else p.order=[2,8,10,4,0,6]})
}
function evidence(g,n){
 const codes=a=>a.map(j=>g.p[j].badge).join(' · '),names=a=>a.map(j=>nameOf(g.p[j])).join(' · ')
 return [
 '봉인 안쪽에 유태건의 자필 조건이 있다. “내 지분을 포기하고, 피험자의 원본 기억을 지킨 사람에게 전 재산을 남긴다.” 지분 포기에 서명한 사람은 '+names(g.trust)+' 두 명이다.',
 '공개 직전 녹화된 회장의 입이 움직인다. “내 부고를 믿은 다섯 사람이 어떤 선택을 하는지 보고 싶었어. 돈이 걸려도 환자들을 지켜 줄까?” 영상 뒤로 집무실 벽난로가 보인다.',
 '깨진 상패 손잡이에서 피부 조직이 나왔다. 혈액이 섞여 판독 범위가 넓다. 손으로 잡은 사람의 생체형은 '+codes(g.print)+' 중 하나다. 회장의 상처에서 같은 흑요석 가루가 검출됐다.',
 '의자 밑 녹음기를 돌리자 회장이 말한다. “내가 살아 있는 걸 어떻게 알았지?” 낯선 목소리가 소리친다. “내 기억까지 팔았잖아!” 책상이 밀리고 유리가 깨진다.',
 '원본 보존 스위치를 누른 두 계정은 '+codes(g.safe)+'다. 다른 계정은 수익 배당을 택했다. 이름 대신 밴드 번호만 남았다. 지분을 포기한 명단과 대조해야 한다.',
 '장치는 밤 9시 30분에 이미 예약돼 있었다. 예약자는 유태건. 10시 정각에 다섯 밴드의 직전 30분 기억이 동시에 차단됐다. 손님들을 공개실로 불러들인 것도 같은 예약이다.',
 '관수 장치가 켜진 직후 찍힌 신발 자국이 집무실 비상문까지 이어진다. 온실 게이트를 통과한 밴드는 '+codes([g.k,g.d])+'다. 단, 한 줄은 온실로 되돌아왔다.',
 '난초 사이에 빈 밴드 껍질이 있다. 일련번호는 '+g.p[g.d].badge+'. 정비 기록에는 “온실에서 파손, 즉시 같은 번호로 재발급”이라고 적혀 있다. 껍질만으로 위치를 확정할 수 없다.',
 '회장의 심전도는 21시 54분 끊겼다. 바로 직전 강한 충격을 감지한 세 손님의 손목 센서는 '+codes(g.shock)+'다. 충격은 넘어지거나 문을 두드릴 때도 찍힌다.',
 '회장에게 처방된 약은 가사 상태를 연출하는 실험약이었다. 해독제 투여 기록은 21시 26분. 부고가 나간 뒤에도 회장의 맥박은 정상으로 돌아왔다.',
 '멈춰 있던 복도 카메라의 로컬 캐시를 열었다. 입장 시점의 얼굴과 밴드 짝이 남았다. '+guests(g).map(j=>nameOf(g.p[j])+' '+g.p[j].badge).join(' / ')+'.',
 '집무실 문에 비친 실루엣은 하나뿐이다. 출입 센서가 직접 잡은 밴드와 양옆 중계기의 신호가 겹쳤다. 후보는 '+codes(g.entry)+'다. 의료실의 충격 기록과 상패 분석을 함께 살펴보자.'
 ][n]
}
function phone(g,i){
 let p=g.p[i],logs=[]
 if(i===g.c)return ['21:05　유태건 회장 사망 속보. 사망진단서는 발급되지 않았다.','22:01　비상 호출. 집무실에서 신원 미상의 사망자 발견.','22:04　현장 감식반이 사망자의 신원을 유태건으로 확인했다.']
 logs.push('21:29　초대장 · 유태건 회장의 유언 공개식에 초대합니다. 입장 밴드 '+p.badge+'.','21:36　잔여 배터리 41%. 보안 펄스 동의서에 내 서명이 남아 있다.')
 if(p.found.includes(cast[p.id][5]))logs.push('21:38　복구된 메모 · '+cast[p.id][4])
 if(p.found.includes(4))logs.push('21:42　백업 선택 내역 · '+(g.safe.includes(i)?'피험자 원본 보존에 동의.':'배당 수익 수령에 동의.'))
 if(p.found.includes(0))logs.push('21:44　전자 지갑 · 지분 포기 문서에 '+(g.trust.includes(i)?'서명했다.':'서명하지 않았다.'))
 if(p.found.includes(6))logs.push('21:48　위치 조각 · '+([g.k,g.d].includes(i)?'온실 게이트를 지났다.':'온실 게이트에 내 기록은 없다.'))
 if(p.found.includes(11))logs.push('21:52　근거리 통신 · '+(g.entry.includes(i)?'집무실 문과 연결된 신호가 있다.':'집무실 부근 신호가 없다.'))
 if(p.found.includes(8))logs.push('21:53　건강 앱 · '+(g.shock.includes(i)?'손목에 큰 충격이 있었다.':'걸음 수는 그대로였다. 충격 알림 없음.'))
 if(p.found.includes(3))logs.push('21:53　통화 초안 · '+(i===g.k?'“왜 내 기억을 팔았어요?” 전송 실패.':i===g.a?'잠긴 문을 세 번 두드렸다. 누군가 소리를 질렀다.':'멀리서 무언가 부서지는 소리가 들린다.'))
 logs.push('21:58　전원 복귀 안내 · 공개실 지정석에 앉아 주세요.','22:00　신경망 연결 끊김. 최근 30분을 읽을 수 없습니다.')
 return logs
}
function ai(g,j,q){
 let p=g.p[j],s=q.replace(/\s/g,''),knows=n=>p.found.includes(n)
 if(j===g.c)return '제보를 기록했습니다. 시간과 밴드 번호를 함께 대조해 보죠.'
 let evade=(j===g.k&&knows(3))||p.hidden
 if(/밴드|번호|코드/.test(s))return evade?'제 밴드는 '+g.p[g.d].badge+'였던 것 같아요. 확신은 못 해요.':'제 초대장에는 '+p.badge+'라고 적혀 있어요.'
 if(/상속|유언|포기|지분|원본|배당/.test(s))return !knows(4)&&!knows(0)?'문서가 열리지 않아요. '+cast[p.id][3]:g.safe.includes(j)?'기억을 보존했어요. 하지만 지분 서명도 확인해야 해요.':'원본을 지키려 했어요. 입금 내역은 보여줄 수 없어요.'
 if(/충격|손목|상패|흉기/.test(s))return !knows(8)?'아직 건강 앱을 복구 못 했어요.':evade?'제 센서는 고장 났어요.':g.shock.includes(j)?'충격이 기록돼 있어요. 뭘 때렸는지는 모르겠어요.':'충격 기록은 없습니다.'
 if(/온실|발자국/.test(s))return j===g.d?'온실에서 밴드가 깨져서 갈아 끼웠어요.':knows(6)&&!evade&&j===g.k?'온실 쪽을 지난 것 같아요.':'온실에 간 기억이 없어요.'
 if(/누가|범인|수상|의심/.test(s))return evade?nameOf(g.p[g.d])+' 씨가 밴드를 바꾼 이유를 물어봐요.':knows(2)&&knows(8)?'상패와 충격 기록에 겹치는 번호부터 확인해 봐요.':'기억이 없는데 누구라고 단정할 순 없죠.'
 if(/회장|살아|부고|관계|목적|돈/.test(s))return cast[p.id][3]+' 그래도 정말 살아 계신 줄은 몰랐어요.'
 if(/어디|집무실|뭐|무엇|행적|했|알리바이|시|분/.test(s))return evade?'공개실 밖으로 안 나갔어요.':knows(11)&&g.entry.includes(j)?'집무실 신호가 잡혔어요. 들어갔다는 증거는 아니죠.':knows(cast[p.id][5])?'기록을 보니 '+cast[p.id][4]:'공개실에서 정신을 차린 것밖에 기억나지 않아요.'
 return ['그 이야기는 둘만 있을 때 해요.','아직 기록이 온전하지 않아요. 어떤 장소를 말하는 거죠?','말씀드리기 곤란하네요. 제 사정도 있으니까요.'][p.id%3]
}
function start(g,now){
 g.stage='play';g.last=now;g.start=now
 g.p.forEach((p,j)=>{p.moveAt=now;p.next=now+1000+j*440;p.r=0})
 msg(g,g.c,'유태건 회장이 방금 집무실에서 살해됐습니다. 21시 30분부터 22시까지의 기록을 복구해 주세요.')
}
function collect(g,i,n){
 let p=g.p[i]
 if(!p.found.includes(n))p.found.push(n)
 if(g.blocked[n]!=null)delete g.blocked[n]
 if(g.pair.includes(i)&&n===9&&!p.partner)p.partner=true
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
 if(i!==g.c&&i===g.k&&n===3)lock(g,i,n)
 else if(i!==g.c&&p.found.length===3){msg(g,i,ai(g,i,'어디서 무엇을 했어요?'))}
 else if(i===g.c&&p.found.length%2===0){ask(g,-1,['밴드 번호를 알려 주세요.','집무실에 갔던 사람이 있나요?','손목에 충격이 있습니까?'][p.found.length/2-1])}
}
function ask(g,j,text){
 if(j!==-1&&!valid(g,j))return
 g.q++;msg(g,g.c,(j<0?'모두에게':nameOf(g.p[j])+' 님에게')+' · '+text)
 for(let a of guests(g))if(j<0||a===j){
 let p=g.p[a]
 if(p.bot)msg(g,a,ai(g,a,text));else p.question=text
 }
}
function guess(g,p){
 let scores=guests(g).map(j=>{
 let score=0
 for(let [n,list] of [[2,g.print],[8,g.shock],[11,g.entry],[6,[g.k,g.d]]])if(p.found.includes(n)&&list.includes(j))score+=n===6?1:3
 if(p.tip===j)score+=1
 return {j,score}
 })
 return mix(scores).sort((a,b)=>b.score-a.score)[0].j
}
function settle(g,j){
 if(g.stage!=='play')return
 g.accused=j;g.stage='end';g.deadline=null
 for(let i of guests(g)){
 let p=g.p[i]
 if(p.bot&&!p.filed){
 let know=p.found.includes(4)&&p.found.includes(0)
 p.filed={killer:guess(g,p),heir:know&&p.found.includes(10)?g.h:i}
 }
 }
 let eligible=guests(g).filter(i=>i!==j&&g.p[i].filed)
 let score=i=>{let p=g.p[i];return (p.filed.heir===g.h?5:0)+(p.filed.killer===g.k?4:0)+Number(p.partner&&g.pair.every(a=>g.p[a].partner))+Number(p.found.includes(cast[p.id][5]))}
 g.winner=eligible.includes(g.h)&&g.p[g.h].filed.heir===g.h?g.h:mix(eligible).sort((a,b)=>score(b)-score(a)||g.p[b].found.length-g.p[a].found.length)[0]??null
}
function tick(g,now){
 if(g.stage!=='play')return
 let dt=Math.min(1800,now-g.last)
 if(dt>=350){g.last=now;g.p.forEach((p,j)=>{if(p.bot)moveBot(g,j,now,dt)})}
 if(g.deadline&&now>=g.deadline)settle(g,g.p[g.c].bot?guess(g,g.p[g.c]):null)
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
 if(j===g.c&&/범인|의심|수상/.test(text))g.p[j].tip=guests(g).find(a=>text.includes(nameOf(g.p[a])))
 save(j,i,ai(g,j,text))
 }
 }
 if(op==='file'&&i!==g.c&&valid(g,b.killer)&&valid(g,b.heir)&&p.found.length>=3){
 p.filed={killer:b.killer,heir:b.heir}
 if(!g.deadline)g.deadline=now+180000
 msg(g,i,'유산 청구서를 봉인했습니다. 제 추리는 비공개로 남깁니다.')
 }
 if(op==='accuse'&&i===g.c&&valid(g,j)&&p.found.length>=3)settle(g,j)
 if(op==='resolve'&&g.p[g.c].bot&&p.filed&&g.p.every((a,k)=>k===g.c||a.bot||a.filed))settle(g,guess(g,g.p[g.c]))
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
 v.cop=i===g.c;v.me=p.id;v.badge=p.badge
 if(g.stage==='intro')return v
 Object.assign(v,{deadline:g.deadline,chat:g.chat,mail:p.private,question:p.question,phone:phone(g,i),position:{r:p.r,x:p.x,y:p.y},nearby:g.p.map((a,j)=>a.r===p.r?{j,x:a.x,y:a.y,scan:a.scanning}:null).filter(Boolean),
 found:p.found.map(n=>({n,text:evidence(g,n),public:g.p.some(x=>x.shared.includes(n)),shared:p.shared.includes(n)})),hidden:p.hidden,blocked:Object.keys(g.blocked).map(Number),filed:p.filed,
 partner:g.pair.includes(i)?{j:g.pair.find(j=>j!==i),count:g.pair.filter(a=>g.p[a].partner).length}:null,allFiled:g.p.every((a,k)=>k===g.c||a.bot||a.filed)})
 v.challenges=[p.r*2,p.r*2+1].map(n=>{let {answer,...desc}=challenge(n,p.id,g.seed);return desc})
 if(g.stage==='end')Object.assign(v,{killer:g.k,heir:g.h,winner:g.winner,accused:g.accused,identities:g.p.map(a=>a.badge),results:g.p.map(a=>a.filed)})
 return v
}
