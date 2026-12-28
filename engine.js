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
const scene=g=>'자정, '+rooms[g.site]+'의 문이 열렸다. 백도진은 홀로 바닥에 쓰러져 있었다. 경찰은 문을 봉쇄하고 손님 다섯을 메인홀로 불렀다.'
const autopsy=()=> '사망 추정 시각은 23:30~00:00 사이입니다. 입술과 잔에 남은 성분이 일치해 사인은 급성 중독으로 추정됩니다.'
const promptFor=()=> '연회가 끝난 밤 11시 반부터 자정까지 어디에서 무엇을 하셨습니까?'
const turnTime=n=>n<=4?'23:'+String(35+n*5).padStart(2,'0'):'00:'+String((n-4)*5).padStart(2,'0')
const floor=r=>r===6?'1층':[0,1,5].includes(r)?'2층':'1층'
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
const stamp=g=>g.stage==='investigate'?'수사 '+(g.turn-4):g.stage==='verdict'?'최종':turnTime(g.turn)
function message(g,i,text){g.chat.push({i,text,time:stamp(g)});g.chat=g.chat.slice(-75)}
function record(g,p,text){p.notes.unshift([stamp(g),text]);p.notes=p.notes.slice(0,60)}
function begin(g,now){
 while(g.p.length<6)g.p.push({bot:true})
 let ids=mix([...mix([0,1,2,3,4,5,6]).slice(0,5),7])
 let volunteers=g.p.map((p,i)=>p.volunteer?i:-1).filter(i=>i>=0)
 if(volunteers.length){let c=mix(volunteers)[0],k=ids.indexOf(7);[ids[c],ids[k]]=[ids[k],ids[c]]}
 g.officer=ids.indexOf(7)
 let [k,h]=mix(participants(g)),mark=rnd(8),diff=mix([1,2,4,mix([3,5,6,7])[0]])
 let group=mix([[0,5,6],[1,2,3,4]].map(a=>mix(participants(g).filter(i=>i!==k&&a.includes(ids[i])))).filter(a=>a.length>=2))[0]
 g.team=group.slice(0,2+rnd(2));g.teamRoom=[0,5,6].includes(ids[group[0]])?1:0
 Object.assign(g,{stage:'before',turn:1,k,h,site:2+rnd(3),kill:0,planned:1+rnd(4),chat:[],intel:[],sent:false,deadline:now+50000,accused:null,claims:{},tips:{}})
 g.p.forEach((p,i)=>Object.assign(p,{id:ids[i],mark:i===k?mark:i===g.officer?0:mark^diff.pop(),at:hall,bag:[],answer:rnd(3),notes:[],history:[],finds:[],last:'',order:null,asked:0,spoke:0}))
 setupTrail(g)
}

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
 p.recalled=info.item+' 회수. '+info.spot+'에 비쳤던 손이 떠올랐다. 잔에 무언가를 떨어뜨리던 손목에 '+trait(g.p[g.k],0)+' 팔찌가 있었다. 잔 밑에는 파란 종이가 붙어 있었다.'
 if(!p.finds.includes(0))p.finds.push(0)
 return p.recalled
}
function setupTrail(g){
 let [b,a,c,d]=mix(participants(g).filter(j=>j!==g.k))
 g.trail={numbers:mix([12,17,23,29,32,38]),cards:mix([g.k,a,b]),keys:mix([g.k,b,c]),returned:b,carrier:mix([a,c,d,g.k])[0],swap:mix([a,c,d])[0]}
}
function background(g,i){
 let t=g.trail,details=[]
 if(t.keys.includes(i))details.push('보관장 열쇠 '+t.numbers[i]+'번을 빌렸다.'+(t.returned===i?' 밤 11시 25분에 온실 관리인에게 반납했다.':' 아직 반납하지 않았다.'))
 if(t.cards.includes(i))details.push('내 자리에서 파란 교환권을 받았다.')
 if(t.carrier===i)details.push('연회 도중 도진에게 첫 잔을 날랐다. 그는 한 모금도 마시지 않고 돌려보냈다.')
 if(t.swap===i)details.push('도진이 서류를 돌려달라는 쪽지를 보내왔다. 약점이 들킬까 봐 피아노 옆에 숨겼다.')
 return details.join(' ')||'연회가 끝나기 직전, 뚜껑이 덮인 쟁반이 주방으로 되돌아가는 것을 보았다.'
}
function clue(g,n){
 let t=g.trail,person=j=>titleFor(g.p[j]),list=ids=>ids.map(person).join(', ')
 let sleeve=trait(g.p[t.carrier],1)
 return [
 '깨진 잔의 다리에 파란 종잇조각이 들러붙어 있다. 가장자리에 반쪽짜리 구멍과 금색 덩굴무늬가 남았다. 초대장과는 종이 색이 다르다.',
 '암실에서 막 인화한 복도 사진에 '+sleeve+'가 살짝 비쳤다. 얼굴은 잘렸지만 손에 든 은쟁반에는 아직 뚜껑이 덮여 있다. 사진 뒷면에는 ‘첫 배달’이라고 적혀 있다.',
 '은쟁반 아래에서 백도진 앞으로 쓴 주문서 두 장을 발견했다. 첫 잔은 깨끗한 채 반납됐고, 두 번째 잔은 ‘잠긴 장에서 본인이 직접 수령’이라고 적혀 있다. 수령하려면 자기 열쇠와 파란 교환권이 모두 필요하다.',
 '서재에서 보관장 열쇠 대장을 펼쳤다. '+t.keys.map(j=>person(j)+' '+t.numbers[j]+'번').join(', ')+'. 대출 서명은 셋인데 반납 도장은 하나다. 잉크가 번져 어느 줄에 찍힌 건지 읽히지 않는다.',
 '피아노 위 자동 연주기의 종이 롤이 마지막 곡에서 끊겨 있다. 기사의 점검표에는 ‘23시 35분, 그때까지 연주자는 없었음’이라고 적혀 있다. 피아노 소리만으로는 누가 음악실에 있었는지 알 수 없다.',
 '난초 화분 옆 열쇠에 '+t.numbers[t.returned]+'번이 새겨져 있다. 관리인의 회수증에도 같은 번호 옆에 ‘23시 25분 반납, 재발급 없음’이라고 적혀 있다. 반납자의 서명은 물에 번졌다.',
 '연회장 자리표 밑에 파란 교환권의 보관용 반쪽이 세 장 남아 있다. '+list(t.cards)+'의 이름과 발급 번호가 찍혀 있다. 뒷면에는 ‘본인만 사용, 양도 금지’라고 적혀 있다.',
 '필름 끝의 연속 사진을 빛에 비춰 보니 첫 배달 뒤 쟁반이 주방으로 돌아갔다. 그다음 사진에는 뚜껑이 없는 잔 하나만 보인다. 처음 쟁반을 들었던 사람이 두 번째 잔까지 옮겼다고 단정할 수 없다.',
 '주문서의 찢긴 모서리를 펼치니 아래에 붙은 파란 교환권 반쪽이 드러났다. 잔에서 나온 종이와 맞대자 다섯 구멍과 금색 무늬가 이어진다. 두 번째 잔을 받은 사람이 쓴 교환권이다.',
 '괘종시계 옆 회중시계 밑에 백도진의 쪽지가 눌려 있다. “'+person(t.swap)+' 씨, 첫 잔은 돌려보냈소. 내 서류를 돌려받기 전에는 건배하지 않겠소.” 수신인과 쟁반을 나른 사람이 같은지는 알 수 없다.'
 ][n]
}
function artwork(g,n){return [2,trait(g.p[g.trail.carrier],1)==='검은 소매'?0:1,3,4,5,6,7,8,11,10][n]}
function inspectRoom(g,p,r){
 let findings=[],art=[]
 let put=(text,id)=>{findings.push(text);art.push(id)}
 let add=n=>{
 if(g.erased===n){put(['잔에 붙었던 종이가 긁혀 나갔다. 재떨이에 파란 종이 재가 남았다.','사진이 있던 집게는 비어 있고 재떨이에 인화지 조각이 남아 있다.','주문서 철이 비었다. 재떨이에 호텔 도장이 찍힌 종잇조각만 남았다.'][n],9);return}
 if(!p.finds.includes(n))p.finds.push(n)
 put(clue(g,n),artwork(g,n))
 }
 if(r===g.site)add(0)
 for(let n of [[3],[4],[5],[2],[6],[1,7]][r])add(n)
 if(r===1)add(9)
 if((r===3||r===g.site)&&p.finds.includes(0)&&p.finds.includes(2)&&!p.finds.includes(8))add(8)
 p.report={r,turn:g.turn,findings,art}
 record(g,p,rooms[r]+'에서 조사한 기록을 수첩에 남겼다.')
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
 let desc=n===2?'필요한 물건을 모두 모았다. 사건 후 밀봉 절차를 마치자.':part[2].replace('★',s[7][3][p.answer])
 p.bag.push({item:part[1],desc})
 result='획득 · '+part[1]+' — '+desc+(!lost&&file>=0&&g.stage==='investigate'?' / '+clue(g,file):'')
 }
 }else if(p.bag.some((_,j)=>s[5+j][0]===o))result='이미 수색했다. 소지품을 확인하자.'+(!lost&&file>=0&&g.stage==='investigate'?' / '+clue(g,file):'')
 }
 return result
}
function botOrder(g,i){
 let p=g.p[i],next=stories[p.id][5+p.bag.length]
 if(i===g.k&&g.turn===g.planned)return {o:3*g.site+1,kill:true}
 if(i!==g.k&&next&&rnd(5)!==0)return {o:next[0],choice:p.answer}
 if(p.bag.length===3)return {o:-1,r:hall}
 return {o:rnd(18)}
}
const covers=['악보를 정리하며 마지막 곡의 순서를 맞췄어요.','연회 사진을 정리했어요. 필름은 의뢰인 것이니 보여 드릴 수 없어요.','어머니의 편지를 읽고 있었어요. 집안일이라 내용은 말씀드리기 어렵네요.','납품 대금과 주문 수량을 대조했습니다.','행사 기사에 넣을 손님들 이름을 적었어요.','다음 공연에서 쓸 카드를 세고 있었습니다.','초상화에 쓸 색을 수첩에 시험해 봤어요.']
const reasons=['도진 씨는 제 곡을 자기 이름으로 발표하려 했어요. 원고가 있어야 제 이름으로 출판할 수 있어요.','그분이 들여온 화물을 찍었어요. 원본을 넘기면 제 빚을 갚아 줄 사람이 있죠.','삼촌이 어머니 집을 팔려고 했어요. 증여를 입증해야 했죠.','제 이름으로 된 보증서에 위조된 서명이 있었습니다. 살아 있어야 따질 수 있잖습니까.','그분의 증언 때문에 아버지가 누명을 썼어요. 전 그날 찍힌 사진이 필요했어요.','단원들 급료가 밀렸습니다. 도진 씨에게 받아낼 돈이 있었어요.','모사본을 진품으로 팔려던 건 도진 씨예요. 의뢰서를 찾으면 제 책임이 아니라는 게 밝혀져요.']
function alibi(g,j){
 let p=g.p[j],h=p.history[g.kill-1]
 let r=g.claims[j]??(j===g.k?([1,5,2,3,0,1,4][p.id]===g.site?0:[1,5,2,3,0,1,4][p.id]):h.r)
 g.claims[j]=r
 let activity=j!==g.k&&h.o>=0&&j===g.h?items[h.o][0]+' 쪽을 살폈어요.':covers[p.id]
 return '연회가 끝난 뒤 '+rooms[r]+'에 있었어요. '+activity
}
function reply(g,j,text){
 let p=g.p[j],lie=j===g.k,help=j===g.h,story=stories[p.id],q=text.replace(/\s/g,'')
 let t=[1,2,3,4].find(n=>q.includes(turnTime(n))||q.includes(turnTime(n).slice(-2)+'분'))||g.kill
 let h=p.history[t-1],r=lie&&t===g.kill?g.claims[j]:h.r
 let who=participants(g).find(k=>k!==j&&q.includes(titleFor(g.p[k])))
 let seen=lie&&t===g.kill?[]:h.seen,other=who??seen[0]
 let loc=rooms.findIndex(s=>q.includes(s)),intro=([1,2,3,4].some(n=>q.includes(turnTime(n).slice(-2)+'분')||q.includes(turnTime(n)))?turnTime(t):'연회가 끝난 뒤')+' '+rooms[r]+'에서 '
 let interests=[/악보|곡|피아노|원고/,/사진|필름|밀수|화물/,/유언|집|증여|상속|어머니/,/도장|주문|서명|보증|빚/,/취재|아버지|누명|원판/,/카드|공연|계약|시계|급료/,/위작|그림|초상|의뢰|모사/]
 if(/열쇠|보관장|대장/.test(q))return lie?'제 열쇠는 '+g.trail.numbers[j]+'번이었어요. 연회가 끝나기 전에 이미 반납했습니다.':g.trail.returned===j?'연회가 끝나기 전 온실 관리인에게 돌려줬어요. 회수증도 썼어요.':g.trail.keys.includes(j)?'열쇠를 빌린 건 맞아요. 제 서류도 그 안에 있었거든요.':'제 이름으로 빌린 열쇠는 없어요.'
 if(/교환권|파란|표를|티켓/.test(q))return lie?'받기는 했지만 누가 가져갔나 봐요. 자리로 돌아오니 없었어요.':g.trail.cards.includes(j)?'제 자리에도 파란 표가 놓여 있었어요. 뒷면에 양도 금지라고 적혀 있었죠.':'제 자리에는 이름표만 있었어요.'
 if(/배달|쟁반|첫잔|두번째잔|쪽지/.test(q))return j===g.trail.carrier?'제가 쟁반을 옮겼어요. 도진 씨가 받지 않아 그대로 돌려보냈습니다.':j===g.trail.swap?'쪽지를 받은 건 맞아요. 서류가 필요했어요. 하지만 제가 술을 준비하진 않았어요.':'첫 잔이 돌아갔다는 말은 들었어요. 다음 잔은 누가 가져갔는지 몰라요.'
 if(/소매|옷차림|인상착의|복장/.test(q)&&/누가|누구|봤|보였/.test(q)){
 let wearer=seen.find(a=>!(/흰|하얀|검은|검정/.test(q))||trait(g.p[a],1)===(/흰|하얀/.test(q)?'흰 소매':'검은 소매'))
 return wearer==null?'그런 차림의 사람은 기억나지 않아요.':intro+titleFor(g.p[wearer])+' 님을 봤어요. '+trait(g.p[wearer],1)+'가 눈에 띄었죠.'
 }
 if(/소매/.test(q)&&who==null&&!/팔찌|옷핀/.test(q))return ['그날은 '+trait(p,1)+' 옷을 입었어요.','제 옷이요? '+trait(p,1)+'였어요.','사진을 보고 묻는 건가요? 저는 '+trait(p,1)+' 차림이었어요.'][p.id%3]
 if(/팔찌|문양|소매|옷핀|금색|은색|복장|옷차림|입었|옷|인상착의|색깔|검정|검은|하얀/.test(q)){
 let a=who??j
 if(a!==j&&!seen.includes(a))return '그 시각에 그분의 옷차림까지 보지는 못했어요.'
 return (a===j?'제':titleFor(g.p[a])+' 님의')+' 팔찌는 '+trait(g.p[a],0)+', 옷은 '+trait(g.p[a],1)+'에 '+trait(g.p[a],2)+'이었어요.'+(p.id%3===1?' 비슷한 장식을 한 분도 본 것 같아요.':'')
 }
 if(/목격|누구|누가|같이|혼자|범인|수상|의심|증인|봤|보았|동행|증명/.test(q)||who!=null){
 if(p.recalled&&t===g.kill&&(help||p.bag.length===3)&&who==null)return p.recalled
 if(other!=null&&seen.includes(other))return intro+titleFor(g.p[other])+' 님을 봤어요. '+(g.p[other].history[t-1].o<0?'주위를 살피고 있었죠.':items[g.p[other].history[t-1].o][0]+' 근처였어요.')
 return intro+(who!=null?titleFor(g.p[who])+' 님은 못 봤어요.':'증인이 될 만한 사람은 못 봤어요.')+(lie?' 다른 분들 행적부터 확인해 보세요.':'')
 }
 if(/어떻게|방금|거짓|모순|알리바이|확실|증거/.test(q)&&lie)return rooms[g.claims[j]]+'에 있었다니까요. '+covers[p.id]+' 절 의심하는 근거가 뭐죠?'
 if(/왜|목적|이유|관계|동기|도진|피해자|원한|다툼|비밀|돈|찾|숨기|속이/.test(q)||interests[p.id].test(q)){
 if(lie)return story[4]+' 일로 만난 사이예요. 그분과 다툴 이유는 없어요.'
 return help||p.bag.length===3||interests[p.id].test(q)?reasons[p.id]:story[4]+' 아직 확인 중이라 더 말씀드릴 수 없어요.'
 }
 if(/잔|독|술|건배|죽|살인|살해|유리|흔적/.test(q)){
 if(lie)return '제 잔 외에는 건드리지 않았어요. '+covers[p.id]
 if(p.recalled)return p.recalled
 return p.finds.length?'제가 확인한 건 이것뿐이에요. '+clue(g,p.finds[0]):'잔에 손댄 사람은 못 봤어요. '+story[4]
 }
 if(/자정|00:0|사망/.test(q))return '자정에 비명이 들렸어요. 그 직전에는 '+rooms[lie&&g.kill===4?g.claims[j]:p.history[3].r]+'에 있었어요.'
 if(loc>=0||/어디|시간|시각|행적|알리바이|뭐|무엇|몇|그때|언제|했|분|23:/.test(q))return (loc>=0&&loc!==r?'그때 '+rooms[loc]+'에는 없었어요. ':'')+intro+(lie||h.o<0?covers[p.id]:items[h.o][0]+' 쪽을 확인했어요. '+story[4])
 return ['질문을 조금 더 구체적으로 해 주시겠어요? ','제가 말씀드릴 수 있는 건 여기까지예요. ','그게 사건과 무슨 관련이 있죠? '][(g.questions+j)%3]+(lie?covers[p.id]:story[4])
}
function ask(g,target,text){
 if(g.pending.length||!text||!(target===-1||valid(g,target)))return
 g.questions++
 if(g.questions===1){
 message(g,-1,'첫 추가 심문이 시작됐다. 각자 수첩에 새로 도착한 의뢰를 확인하자.')
 for(let p of g.p)if(p.trace)record(g,p,'분실물 · '+witnessInfo(g,p).text)
 }
 message(g,g.officer,'질문 '+g.questions+' · '+(target===-1?'모두에게':titleFor(g.p[target])+' 님에게')+' — '+text)
 for(let j of participants(g))if(!g.p[j].out&&(target===-1||target===j)){
 let p=g.p[j]
 if(p.bot)message(g,j,reply(g,j,text))
 else{p.question=text;g.pending.push(j)}
 }
}
const exitReasons=['첫 배로 출판사에 갈게요.','신문사에 필름을 보내야 합니다.','어머니를 모시러 가야 해요.','은행 개점 전에 서류를 내야 합니다.','기사 마감이 코앞이에요.','단원들이 역에서 기다립니다.','화랑에서 그림을 기다리고 있어요.']
const seals=[[1,'악보에 출판 인장 찍기'],[5,'사진 뒷면에 계약 번호 쓰기'],[2,'증여 서류에 어머니의 인장 찍기'],[3,'전표 원본을 정산 봉투에 봉하기'],[0,'정정 기사와 원판을 밀봉하기'],[4,'단원별 급료 봉투 나누기'],[0,'의뢰서에 감정 번호 옮기기']]
const escapeTasks=[[5,'암실에서 내 모습이 찍힌 필름 찾기'],[0,'서재에서 방문 기록 바꿔치기'],[1,'음악실 피아노 뒤에서 예비 승선권 꺼내기']]
function soloJob(g,i){
 let p=g.p[i]
 return i===g.k?escapeTasks[p.seal]:p.seal?null:seals[p.id]
}
function linked(g,i){return g.team.includes(i)}
function complete(g,i){
 let p=g.p[i]
 return i===g.k?p.seal===3:!!(p.seal&&(!p.trace||p.recalled)&&(!linked(g,i)||g.team.every(j=>g.p[j].signed)))
}
function startCase(g){
 Object.assign(g,{stage:'investigate',turn:5,deadline:null,questions:0,pending:[],reports:[],alibis:{},chat:[],opened:false})
 for(let [i,p] of g.p.entries()){
 Object.assign(p,{at:hall,rest:false,brief:p.bot?2:0,steps:0,order:null,question:'',report:null,seal:0})

 }
 let cop=g.p[g.officer]
 if(cop.bot)sceneReport(g)
 message(g,g.officer,promptFor(g))
 for(let j of participants(g))if(g.p[j].bot){
 g.alibis[j]=alibi(g,j);message(g,j,g.alibis[j])
 }
}
function sceneReport(g){
 let cop=g.p[g.officer]
 inspectRoom(g,cop,g.site)
 g.reports.push(cop.report)
}
function policeBot(g){
 let cop=g.p[g.officer]
 if(!cop.bot||!g.opened||g.stage==='end')return
 let humans=participants(g).filter(j=>!g.p[j].bot&&!g.p[j].out)
 if(!humans.length){if(!g.p.some(p=>p.leaving))decide(g);return}
 if(humans.every(j=>g.p[j].leaving))return
 if((!g.questions||[7,9,11,13].includes(g.turn))&&!g.pending.length){
 let who=humans[g.questions%humans.length]
 ask(g,who,['그때 함께 있던 사람이 있나요?', '도진 씨와 어떤 관계였습니까?', '건배주에 손댄 사람을 보셨나요?', '보관장 열쇠는 언제 반납했습니까?', '첫 번째 배달에서 본 것이 있나요?'][g.questions%5])
 }
}
function taskBot(g,j){
 let p=g.p[j],s=stories[p.id],job=soloJob(g,j)
 if(j===g.officer)return {r:[5,0,1,2,4,3,6][g.turn-5]??6,kind:'police'}
 if(p.out)return {r:-1}
 if(!g.questions)return {r:hall}
 if(j===g.k&&g.turn===6&&g.erased==null)return {r:3,o:11,kind:'erase'}
 if(j!==g.k&&p.trace&&!p.recalled)return {r:g.site,kind:'recall'}
 if(linked(g,j)&&!p.signed)return {r:g.teamRoom,kind:'sign'}
 if(j===g.h&&!g.sent&&g.turn<=7)return {r:3,o:11,kind:'search'}
 if(j!==g.k&&p.last?.includes('다른 사람이 있어')&&rnd(3)===0)return {r:hall}
 if(j!==g.k&&p.bag.length<3){let o=s[5+p.bag.length][0];return {o,r:Math.floor(o/3),choice:p.answer,kind:'search'}}
 if(job)return {r:job[0],kind:'hide'}
 if(complete(g,j)&&g.turn>=(j===g.k?11:8))return {r:6,kind:'exit'}
 return {r:6}
}
function departure(g,j){
 let p=g.p[j]
 p.out=true;p.at=-1;p.leaving=false
 message(g,-1,titleFor(p)+' 님이 호텔을 떠났다.')
 if(j===g.k)finish(g,null)
}
function whisper(g,i,b){
 let j=b.j,text=typeof b.text==='string'?b.text.trim().slice(0,180):''
 if(!text||!Number.isInteger(j)||!g.p[j]||i===j||g.p[i].out||g.p[j].out)return
 const save=(from,to,body)=>{
 let m={i:from,to,text:body,time:stamp(g)}
 for(let a of [from,to]){
 let p=g.p[a];p.mail=[...(p.mail||[]),m].slice(-60)
 if(a===to)p.received=(p.received||0)+1
 }
 }
 save(i,j,text)
 if(!g.p[j].bot)return
 let answer
 if(j===g.officer){
 let who=participants(g).find(k=>k!==i&&text.includes(titleFor(g.p[k])))
 if(who!=null&&/의심|수상|범인|범행/.test(text))g.tips[i]=who
 answer=who==null?'우리 둘만 아는 이야기로 하죠. 시간과 장소도 기억나십니까?':titleFor(g.p[who])+' 씨의 진술과 대조해 보겠습니다. 제보자는 밝히지 않겠습니다.'
 }else if(g.stage==='before')answer=stories[g.p[j].id][4]+' 나머지는 나중에 얘기하죠.'
 else answer=reply(g,j,text)
 save(j,i,answer)
}
function askToLeave(g,j,now){
 let p=g.p[j]
 if(p.out||p.leaving)return
 p.leaving=true;p.leaveAt=now+180000;p.at=hall
 message(g,j,exitReasons[p.id]+' 이제 나가겠습니다.')
 message(g,g.officer,'아직 범인을 잡지 못했습니다. 지금은 나가실 수 없어요.')
 message(g,j,'이 이상은 못 기다려요. 딱 3분 뒤에 떠나겠습니다.')
 message(g,-1,titleFor(p)+' 님이 퇴장을 요청했습니다. 남은 시간은 3분입니다.')
}
function departures(g,now){
 if(!['investigate','verdict'].includes(g.stage))return
 let due=participants(g).filter(j=>g.p[j].leaving).sort((a,b)=>g.p[a].leaveAt-g.p[b].leaveAt)
 for(let j of due){
 let p=g.p[j]
 if(g.p[g.officer].bot&&!p.checked&&now>=p.leaveAt-45000){
 p.checked=true
 let cop=g.p[g.officer]
 if(cop.finds.includes(3)&&cop.finds.includes(5)&&cop.finds.includes(6)&&g.trail.keys.includes(j)&&g.trail.cards.includes(j)&&j!==g.trail.returned){decide(g);return}
 }
 if(now<p.leaveAt)continue
 g.pending=g.pending.filter(a=>a!==j);p.question=''
 departure(g,j)
 if(g.stage==='end')return
 }
}

