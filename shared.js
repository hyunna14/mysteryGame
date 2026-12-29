const cast=[
 ['유도희','29세 · 회장의 딸 · 뇌과학 연구원','#ff817a'],
 ['유정현','34세 · 양자 · 부회장','#ffbe52'],
 ['정서원','27세 · 회장 전속 비서','#69e5ab'],
 ['구영호','58세 · 공동 창업자','#76baff'],
 ['윤해수','35세 · 꽃집 주인','#ce98ff'],
 ['김 준','43세 · 광역수사대 경위','#49ecff']]
const rooms=['공개실','집무실','서버실','온실','의료실','보안실']
const points=['유언 보관함','홀로그램','흑요석 상패','녹음기','백업 드라이브','펄스 제어기','젖은 발자국','버려진 밴드','심전도계','약품 보관함','복도 카메라','출입 모니터']
const times=['18:29','18:01','18:23','18:21','18:12','18:30','18:18','18:20','18:24','18:09','18:16','18:22']
const clamp=(v,min,max)=>Math.max(min,Math.min(max,v))
const point=n=>({r:n>>1,x:n%2?74:26,y:44})
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y)
const near=(p,n)=>Number.isInteger(n)&&n>=0&&n<12&&p.r===n>>1&&dist(p,point(n))<15
const seats=[[21,55],[42,55],[64,55],[80,70],[31,77],[55,86]]
const nameOf=p=>cast[p.id][0]
const walk=(p,x,y)=>{p.x=clamp(x,4,96);p.y=clamp(y,41,93)}
const door=(p,d)=>{p.r=(p.r+d+6)%6;p.x=d>0?10:90;p.y=56}
