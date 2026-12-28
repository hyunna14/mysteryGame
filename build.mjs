import fs from 'node:fs'
const read=x=>fs.readFileSync(x,'utf8')
let engine=read('engine.js'),classic=read('classic.html')
let assets={scene:fs.readFileSync('scene.webp').toString('base64'),rooms:fs.readFileSync('rooms.webp').toString('base64'),main:read('index.html').replace('/*core*/',()=>engine.split('const rnd=')[0]).replace('/*theme*/',()=>classic.split('<style>')[1].split('</style>')[0]),image:fs.readFileSync('night.webp').toString('base64')}
fs.mkdirSync('dist/server',{recursive:true})
fs.writeFileSync('dist/server/index.js',engine+'\n'+read('server.js')+'\nconst assets='+JSON.stringify(assets))
