import fs from 'node:fs'
const read=x=>fs.readFileSync(x,'utf8')
const shared=read('shared.js'),main=read('index.html').replace('/*shared*/',()=>shared)
const assets={main}
for(const file of ['mansion.webp','pulse.webp','traces.webp'])assets['/'+file]=fs.readFileSync(file).toString('base64')
fs.mkdirSync('dist/server',{recursive:true})
fs.writeFileSync('dist/server/index.js',[shared,read('case.js'),read('engine.js'),read('server.js'),'const assets='+JSON.stringify(assets)].join('\n'))