function resolveCase(g,now){
 if(!g.opened||!g.questions||g.pending.length||g.stage!=='investigate'||!g.p.every(p=>p.bot||p.out||p.leaving||p.order))return
 if(!g.p.some(p=>!p.bot&&!p.out&&!p.leaving&&p.order))return
 let cop=g.p[g.officer]
 let orders=g.p.map((p,j)=>p.out?{r:-1}:p.leaving?{r:hall}:p.bot?taskBot(g,j):p.order)
 orders.forEach((a,i)=>{g.p[i].at=a.r;g.p[i].order=null})
 for(let [i,a] of orders.entries()){
 let p=g.p[i],r=a.r
 if(p.out||p.leaving)continue
 if(i===g.officer){if(p.bot&&r<6)inspectRoom(g,p,r);continue}
 let others=orders.map((b,j)=>j!==i&&b.r===r?j:-1).filter(j=>j>=0)
 let result='잠시 기다렸다.'
 let alone=!others.length
 if(a.kind==='hide'){
 if(alone){result=soloJob(g,i)[1]+' 완료';p.seal++}
 else result='다른 사람이 있어 히든 미션을 멈췄다. 혼자일 때 다시 시도하자.'
 }else if(a.kind==='sign'){p.signed=true;result='공동 서류에 서명을 남겼다.'}
 else if(a.kind==='recall')result=recall(g,p)
 else if(a.kind==='erase'){g.erased=caseFiles(g).indexOf(a.o);result='물증을 없앴다. 이미 확보된 기록은 남는다.'}
 else if(a.kind==='search'){
 let hidden=i!==g.k&&stories[p.id][5+p.bag.length]?.[0]===a.o
 result=hidden&&!alone?'다른 사람이 있어 개인 물건을 꺼내지 못했다.':search(g,i,a.o,a.choice)
 if(i===g.h&&p.bot&&p.finds.length&&!g.sent)tip(g,p.finds.at(-1))
 }else if(a.kind==='exit'){
 askToLeave(g,i,now);result='퇴장을 요청했다.'
 }else if(a.kind==='release'){p.delay=false;result='참고인 서명을 끝냈다.'}
 p.last=rooms[r]+' — '+result
 record(g,p,p.last)
 if(others.length)record(g,p,rooms[r]+'에서 '+others.map(j=>titleFor(g.p[j])).join(', ')+' 목격')
 }
 g.turn++
 if(g.turn>14&&!g.p.some(p=>p.leaving)){
 if(cop.bot)decide(g);else g.stage='verdict'
 return
 }
 policeBot(g)
}
function after(g,i,b,now){
 let p=g.p[i],cop=i===g.officer,text=typeof b.text==='string'?b.text.trim().slice(0,180):''
 if(g.stage==='verdict'){if(cop&&b.op==='accuse'&&valid(g,b.j)&&!g.p[b.j].out)finish(g,b.j);return}
 if(p.brief<2){if(b.op==='read'&&b.page===p.brief){p.brief++;if(cop&&p.brief===2)sceneReport(g)}return}
 if(p.out)return
 if(b.op==='chat'&&!cop&&text){
 if(!g.alibis[i]){
 g.alibis[i]=text
 let r=rooms.findIndex(room=>text.includes(room));if(r>=0)g.claims[i]=r
 }
 message(g,i,text)
 if(b.count===g.questions){p.question='';g.pending=g.pending.filter(j=>j!==i)}
 let target=participants(g).find(j=>i!==j&&text.includes(titleFor(g.p[j])))
 if(target!=null&&/의심|수상|범인|범행|독을|범죄/.test(text)){
 g.tips[i]=target
 if(i!==g.h&&!p.leaving){p.delay=true;if(p.order?.kind==='exit')p.order=null}
 }
 }
 if(!g.opened){
 if((g.p[g.officer].bot||cop&&b.op==='open')&&participants(g).every(j=>g.alibis[j])){
 g.opened=true;message(g,-1,'현장 보존이 끝났다. 추가 조사를 시작한다. 이제 각자 움직일 수 있다.');policeBot(g)
 }
 return
 }
 if(cop&&(!g.pending.length||g.p.some(p=>p.leaving))){
 if(b.op==='ask'&&b.count===g.questions&&!g.p[b.j]?.out)ask(g,b.j,text)
 if(b.op==='accuse'&&valid(g,b.j)&&!g.p[b.j].out){finish(g,b.j);return}
 }
 if(g.questions&&i===g.h&&b.op==='tip'&&p.finds.includes(b.n))tip(g,b.n)
 if(!p.order&&!p.leaving){
 let o=b.o,r=b.r,job=soloJob(g,i)
 if(g.questions&&b.op==='wait')p.order={r:hall}
 if(cop&&b.op==='visit'&&Number.isInteger(r)&&r>=0&&r<6){
 inspectRoom(g,p,r)
 let prev=g.reports.find(a=>a.r===r)
 if(!prev)g.reports.push(p.report)
 else p.report.findings.forEach((text,j)=>{if(!prev.findings.includes(text)){prev.findings.push(text);prev.art.push(p.report.art[j])}})
 if(g.questions)p.order={r,kind:'police'}
 }
 if(!cop&&g.questions){
 if(b.op==='recall'&&p.trace&&!p.recalled)p.order={r:g.site,kind:'recall'}
 if(b.op==='sign'&&linked(g,i)&&!p.signed)p.order={r:g.teamRoom,kind:'sign'}
 if(b.op==='hide'&&job&&(i===g.k||p.bag.length===3))p.order={r:job[0],kind:'hide'}
 if(b.op==='release'&&p.delay)p.order={r:hall,kind:'release'}
 if(b.op==='exit'&&complete(g,i)&&!p.delay&&!p.question)askToLeave(g,i,now)
 if(b.op==='order'&&Number.isInteger(o)&&o>=0&&o<18){
 if(b.erase&&(i!==g.k||g.erased!=null||!caseFiles(g).includes(o)))return
 p.order={o,r:Math.floor(o/3),kind:b.erase?'erase':'search',choice:b.choice}
 }
 }
 }
 resolveCase(g,now)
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
 let scores=participants(g).filter(j=>!g.p[j].out).map(j=>{
 let p=g.p[j],score=0
 let known=new Set([...police.finds,...g.intel])
 if(known.has(3)&&g.trail.keys.includes(j))score+=4
 if(known.has(6)&&g.trail.cards.includes(j))score+=4
 if(known.has(3)&&known.has(5)&&g.trail.returned===j)score-=6
 if(g.claims[j]===g.site)score++
 if(g.claims[j]!=null&&g.claims[j]!==g.site&&Object.entries(g.claims).some(([i,r])=>Number(i)!==j&&r===g.claims[j]))score--
 for(let [a,b] of Object.entries(g.tips))if(b===j&&Number(a)!==j)score+=2
 return {j,score}
 })
 finish(g,mix(scores).sort((a,b)=>b.score-a.score)[0].j)
}
function resolve(g,now){
 let orders=g.p.map((p,i)=>{
 if(!active(g,i))return null
 let order=p.rest?{o:-1,r:hall}:p.bot?botOrder(g,i):p.order||{o:-1,r:p.at<0?hall:p.at}
 if(i===g.k&&!g.kill&&g.turn===4)order={o:3*g.site+1,kill:true}
 p.at=order.o<0?order.r:Math.floor(order.o/3)
 return order
 })
 g.p.forEach((p,i)=>{
 let order=orders[i];if(!order)return
 let o=order.o,action=o<0?'주변 관찰':items[o][0]+' 수색'
 let seen=orders.map((b,j)=>b&&i!==j&&p.at===g.p[j].at?j:-1).filter(v=>v>=0)
 p.history.push({r:p.at,seen,o})
 let result='잠시 멈춰 주변을 살폈다.'
 if(order.kill){
 g.kill=g.turn
 let watchers=participants(g).filter(j=>j!==i&&g.p[j].at===g.site)
 if(watchers.length)watchers.forEach(j=>g.p[j].trace='inside')
 else g.p[mix(participants(g).filter(j=>j!==i))[0]].trace='door'
 for(let visitor of g.p.filter(v=>v.trace)){
 let line=visitor.trace==='inside'?'등 뒤에서':'메인홀로 가던 길에 '+rooms[g.site]+' 문틈으로'
 record(g,visitor,line+' 잔이 부딪히는 소리가 들렸다. 무언가 바닥에 떨어졌다.')
 }
 result='도진이 잔을 비우자 힘없이 쓰러졌다. 누군가 오기 전에 다른 방으로 가자. 첫 진술에서 알리바이를 만들어야 한다.'
 }else if(o>=0)result=seen.length&&i!==g.k&&stories[p.id][5+p.bag.length]?.[0]===o?'다른 사람이 있어 히든 미션을 멈췄다.':search(g,i,o,order.choice)
 p.last=rooms[p.at]+' · '+action+' — '+result
 record(g,p,p.last)
 for(let j of seen){
 let a=orders[j].o
 record(g,p,rooms[p.at]+'에서 '+titleFor(g.p[j])+' 목격 · '+(a<0?'주변 관찰':items[a][0]+' 수색'))
 }
 p.order=null
 })
 if(++g.turn===5)startCase(g)
 else g.deadline=now+50000
}
function tick(g,now){
 if(g.stage!=='lobby'&&!g.trail){
 setupTrail(g)
 for(let p of g.p)if(p.leaving&&!p.leaveAt)p.leaveAt=now+180000
 if(g.reports){
 let cop=g.p[g.officer],roomsSeen=g.reports.map(r=>r.r)
 g.reports=[];g.intel=[]
 for(let p of g.p)p.finds=[]
 for(let r of roomsSeen){inspectRoom(g,cop,r);g.reports.push(cop.report)}
 }
 }
 departures(g,now)
 if(g.stage==='investigate'){
 if(g.p[g.officer].bot&&participants(g).every(j=>g.p[j].out||g.p[j].bot)&&!g.p.some(p=>p.leaving)){decide(g);return}
 resolveCase(g,now)
 }


 while(g.stage==='before'){
 let ready=g.p.every((p,i)=>i===g.officer||p.bot||p.order)
 if(!ready&&(g.solo||now<g.deadline))break
 resolve(g,ready?now:g.deadline)
 }
}
function play(g,i,b,now){
 tick(g,now)
 if(g.stage==='lobby'&&b.op==='volunteer'){g.p[i].volunteer=!!b.on;return}
 if(g.stage==='lobby'&&i===0&&b.op==='start'){begin(g,now);tick(g,now);return}
 if(b.op==='whisper'&&['investigate','verdict','before'].includes(g.stage)&&!(g.stage==='before'&&(i===g.officer||b.j===g.officer))){whisper(g,i,b);return}
 if(b.turn!==g.turn||b.phase!==g.stage)return
 if(g.stage!=='before'){if(g.stage!=='lobby'&&g.stage!=='end')after(g,i,b,now);return}
 if(i===g.officer)return
 let p=g.p[i],o=b.o
 if(p.order)return
 if(b.op==='hall'&&!(i===g.k&&!g.kill&&g.turn===4))p.at=hall
 if(b.op==='order'&&Number.isInteger(o)&&o>=-1&&o<18){
 if(o===-1&&(!Number.isInteger(b.r)||b.r<0||b.r>6))return
 if(b.kill&&(i!==g.k||g.kill||o!==3*g.site+1))return
 if(i===g.k&&!g.kill&&g.turn===4&&!b.kill)return
 p.order={o,r:o===-1?b.r:undefined,choice:Number.isInteger(b.choice)?b.choice:null,kill:!!b.kill}
 }
 tick(g,now)
}
function view(g,i,now){
 let p=g.p[i],end=g.stage==='end',cop=i===g.officer
 let v={code:g.code,solo:g.solo,i,stage:g.stage,now,turn:g.turn,deadline:g.solo?null:g.deadline,
 p:g.p.map((q,j)=>({name:q.name,bot:q.bot,id:q.id,leaveAt:q.leaving?q.leaveAt:null,volunteer:!!q.volunteer,out:!!q.out,leaving:!!q.leaving,ready:!!q.order||q.bot||!!q.leaving||!!q.out,...(end?{won:j===g.officer?g.accused===g.k:j===g.k?!!g.kill&&g.accused!==j:complete(g,j)&&g.accused!==j,done:q.bag.length,ending:j===g.officer?g.accused===g.k?'진범을 검거했다.':g.p[g.k].out?'범인이 배에 올랐다.':'사건을 해결하지 못했다.':j===g.k?g.accused===j?'범행이 드러났다.':'수사망을 빠져나갔다.':g.accused===j?'범인으로 몰려 모든 것을 잃었다.':complete(g,j)?stories[q.id][2]:'떠나기 전에 끝내야 할 임무가 남았다.'}:{} )}))}
 if(g.stage==='lobby')return v
 let s=stories[p.id],n=p.bag.length,part=s?.[5+n]
 Object.assign(v,{at:p.at,rest:!!p.rest,canRest:false,witness:g.stage==='before'?null:witnessInfo(g,p),report:cop?p.report:null,cop,officer:g.officer,helper:!!g.questions&&i===g.h,killer:i===g.k,notes:p.notes,last:p.last,bag:p.bag,waiting:!!p.order,question:p.question,spoke:p.spoke===g.turn,asked:p.asked===g.turn,
 motive:cop?roles[7][2]:i===g.k?roles[p.id][2]+' 도진을 없애기로 결심했다.':s[1],goal:cop?'진범을 한 명 지목하라':i===g.k?'백도진을 살해하고 지목을 피하라':s[0],
 ...(i!==g.k&&!cop&&part?{lead:rooms[Math.floor(part[0]/3)],...(n===2?{puzzle:{o:part[0],prompt:part[2],options:part[3]}}:{})}:{}),
 ...(i===g.k?{site:g.site,kill:g.kill,erased:g.erased}:{}),...(i===g.h?{sent:g.sent}:{})})
 if(g.stage!=='before')Object.assign(v,{gathered:g.p.filter(x=>x.at===hall).length,chat:g.chat,site:g.site,art:p.finds.map(n=>artwork(g,n)),intelArt:cop?g.intel.map(n=>artwork(g,n)):[],evidence:p.finds.map(n=>[n,clue(g,n)]),intel:cop?g.intel.map(n=>clue(g,n)):[]})
 v.background=cop?'':background(g,i);v.mail=p.mail||[];v.received=p.received||0;v.look=[0,1,2].map(n=>trait(p,n))
 if(g.questions&&linked(g,i))v.team={room:g.teamRoom,members:g.team.map(j=>[j,!!g.p[j].signed]),signed:!!p.signed}
 if(g.alibis){
 Object.assign(v,{opened:g.opened,delay:!!p.delay,seal:p.seal,job:cop?null:soloJob(g,i),complete:!cop&&complete(g,i),reason:exitReasons[p.id],out:!!p.out,leaving:!!p.leaving})
 Object.assign(v,{brief:p.brief,steps:p.steps,questions:g.questions,pending:g.pending,alibis:g.alibis,readyList:participants(g).filter(j=>g.p[j].rest),reports:cop?g.reports:[]})
 if(!g.questions){v.job=null;v.witness=null;v.reason=null;v.seal=null;v.complete=false;v.helper=false;delete v.sent}
 if(p.brief<2){v.art=[];v.intelArt=[];v.reports=[];v.chat=[];v.alibis={};v.intel=[];v.notes=[];v.witness=null;v.evidence=[]}
 }
 if(end)Object.assign(v,{k:g.k,h:g.h,accused:g.accused,kill:g.kill,explanation:'첫 쟁반을 든 사람은 '+titleFor(g.p[g.trail.carrier])+'였다. 하지만 첫 잔은 반납됐다. 두 번째 잔을 받을 수 있는 교환권과 열쇠를 모두 받은 두 사람 중 '+titleFor(g.p[g.trail.returned])+'의 열쇠는 연회가 끝나기 전에 회수됐다.'})
 return v
}
