import assert from 'node:assert/strict'
import {preview} from 'vite'
const server=await preview({preview:{host:'127.0.0.1',port:0,strictPort:true,open:false}})
try{
 const address=server.httpServer.address()
 if(!address||typeof address==='string')throw Error('Servidor local sem porta')
 const origin='http://127.0.0.1:'+address.port
 const get=path=>fetch(origin+path,{redirect:'follow',signal:AbortSignal.timeout(8000)})
 const pages=[['/','WHEEKFLOW','id="root"'],['/termos/','Termos de Uso e Serviço','id="conteudo"'],['/privacidade/','Política de Privacidade','id="conteudo"'],['/cookies/','Política de Cookies e Armazenamento','id="conteudo"']]
 for(const [path,title,marker] of pages){
  const r=await get(path);assert.equal(r.status,200,path);assert.equal(new URL(r.url).pathname,path,'Redirecionamento inesperado: '+path)
  assert.match(r.headers.get('content-type')??'',/text\/html/)
  const html=await r.text();assert.ok(html.includes(marker)&&html.includes(title),path+' entregou outro documento')
  for(const m of html.matchAll(/(?:src|href)="(\/assets\/[^"]+)"/g)){const a=await get(m[1]);assert.equal(a.status,200,m[1]);assert.ok(!(a.headers.get('content-type')??'').includes('text/html'),'Asset retornou HTML: '+m[1]);await a.arrayBuffer()}
  console.log('PASS HTTP '+path)
 }
 for(const path of ['/robots.txt','/sitemap.xml','/llms.txt','/favicon.svg','/wheekflow-og-dark.png','/wheekflow-og-light.png','/third-party-notices.txt']){
  const r=await get(path);assert.equal(r.status,200,path);assert.ok(!(r.headers.get('content-type')??'').includes('text/html'),path);assert.ok((await r.arrayBuffer()).byteLength>0,path)
 }
 const absent=await get('/__wheekflow_rota_inexistente__');assert.equal(absent.status,404,'Rota inexistente não deve retornar Home');await absent.arrayBuffer()
 console.log('PASS HTTP: arquivos públicos e 404; somente servidor de preview local, não hospedagem real.')
}finally{await new Promise((resolve,reject)=>server.httpServer.close(error=>error?reject(error):resolve()))}
