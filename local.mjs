import './build.mjs'
import {DatabaseSync} from 'node:sqlite'
import {readFileSync,readdirSync} from 'node:fs'
import http from 'node:http'
import {Readable} from 'node:stream'
export function database(){
 const db=new DatabaseSync(':memory:')
 for(let f of readdirSync('drizzle').filter(x=>x.endsWith('.sql')).sort())db.exec(readFileSync('drizzle/'+f,'utf8'))
 return {prepare(sql){const q=db.prepare(sql);return {bind(...a){return {first:()=>q.get(...a),run:()=>({meta:q.run(...a)})}}}}}
}
if(process.argv[1].endsWith('local.mjs')){
 const worker=(await import('./dist/server/index.js')).default,DB=database()
 http.createServer(async(req,res)=>{
 let r=await worker.fetch(new Request('http://localhost'+req.url,{method:req.method,headers:req.headers,body:req.method==='POST'?Readable.toWeb(req):undefined,duplex:'half'}),{DB})
 res.writeHead(r.status,Object.fromEntries(r.headers));res.end(Buffer.from(await r.arrayBuffer()))
 }).listen(Number(process.argv[process.argv.indexOf('--port')+1] && process.argv.includes('--port') ? process.argv[process.argv.indexOf('--port')+1] : process.env.PORT||4173),'127.0.0.1')
}
