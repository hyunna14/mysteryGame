const rooms=['서재','음악실','온실','주방','연회장','암실','1층 복도','중앙 계단','2층 복도']
const items=[
 ['책장','찾기','책등 사이로 종이 모서리가 보인다. 누군가 책을 빼내고 다시 꽂아 뒀다.'],
 ['금고','열기','서류가 칸마다 봉인돼 있다. 어느 칸인지 먼저 알아내야 한다.'],
 ['책상','서랍 열기','먹지 위에 지워진 서명이 남아 있다.'],
 ['악보대','악보 넘기기','작곡가 이름만 새 종이로 덧붙였다.'],
 ['피아노','덮개 열기','건반 뒤에 편지를 숨길 만한 틈이 있다.'],
 ['무대 가방','안감 살피기','낡은 안감 아래 금속이 부딪히는 소리가 난다.'],
 ['난초 화분','받침 들기','받침 아래에 물기 없는 사각형 자국이 있다.'],
 ['건배주','잔 살피기','온실의 잔에는 이슬이 맺혀 있다.'],
 ['벤치','방석 들기','방석 틈에 마른 꽃잎이 끼어 있다.'],
 ['식재료장','상자 열기','식재료와 함께 들어온 나무 상자에 세관 도장이 찍혀 있다.'],
 ['건배주','잔 살피기','주방에서 방금 닦아 놓은 잔이다.'],
 ['주문서','내역 읽기','식재료 값에 비해 총액이 지나치게 크다.'],
 ['초상화','액자 뒤 보기','도진의 초상화 뒤에 봉투가 고정돼 있다.'],
 ['건배주','잔 살피기','연회장에 놓인 잔마다 이름표가 달려 있다.'],
 ['외투','주머니 찾기','도진의 외투 안주머니가 묵직하다.'],
 ['필름함','필름 찾기','서로 다른 날짜가 적힌 필름 통이 가득하다.'],
 ['인화기','사진 인화','현상액이 아직 따뜻하다.'],
 ['사진 줄','사진 뒤집기','집게에 걸린 사진 뒷면마다 작은 번호가 있다.']
]
const duration=150
function objectAt(x,y){
 let r=room(x,y)
 if(r>=6)return -1
 return [0,1,2].map(k=>r*3+k).find(o=>{let [a,b]=spot(o);return Math.abs(a-x)<=1&&Math.abs(b-y)<=1})??-1
}
function spot(o){return [Math.floor(o/3)*11+2+(o%3)*3,2]}

