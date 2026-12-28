const rooms=['서재','음악실','온실','주방','연회장','암실','메인홀']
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
const roles=[['한서윤','피아니스트','도진이 내 곡을 훔쳤다. 원본을 되찾으러 왔다.'],['윤태오','사진사','도진의 밀수 사진을 비싸게 팔 생각이다.'],['강유리','상속인','삼촌의 새 유언장에서 내 이름이 사라졌다.'],['문해준','지배인','호텔 빚이 내 명의로 넘어오기 직전이다.'],['이솔','기자','아버지에게 누명을 씌운 도진을 취재 중이다.'],['류단','마술사','도진이 공연료를 가로챘다. 금시계를 대신 챙겼다.'],['차미주','화가','도진에게 판 초상화가 위작인 걸 들켰다.']]
roles.push(['오지한','경찰','폭풍 속 마지막 연락을 받고 월영도에 도착했다.'])
const topics=['그 시각 어디에 있었습니까?','무엇을 찾으러 왔습니까?','누구를 목격했습니까?']
const turnTime=n=>n<=4?'23:'+String(35+n*5).padStart(2,'0'):'00:'+String((n-4)*5).padStart(2,'0')
const floor=r=>r===6?'1층':[0,1,5].includes(r)?'2층':'1층'
const reveal=['잔의 밀랍에 찍힌 문양','복도 사진에 비친 소매','주문서에 끼인 핀 조각']
const features=[['달 문양','별 문양'],['흰 소매','검은 소매'],['금색 핀','은색 핀']]
const trait=(p,n)=>features[n][p.mark>>n&1]
const titleFor=p=>roles[p.id][0]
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
const participants=g=>g.p.map((_,j)=>j).filter(j=>j!==g.officer)
const valid=(g,j)=>Number.isInteger(j)&&participants(g).includes(j)
const active=(g,i)=>g.stage==='investigate'||(g.stage==='before'&&i!==g.officer)
const stamp=g=>g.stage==='verdict'?'최종':turnTime(g.turn)
function message(g,i,text){g.chat.push({i,text,time:stamp(g)});g.chat=g.chat.slice(-75)}
function record(g,p,text){p.notes.unshift([stamp(g),text]);p.notes=p.notes.slice(0,60)}
function begin(g,now){
 while(g.p.length<6)g.p.push({bot:true})
 let ids=mix([...mix([0,1,2,3,4,5,6]).slice(0,5),7])
 g.officer=ids.indexOf(7)
 let [k,h]=mix(participants(g)),mark=rnd(8),diff=mix([1,2,4,mix([3,5,6,7])[0]])
 Object.assign(g,{stage:'before',turn:1,k,h,site:2+rnd(3),kill:0,planned:1+rnd(4),chat:[],intel:[],sent:false,deadline:now+50000,accused:null,claims:{},tips:{}})
 g.p.forEach((p,i)=>Object.assign(p,{id:ids[i],mark:i===k?mark:i===g.officer?0:mark^diff.pop(),at:hall,bag:[],answer:rnd(3),notes:[],history:[],finds:[],last:'',order:null,asked:0,spoke:0}))
}
function clue(g,n){return reveal[n]+' · '+trait(g.p[g.k],n)}
function caseFiles(g){return [3*g.site+1,16,11]}
const hall=6
const keepsakes=['연주회 입장권','필름 케이스','어머니의 브로치','호텔 열쇠','취재 수첩','공연 카드','목탄 연필']
const spots=['난초 화분 옆 물받이','조리대 옆 은쟁반','초상화 밑 유리 진열장']
function witnessInfo(g,p){
 if(!p.trace)return null
 let item=keepsakes[p.id],spot=spots[g.site-2]
 let obj=item+((item.charCodeAt(item.length-1)-44032)%28?'을':'를');return {done:!!p.recalled,item,spot,recall:p.recalled||'',text:turnTime(g.kill)+'에 '+rooms[g.site]+(p.trace==='inside'?'에서 잔 부딪히는 소리에 놀라':' 앞을 지나다 잔 부딪히는 소리에 돌아보며')+' '+obj+' 떨어뜨렸다. '+spot+' 근처를 다시 살펴보자.'}
}
function recall(g,p){
 let info=witnessInfo(g,p)
 p.recalled='분실물 회수 · '+info.item+'. '+info.spot+'에 비쳤던 손이 떠올랐다. 잔에 무언가를 떨어뜨리던 사람의 손목에는 '+trait(g.p[g.k],0)+' 팔찌가 있었다.'
 if(!p.finds.includes(0))p.finds.push(0)
 return p.recalled
}
function inspectRoom(g,p,r){
 let findings=[]
 caseFiles(g).forEach((o,n)=>{
 if(Math.floor(o/3)!==r)return
 if(g.erased===n){findings.push(items[o][0]+'에 남은 흔적이 지워져 있다.');return}
 if(!p.finds.includes(n))p.finds.push(n)
 findings.push(clue(g,n))
 })
 if(!findings.length) findings.push(['투숙 대장에 입장 팔찌의 문양이 기록돼 있다. 명부에서 대조할 수 있다.','연주가 멈춘 시각은 '+turnTime(g.kill)+'. 그때의 행적을 물어보자.','이곳의 잔에는 다른 손님의 이름이 적혀 있다.','주문서가 찢겨 있다.','도진의 자리는 연단 옆이었다. 독이 들어간 장소는 '+rooms[g.site]+'이다.','현상액이 쏟아졌다.'][r])
 p.report={r,turn:g.turn,findings}
 record(g,p,rooms[r]+' 입장 · '+findings.join(' / '))
 return p.report
}
function canRest(g,i){
 let p=g.p[i]
 return i!==g.officer&&(i===g.k?!!g.kill:p.bag.length===3)&&(!p.trace||p.recalled)
}
function search(g,i,o,choice){
 let p=g.p[i],s=stories[p.id],file=caseFiles(g).indexOf(o),glass=[7,10,13].includes(o)
 let lost=file>=0&&g.erased===file&&g.stage==='investigate'
 let result=items[o][2]+' 필요한 것은 없었다.'
 if(lost)result='물증을 누군가 훼손했다. 남은 기록과 증언을 대조하자.';else if(g.stage==='investigate'&&file>=0){
 if(!p.finds.includes(file))p.finds.push(file)
 result=clue(g,file)
 }else if(glass)result+=Math.floor(o/3)===g.site?' 잔 아래 백도진의 서명이 보인다.':' 도진의 잔은 여기에 없다.'
 if(s&&i!==g.k){
 let n=p.bag.length,part=s[5+n]
 if(part&&o===part[0]){
 if(n===2&&choice!==p.answer)result='그곳에는 없었다. 두 번째 단서를 다시 읽어 보자.'
 else{
 let desc=n===2?s[2]:part[2].replace('★',s[7][3][p.answer])
 p.bag.push({item:part[1],desc})
 result='획득 · '+part[1]+' — '+desc+(!lost&&file>=0&&g.stage==='investigate'?' / '+clue(g,file):'')
 }
 }else if(p.bag.some((_,j)=>s[5+j][0]===o))result='이미 수색했다. 소지품을 확인하자.'+(!lost&&file>=0&&g.stage==='investigate'?' / '+clue(g,file):'')
 }
 return result
}
function botOrder(g,i){
 let p=g.p[i],s=stories[p.id]
 if(i===g.officer){
 let r=g.turn===5?g.site:5
 return g.turn<=6?{o:-1,r,inspect:true}:{o:-1,r:hall}
 }
 if(i===g.k&&g.stage==='before'&&g.turn===g.planned)return {o:3*g.site+1,kill:true}
 if(g.stage==='investigate'&&p.trace&&!p.recalled)return {o:-1,r:g.site,recall:true}
 let next=s[5+p.bag.length]
 if(i!==g.k&&next&&rnd(5)!==0)return {o:next[0],choice:p.answer}
 if(i===g.h&&g.stage==='investigate'&&!g.sent)return {o:g.erased===2?16:11}
 if((g.stage==='before'&&p.bag.length===3||canRest(g,i)))return {o:-1,r:hall}
 return {o:rnd(18)}
}
function statement(g,j,q){
 let p=g.p[j],old=p.history[g.kill-1],here=old.r
 if(q===1)return stories[p.id][4]
 if(j!==g.h&&rnd(5)===0)return '그 질문에는 답하지 않겠습니다.'
 if(q===2&&p.recalled&&j!==g.k)return p.recalled
 if(q===2){
 let seen=old.seen.filter(a=>j!==g.k||a!==g.h)
 return seen.length&&j!==g.k?rooms[here]+'에서 '+titleFor(g.p[seen[0]])+' 님을 봤어요.':'기억나는 사람이 없어요.'
 }
 let claim=j===g.k?mix([0,1,2,3,4,5].filter(r=>r!==g.site))[0]:here
 g.claims[j]=claim
 return turnTime(g.kill)+'에 '+rooms[claim]+'에 있었어요.'
}
function ask(g,j,q){
 let p=g.p[j];message(g,g.officer,titleFor(p)+' 님, '+topics[q])
 if(p.bot)message(g,j,statement(g,j,q))
 else{p.question=topics[q];record(g,p,'경찰의 질문 · '+topics[q])}
}
function tip(g,n){
 if(g.sent)return
 g.sent=true;g.intel.push(n)
 record(g,g.p[g.officer],'비밀 제보 · '+clue(g,n))
 record(g,g.p[g.h],'경찰에게 비밀 제보를 전달했다. '+clue(g,n))
}
function finish(g,j){
 g.stage='end';g.accused=j;g.deadline=null
}
function decide(g){
 let police=g.p[g.officer]
 let scores=participants(g).map(j=>{
 let p=g.p[j],score=0
 for(let n of new Set([...police.finds,...g.intel]))if(trait(p,n)===trait(g.p[g.k],n))score+=4
 if(g.claims[j]===g.site)score++
 if(g.claims[j]!=null&&g.claims[j]!==g.site&&Object.entries(g.claims).some(([i,r])=>Number(i)!==j&&r===g.claims[j]))score--
 for(let [a,b] of Object.entries(g.tips))if(b===j&&Number(a)!==j)score+=2
 return {j,score}
 })
 finish(g,mix(scores).sort((a,b)=>b.score-a.score)[0].j)
}
function resolve(g,now){
 let before=g.stage==='before'
 if(!before&&g.p[g.k].order?.erase)g.erased=caseFiles(g).indexOf(g.p[g.k].order.o)
 let orders=g.p.map((p,i)=>{
 if(!active(g,i))return null
 let order=p.rest?{o:-1,r:hall}:p.bot?botOrder(g,i):p.order||{o:-1,r:p.at<0?hall:p.at}
 if(before&&i===g.k&&!g.kill&&g.turn===4)order={o:3*g.site+1,kill:true}
 p.at=order.o<0?order.r:Math.floor(order.o/3)
 return order
 })
 g.p.forEach((p,i)=>{
 let order=orders[i];if(!order)return
 let o=order.o,action=o<0?'주변 관찰':items[o][0]+' 수색'
 let seen=orders.map((b,j)=>b&&i!==j&&p.at===g.p[j].at?j:-1).filter(v=>v>=0)
 p.history.push({r:p.at,seen})
 let result='잠시 멈춰 주변을 살폈다.'
 if(order.inspect){
 let report=p.report?.turn===g.turn?p.report:inspectRoom(g,p,order.r)
 result=report.findings.join(' / ');action='일괄 조사'
 }else if(order.recall){result=recall(g,p);action='분실물 찾기'}
 else if(order.kill){
 g.kill=g.turn
 let watchers=participants(g).filter(j=>j!==i&&g.p[j].at===g.site)
 if(watchers.length)watchers.forEach(j=>g.p[j].trace='inside')
 else g.p[mix(participants(g).filter(j=>j!==i))[0]].trace='door'
 for(let visitor of g.p.filter(v=>v.trace)){
 let line=visitor.trace==='inside'?'등 뒤에서':'메인홀로 가던 길에 '+rooms[g.site]+' 문틈으로'
 record(g,visitor,line+' 잔이 부딪히는 소리가 들렸다. 무언가 바닥에 떨어졌다.')
 }
 result='도진의 건배주에 독을 넣었다. 자정까지 다른 사람들과 어울려 의심을 피하자.'
 }else if(order.erase)result='이곳에 남긴 흔적을 없앴다. 이미 수집된 증거는 지울 수 없다.';else if(o>=0)result=search(g,i,o,order.choice)
 p.last=rooms[p.at]+' · '+action+' — '+result
 if(!order.inspect)record(g,p,p.last)
 for(let j of seen){
 let a=orders[j].o
 record(g,p,rooms[p.at]+'에서 '+titleFor(g.p[j])+' 목격 · '+(a<0?'주변 관찰':items[a][0]+' 수색'))
 }
 p.order=null
 })
 if(!before&&g.turn===8){
 for(let j of participants(g)){
 let a=g.p[j]
 if(!a.bot||j===g.k)continue
 let witness=a.history[g.kill-1]
 if(witness.r===g.site&&witness.seen.length&&rnd(3)!==0){
 let who=mix(witness.seen)[0];g.tips[j]=who
 message(g,j,turnTime(g.kill)+'에 '+rooms[g.site]+'에서 '+titleFor(g.p[who])+' 님을 봤어요. 그 사람에게도 물어보세요.')
 }
 }
 }
 if(!before&&g.p[g.h].bot&&!g.sent&&g.turn>=7){
 let found=g.p[g.h].finds
 if(found.length)tip(g,found.includes(2)?2:found[0])
 }
 if(g.turn===12||(!before&&g.turn>=7&&participants(g).every(j=>g.p[j].at===hall&&canRest(g,j)&&(g.p[j].rest||g.p[j].bot))&&(g.p[g.officer].bot||g.p[g.officer].at===hall))){
 g.p.forEach(p=>p.at=hall)
 g.stage='verdict';g.deadline=now+60000
 if(g.p[g.officer].bot)decide(g)
 return
 }
 g.turn++;g.deadline=now+(g.turn<5?50000:70000)
 if(g.turn===5){
 g.stage='investigate'
 for(let p of g.p){
 p.at=hall;p.rest=false
 if(p.trace)record(g,p,'분실물 · '+witnessInfo(g,p).text)
 }
 message(g,-1,'경찰이 도착했다. 전원이 1층 메인홀에 모였다.')
 message(g,-1,'자정의 건배 직후 백도진이 숨졌다. '+turnTime(g.kill)+', '+rooms[g.site]+'에서 잔에 독이 들어갔다.')
 for(let j of participants(g))if(g.p[j].bot)message(g,j,statement(g,j,0))
 }
 if(g.stage==='investigate'&&g.p[g.officer].bot){
 let humans=participants(g).filter(j=>!g.p[j].bot)
 let target=humans.length?humans[(g.turn-5)%humans.length]:participants(g)[0]
 if(g.turn<8||g.turn%2===0)ask(g,target,(g.turn-5)%3)
 }
}
function tick(g,now){
 while(g.stage==='before'||g.stage==='investigate'){
 let ready=g.p.every((p,i)=>!active(g,i)||p.bot||p.rest||p.order)
 if(!ready&&(g.solo||now<g.deadline))break
 resolve(g,ready?now:g.deadline)
 }
 if(g.stage==='verdict'&&!g.solo&&now>=g.deadline)finish(g,null)
}
function play(g,i,b,now){
 tick(g,now)
 if(g.stage==='lobby'&&i===0&&b.op==='start'){begin(g,now);tick(g,now);return}
 if(b.turn!==g.turn||b.phase!==g.stage)return
 let p=g.p[i],o=b.o,j=b.j
 if(g.stage==='verdict'&&i===g.officer&&b.op==='accuse'&&valid(g,j)){finish(g,j);return}
 if(!active(g,i))return
 if(b.op==='hall'&&!p.order&&!(i===g.k&&!g.kill&&g.turn===4)){p.at=hall;p.rest=false}
 if(b.op==='rest'&&!p.order&&canRest(g,i)&&g.stage==='investigate'){p.at=hall;p.rest=true}
 if(b.op==='visit'&&g.stage==='investigate'&&i===g.officer&&!p.order&&Number.isInteger(b.r)&&b.r>=0&&b.r<6){
 p.at=b.r;inspectRoom(g,p,b.r);p.order={o:-1,r:b.r,inspect:true}
 }
 if(b.op==='recall'&&!p.order&&g.stage==='investigate'&&p.trace&&!p.recalled){p.rest=false;p.order={o:-1,r:g.site,recall:true}}
 if(b.op==='order'&&!p.order&&Number.isInteger(o)&&o>=-1&&o<18){
 if(i===g.officer&&(o!==-1||b.r!==hall))return
 p.rest=false
 if(o===-1&&(!Number.isInteger(b.r)||b.r<0||b.r>6))return
 if(b.kill&&(i!==g.k||g.kill||g.stage!=='before'||o!==3*g.site+1))return
 if(i===g.k&&g.stage==='before'&&!g.kill&&g.turn===4&&!b.kill)return
 if(b.erase&&(g.stage!=='investigate'||i!==g.k||g.erased!=null||!caseFiles(g).includes(o)))return
 p.order={o,erase:!!b.erase,r:o===-1?b.r:undefined,choice:Number.isInteger(b.choice)?b.choice:null,kill:!!b.kill}
 }
 if(g.stage==='investigate'){
 if(b.op==='ask'&&i===g.officer&&valid(g,j)&&[0,1,2].includes(b.q)&&p.asked!==g.turn){
 p.asked=g.turn;ask(g,j,b.q)
 }
 if(b.op==='tip'&&i===g.h&&p.finds.includes(b.n))tip(g,b.n)
 if(b.op==='speak'&&i!==g.officer&&p.spoke!==g.turn){
 let text=''
 if(b.kind==='claim'&&Number.isInteger(b.r)&&rooms[b.r]&&b.r<=6){text=turnTime(g.kill)+'에 '+rooms[b.r]+'에 있었어요.';g.claims[i]=b.r}
 if(b.kind==='suspect'&&valid(g,j)&&i!==j){text=titleFor(g.p[j])+' 님이 수상합니다.';g.tips[i]=j}
 if(b.kind==='witness'&&valid(g,j)&&i!==j&&Number.isInteger(b.r)&&b.r>=0&&b.r<=6){
 text=turnTime(g.kill)+'에 '+rooms[b.r]+'에서 '+titleFor(g.p[j])+' 님을 봤습니다.'
 if(b.r===g.site)g.tips[i]=j
 else if(g.tips[i]===j)delete g.tips[i]
 }
 if(b.kind==='memory'&&p.recalled)text=p.recalled
 if(b.kind==='silent')text='답변을 거부하겠습니다.'
 if(b.kind==='cover')text=stories[p.id][4]
 if(text){p.spoke=g.turn;p.question='';message(g,i,text)
 if(['suspect','witness'].includes(b.kind)&&g.p[j]?.bot)message(g,j,statement(g,j,0))}
 }
 if(b.op==='chat'&&typeof b.text==='string'&&b.text.trim()&&now-(p.lastChat||0)>600){
 p.lastChat=now;message(g,i,b.text.trim().slice(0,140))
 }
 }
 tick(g,now)
}
function view(g,i,now){
 let p=g.p[i],end=g.stage==='end',cop=i===g.officer
 let v={code:g.code,solo:g.solo,i,stage:g.stage,now,turn:g.turn,deadline:g.solo?null:g.deadline,
 p:g.p.map((q,j)=>({name:q.name,bot:q.bot,id:q.id,mark:q.mark,ready:!!q.order||q.bot||!!q.rest,...(end?{won:j===g.officer?g.accused===g.k:j===g.k?!!g.kill&&g.accused!==j:q.bag.length===3&&g.accused!==j,done:q.bag.length,ending:j===g.officer?g.accused===g.k?'진범을 검거했다.':'사건을 해결하지 못했다.':j===g.k?g.accused===j?'범행이 드러났다.':'수사망을 빠져나갔다.':g.accused===j?'범인으로 몰려 모든 것을 잃었다.':stories[q.id][q.bag.length===3?2:3]}:{} )}))}
 if(g.stage==='lobby')return v
 let s=stories[p.id],n=p.bag.length,part=s?.[5+n]
 Object.assign(v,{at:p.at,rest:!!p.rest,canRest:g.stage==='investigate'&&!!canRest(g,i),witness:g.stage==='before'?null:witnessInfo(g,p),report:cop?p.report:null,cop,officer:g.officer,helper:i===g.h,killer:i===g.k,notes:p.notes,last:p.last,bag:p.bag,waiting:!!p.order,question:p.question,spoke:p.spoke===g.turn,asked:p.asked===g.turn,
 motive:cop?roles[7][2]:i===g.k?roles[p.id][2]+' 도진을 없애기로 결심했다.':s[1],goal:cop?'진범을 한 명 지목하라':i===g.k?'백도진을 살해하고 지목을 피하라':s[0],
 ...(i!==g.k&&!cop&&part?{lead:rooms[Math.floor(part[0]/3)],...(n===2?{puzzle:{o:part[0],prompt:part[2],options:part[3]}}:{})}:{}),
 ...(i===g.k?{site:g.site,kill:g.kill,erased:g.erased}:{}),...(i===g.h?{sent:g.sent}:{})})
 if(g.stage!=='before')Object.assign(v,{gathered:g.p.filter(x=>x.at===hall).length,chat:g.chat,site:g.site,kill:g.kill,evidence:p.finds.map(n=>[n,clue(g,n)]),intel:cop?g.intel.map(n=>clue(g,n)):[]})
 if(end)Object.assign(v,{k:g.k,h:g.h,accused:g.accused})
 return v
}
