async function api(db,b,now=Date.now()){
 const key=b.key
 if(typeof key!=='string'||!/^[-a-z0-9]{32,64}$/i.test(key))throw Error('입장 정보가 없습니다.')
 let name=String(b.name||'').replace(/[<>\x00-\x1f]/g,'').trim().slice(0,10)||'여행자'
 let code=String(b.code||'').toUpperCase()
 let expire=now+7200000
 if(b.op==='create'){
 code=Array.from(crypto.getRandomValues(new Uint8Array(8)),x=>'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[x%32]).join('')
 let g={layout:5,code,solo:!!b.solo,stage:'lobby',p:[{name,key,volunteer:!!b.volunteer}]}
 if(g.solo){begin(g,now);tick(g,now)}
 await db.prepare('DELETE FROM rooms WHERE expires < ?').bind(now).run()
 await db.prepare('INSERT INTO rooms VALUES (?,0,?,?)').bind(code,expire,JSON.stringify(g)).run()
 return view(g,0,now)
 }
 if(!/^[A-Z0-9]{8}$/.test(code))throw Error('8자리 방 코드를 확인해 주세요.')
 for(let tries=0;tries<12;tries++){
 let row=await db.prepare('SELECT * FROM rooms WHERE code=? AND expires>?').bind(code,now).first()
 if(!row)throw Error('만료되었거나 없는 방입니다.')
 let g=JSON.parse(row.data),i=g.p.findIndex(p=>p.key===key)
 if(g.layout!==5)throw Error('호텔이 새로 단장했어요. 새 방을 만들어 주세요.')
 if(i<0){
 if(b.op!=='join'||g.solo||g.stage!=='lobby')throw Error('이미 시작했거나 참여할 수 없는 방입니다.')
 if(g.p.length>=6)throw Error('정원이 찼어요.')
 if(name==='여행자')name+=' '+(g.p.length+1)
 if(g.p.some(p=>p.name===name))throw Error('다른 별명을 사용해 주세요.')
 i=g.p.push({name,key,volunteer:!!b.volunteer})-1
 }
 if(b.op==='leave'&&g.stage==='lobby'){
 g.p.splice(i,1)
 }else play(g,i,b,now)
 let data=JSON.stringify(g)
 if((data===row.data&&row.expires-now>3600000)|| (await db.prepare('UPDATE rooms SET data=?,rev=rev+1,expires=? WHERE code=? AND rev=?').bind(data,expire,code,row.rev).run()).meta.changes){
 return b.op==='leave'?{}:view(g,i,now)
 }
 }
 throw Error('동기화 중입니다. 다시 시도해 주세요.')
}
async function handle(request,env){
 let u=new URL(request.url)
 if(u.pathname==='/api'&&request.method==='POST'){
 if(!request.headers.get('content-type')?.includes('application/json')||Number(request.headers.get('content-length'))>4096)return new Response('',{status:400})
 try{return Response.json(await api(env.DB,await request.json()),{headers:{'Cache-Control':'no-store'}})}
 catch(e){return Response.json({error:/[가-힣]/.test(e.message)?e.message:'방 연결에 실패했어요. 잠시 후 다시 시도하세요.'},{status:400})}
 }
 if(u.pathname==='/evidence.webp'||u.pathname==='/objects.webp'||u.pathname==='/scene.webp'||u.pathname==='/night.webp'||u.pathname==='/rooms.webp')return new Response(Uint8Array.from(atob(u.pathname==='/evidence.webp'?assets.evidence:u.pathname==='/objects.webp'?assets.objects:u.pathname==='/scene.webp'?assets.scene:u.pathname==='/rooms.webp'?assets.rooms:assets.image),c=>c.charCodeAt(0)),{headers:{'Content-Type':'image/webp','Cache-Control':'public,max-age=86400'}})
 if(u.pathname==='/classic')return Response.redirect(u.origin+'/',302)
 if(u.pathname==='/')return new Response(assets.main,{headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'}})
 return new Response('Not found',{status:404})
}
export default {fetch:handle}