const roles=[['한서윤','피아니스트','도진이 내 곡을 훔쳤다. 원본을 되찾으러 왔다.'],['윤태오','사진사','도진의 밀수 사진을 비싸게 팔 생각이다.'],['강유리','상속인','삼촌의 새 유언장에서 내 이름이 사라졌다.'],['문해준','지배인','호텔 빚이 내 명의로 넘어오기 직전이다.'],['이솔','기자','아버지에게 누명을 씌운 도진을 취재 중이다.'],['류단','마술사','도진이 공연료를 가로챘다. 금시계를 대신 챙겼다.'],['차미주','화가','도진에게 판 초상화가 위작인 걸 들켰다.']]
const floors=[[3,4,2],[0,1,5]]
const hall=r=>floors[0].includes(r)?6:8
function room(x,y){return Math.floor(x/11)}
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
function nextExit(r,goal){
 if(r===goal)return null
 if(r<6)return doors(r)[0]
 if(r===7)return doors(r).find(d=>d[3]===hall(goal))
 return doors(r).find(d=>d[3]===(hall(goal)===r?goal:7))
}
function clock(t){let sec=15*60+18*t;return '23:'+String(Math.floor(sec/60)).padStart(2,'0')+':'+String(sec%60).padStart(2,'0')}
const rnd=n=>Math.floor(Math.random()*n),mix=a=>{a=[...a];for(let j=a.length-1;j>0;j--){let k=rnd(j+1);[a[j],a[k]]=[a[k],a[j]]}return a}
// Private progression stays on the server. Each lead unlocks the next interaction.
const stories=[
 ['내 이름으로 첫 곡을 출판하기','도진이 내 곡을 자기 이름으로 팔려 한다. 마지막 리허설 때 그가 악보대에서 내 원고를 가져갔다.','서명한 원고를 출판사에 보냈다. 초판에는 한서윤의 이름이 실린다.','원고를 되찾지 못했다. 출판사는 도진의 이름으로 인쇄를 시작했다.','공연 순서가 바뀌어서 악보를 확인했어요.',
 [3,'찢어진 대출표','내 원고 대신 서재 대출표가 꽂혀 있다. 도진의 필체로 “서쪽 책장, 시집 사이”라고 적혀 있다.'],
 [0,'자필 악보','시집 사이에서 내 악보를 찾았다. 작곡 날짜가 적힌 마지막 장만 없다. 여백에 “피아노 속 ★ 건반 아래”라고 쓰여 있다.'],
 [4,'서명과 날짜가 있는 마지막 장','어느 건반을 들어 볼까?',['흰색','검은색','금박']]],
 ['밀수 사진을 단독 판매하기','신문사가 원본 필름을 넘기면 내 빚을 대신 갚겠다고 했다. 밀수 화물은 주방 식재료로 위장해 들어왔다.','밀수 사진 독점 계약금으로 빚을 모두 갚았다.','원본을 넘기지 못해 신문사와의 계약이 깨졌다.','호텔 홍보 사진을 고르던 중이었어요.',
 [9,'화물 표찰','나무 상자에서 내 촬영용 표찰이 나왔다. 암실 필름함에서 같은 번호를 찾자.'],
 [15,'압수된 필름','표찰과 맞는 통 안에 필름이 있다. 인화기에 넣을 때 ★ 필터를 써야 배의 이름까지 보인다.'],
 [16,'선명이 보이는 밀수 사진','인화기에 어떤 필터를 끼울까?',['적색','청색','황색']]],
 ['어머니의 몫을 되찾기','삼촌이 어머니 집까지 호텔 재산에 넣었다. 나를 상속에서 뺀 새 유언장보다 먼저 증여한 증거가 필요하다. 삼촌의 외투에 공증인 편지가 있다.','증여 계약서를 확보했다. 어머니는 집을 지킬 수 있게 됐다.','증여 날짜를 입증할 서류가 없어 집이 경매에 넘어갔다.','삼촌이 외투를 가져다 달라고 하셨어요.',
 [14,'공증인 편지','“사모님이 아끼던 온실 난초 화분 밑에 열쇠를 두었습니다.”'],
 [6,'공증 보관함 열쇠','작은 열쇠의 꼬리표에 “서재 금고 · ★”라고 적혀 있다.'],
 [1,'증여 계약서','금고 어느 칸에 열쇠를 넣을까?',['동쪽 칸','가운데 칸','서쪽 칸']]],
 ['내 명의의 빚을 지우기','호텔 빚의 보증인 칸에 내 서명이 위조됐다. 주방 주문서의 가짜 거래처부터 추적해 위조 증거를 모으자.','위조에 쓰인 도장과 전표를 대조해 보증 책임을 벗었다.','보증서의 서명을 뒤집지 못해 빚이 내 몫이 됐다.','오늘 저녁 식자재 정산을 맡았어요.',
 [11,'허위 전표','공급업체 주소가 호텔과 같다. 결재란에 서재 책상 서랍 번호가 연필로 적혀 있다.'],
 [2,'도장 제작 영수증','내 이름으로 도장을 새겼다. 보관 위치는 “연회장 초상화 뒤 ★ 봉투”.'],
 [12,'위조 도장','어떤 봉투를 떼어 낼까?',['갈색','흰색','회색']]],
 ['아버지의 누명을 벗기기','도진은 아버지가 밀수품을 넘겼다고 증언했다. 같은 시각 아버지는 온실에 있었다. 벤치에 남긴 쪽지를 찾아야 한다.','시각이 찍힌 원본 사진을 신문에 실어 아버지의 결백을 입증했다.','마감까지 사진을 확보하지 못해 아버지의 혐의가 남았다.','연회 풍경을 취재하러 왔어요.',
 [8,'아버지의 쪽지','“그날 온실에서 찍은 사진이 암실 사진 줄에 걸려 있단다.”'],
 [17,'촬영 번호표','아버지 뒤로 시계가 보인다. 사진 뒷면에는 “원판은 서재 책장 ★ 사전 속”이라고 쓰여 있다.'],
 [0,'시계가 찍힌 원판','어느 사전을 펼칠까?',['영어','독일어','프랑스어']]],
 ['가로챈 공연료를 돌려받기','도진이 공연료를 지급했다고 거짓말했다. 대신 챙긴 금시계로는 단원들 몫이 모자란다. 무대 가방에서 계약서를 꺼내자.','미지급 영수증과 현금을 확보했다. 단원들에게 밀린 급료를 나눠 줬다.','단원들에게 돌아갈 돈은 끝내 찾지 못했다.','무대 소품을 찾고 있었어요.',
 [5,'공연 계약서','정산금은 식재료 대금으로 위장했다. 계약 번호와 같은 주방 주문서를 찾자.'],
 [11,'정산 지시서','“단원들 몫은 도진의 외투 ★ 주머니에 넣어 둘 것.”'],
 [14,'봉인된 공연료','어느 주머니를 확인할까?',['왼쪽','오른쪽','안쪽']]],
 ['위작의 책임을 밝히기','도진은 모사본을 진품으로 팔고 나만 고발하려 한다. 연회장 초상화 뒤에 숨겨 둔 주문 기록을 찾아야 한다.','도진의 자필 모사 의뢰서를 공개해 공모 혐의를 벗었다.','모사 의뢰를 입증하지 못해 화랑이 거래를 끊었다.','초상화에 습기가 찼는지 확인했어요.',
 [12,'화랑의 접수증','접수증에 “도진의 개인 장부에 기록”이라고 쓰여 있다. 장부는 서재 책상 서랍에 있다.'],
 [2,'장부에서 뜯은 쪽지','“모사 의뢰서 원본은 온실 벤치의 ★ 방석 안에 보관.”'],
 [8,'모사 의뢰서 원본','어떤 방석의 솔기를 풀까?',['줄무늬','꽃무늬','민무늬']]]
]
function mission(p){
 let story=stories[p.id],next=story[p.done+5]
 return {title:story[0],motive:story[1],target:next?.[0],question:p.done===2?next[2]:null,choices:p.done===2?next[3]:null,bag:p.bag,feedback:p.feedback}
}

