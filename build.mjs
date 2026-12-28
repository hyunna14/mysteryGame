import fs from 'node:fs'
const read=x=>fs.readFileSync(x,'utf8')
let engine=read('engine.js'),classic=read('classic.html')
let assets={rooms:fs.readFileSync('rooms.webp').toString('base64'),main:read('index.html').replace('/*core*/',()=>engine.split('const rnd=')[0]).replace('/*theme*/',()=>classic.split('<style>')[1].split('</style>')[0]),old:classic.replace('<header>','<header><a style="color:#edcd96" href="/">모드 선택</a>'),image:fs.readFileSync('night.webp').toString('base64')}
fs.mkdirSync('dist/server',{recursive:true})
fs.writeFileSync('dist/server/index.js',engine+'\n'+read('server.js')+'\nconst assets='+JSON.stringify(assets))