const all=[0,1,2,3,4,5]
function begin(g,now,count,mode,desired){
 while(g.p.length<count)g.p.push({bot:true})
 let ids=mix([0,2,4,6]).slice(0,Math.ceil(g.p.length/2)).concat(mix([1,3,5]).slice(0,Math.floor(g.p.length/2)));ids=mix(ids);let k=mode==='killer'?0:mode==='detect'?1+rnd(g.p.length-1):rnd(g.p.length)
 if(g.solo&&Number.isInteger(desired)&&roles[desired]){
 let j=ids.indexOf(desired)
 if(j<0){j=ids.findIndex(n=>n%2===desired%2);ids[j]=desired}
 ;[ids[0],ids[j]]=[ids[j],ids[0]]
 }
 Object.assign(g,{stage:'walk',start:now+8000,k,t:-1,dish:mix([2,3,4])[0],chat:[],kill:-1})
 g.p.forEach((p,i)=>{
 let id=ids[i],tasks=stories[id].slice(5).map(e=>e[0])
 Object.assign(p,{id,bag:[],answer:rnd(3),x:68+i,y:3,name:p.bot?roles[id][0]:p.name,tasks,done:0,log:[],seen:{},route:[],vote:null,credit:2,last:g.start,act:'',until:0,ready:false,goal:tasks[0],wait:0,seq:0})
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
function act(g,i,t,poison,target,choice){
 let p=g.p[i],r=room(p.x,p.y),o=objectAt(p.x,p.y),story=stories[p.id]
 const feedback=(title,text)=>p.feedback={seq:p.seq,title,text}
 if(o<0||target!==o)return feedback('수색 중단','물건 옆에 멈춰서 다시 시도하세요.')
 if(p.until>t)return feedback('잠시만요','방금 살펴본 물건을 내려놓고 있어요.')
 let glass=[7,10,13].includes(o),label=items[o][0]
 if(poison){
 if(i!==g.k||g.kill>=0||o!==g.dish*3+1||t<20||t>=duration-10)return
 g.kill=t;feedback('건배주','독을 넣었다. 이제 내 목적을 마저 이루고 알리바이를 만들자.')
 }else if(o===p.tasks[p.done]){
 let part=story[5+p.done]
 if(p.done===2&&choice!==p.answer){
 feedback('찾지 못했다','여기에는 없다. 소지품에서 두 번째 단서를 다시 읽자.')
 }else{
 let desc=p.done===2?story[2]:part[2].replace('★',story[7][3][p.answer])
 p.bag.push({title:part[1],desc,t,o});p.done++
 feedback(part[1],desc)
 }
 }else{
 let found=p.bag.find(c=>c.o===o)
 let desc=found?'이미 챙겼다. '+found.desc:items[o][2]
 if(glass)desc+=r===g.dish?' 잔에 백도진의 이름이 새겨져 있다.':' 백도진의 잔은 여기에 없다.'
 if(o===16&&g.kill>=0&&t>g.kill)desc+=' 사진에 비친 옷깃은 '+(g.p[g.k].id%2?'은색':'금색')+' 핀이다.'
 feedback(label,desc)
 }
 p.act=glass?'건배주 만지기':label+' 수색'
 p.until=t+2;observe(g,i,t,p.act)
 if(!p.bot)note(p,t,'개인 기록 · '+p.feedback.title+' — '+p.feedback.text)
}
function bot(g,i,t){
 let p=g.p[i],must=i===g.k&&t>=32&&g.kill<0
 if(must){p.goal=g.dish*3+1;p.wait=0}
 if(p.wait>t)return
 let [x,y]=spot(p.goal)
 if(p.x===x&&p.y===y){
 if(!must&&p.done===3){
 // After securing their property, seek a witness away from the scene.
 let witnesses=g.p.filter(q=>q!==p&&room(q.x,q.y)<6&&(i!==g.k||room(q.x,q.y)!==g.dish))
 let place=witnesses.length?room(mix(witnesses)[0].x):i===g.k&&g.dish===4?1:4
 p.goal=place*3+rnd(3);p.wait=t+7+rnd(8)
 return
 }
 act(g,i,t,must,p.goal,p.answer)
 p.wait=t+4+rnd(6)
 p.goal=p.tasks[p.done]??(i===g.k&&g.dish===4?4:13)
 return
 }
 let exit=nextExit(room(p.x,p.y),Math.floor(p.goal/3))
 let a=exit?exit[0]:x%11,b=exit?exit[1]:y,c=p.x%11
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
 let t=Math.min(duration,Math.floor((now-g.start)/1000))
 while(g.t<t){
 g.t++
 if(g.t===duration){discuss(g,g.start+duration*1000);break}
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
 if(b.op==='act'||b.op==='poison')act(g,i,g.t,b.op==='poison',b.target,b.choice)
 }else if(g.stage==='talk'){
 if(b.op==='chat'&&typeof b.text==='string'&&b.text.trim()&&now-(p.lastChat||0)>450){
 p.lastChat=now;say(g,i,b.text.trim().slice(0,140))
 let j=b.ask,q=g.p[j]
 if(Number.isInteger(j)&&q?.bot){
 let fact=q.log.filter(([t,m])=>Math.abs(t-g.kill)<14&&m.includes('목격')).at(-1)
 say(g,j,/목적|임무|이유|왜|찾|뭐|무엇/.test(b.text)?stories[q.id][4]:j===g.k?'그 시간에는 '+rooms[q.claim]+'에 있었다니까요.':q.proof?g.p[g.k].name+' 님이 잔을 만졌어요.':fact?clock(fact[0])+' '+fact[1]+'.':stories[q.id][4])
 }
 }
 if(b.op==='ready')p.ready=true
 }else if(g.stage==='vote'&&b.op==='vote'&&Number.isInteger(b.target)&&g.p[b.target]&&i!==b.target&&p.vote===null)p.vote=b.target
 tick(g,now)
}
function view(g,i,now){
 let me=g.p[i],r=room(me.x,me.y),end=g.stage==='end',after=['talk','vote','end'].includes(g.stage)
 let v={code:g.code,solo:g.solo,stage:g.stage,i,now,start:g.start,deadline:g.deadline,t:g.t,chat:g.chat,
 p:g.p.map((p,j)=>({name:p.name,bot:p.bot,id:p.id,ready:p.ready,voted:p.vote!=null,...(after||room(p.x,p.y)===r?{x:p.x,y:p.y,act:p.until>g.t?p.act:''}:{}),...(end?{done:p.done,title:stories[p.id][0],outcome:stories[p.id][p.done===3?2:3]}:{})}))}
 if(g.stage!=='lobby')Object.assign(v,{mission:mission(me),done:me.done,log:me.log,seq:me.seq,bad:g.k===i,...(g.k===i?{dish:g.dish,armed:g.kill>=0}:{})})
 if(after)Object.assign(v,{dish:g.dish,kill:g.kill,sus:g.sus})
 if(end)Object.assign(v,{k:g.k,prevent:g.prevent,counts:g.p.map((_,j)=>g.p.filter(p=>p.vote===j).length)})
 return v
}
