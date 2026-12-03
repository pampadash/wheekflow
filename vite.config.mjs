import {defineConfig} from 'vite'
import {resolve} from 'node:path'
import {writeFile,readFile} from 'node:fs/promises'
import {siteOrigin,sitemap,robots,metadata} from './scripts/site-metadata.mjs'
const origin=siteOrigin(process.env.WHEEKFLOW_SITE_ORIGIN)
const {version}=JSON.parse(await readFile(new URL('./package.json',import.meta.url),'utf8'))
let isBuild=false
export default defineConfig({
 appType:'mpa',
 build:{rollupOptions:{input:{home:resolve('index.html'),termos:resolve('termos/index.html'),privacidade:resolve('privacidade/index.html'),cookies:resolve('cookies/index.html')}}},
 plugins:[{name:'wheekflow-public-metadata',configResolved(config){isBuild=config.command==='build'},transformIndexHtml:{order:'pre',handler(html,ctx){return metadata(html,origin,ctx.path,version)}},configureServer(server){server.middlewares.use((req,res,next)=>{const pathname=new URL(req.url??'/','http://localhost').pathname;if(pathname==='/sitemap.xml'||pathname==='/robots.txt'){res.setHeader('Content-Type',pathname.endsWith('.xml')?'application/xml; charset=utf-8':'text/plain; charset=utf-8');res.end(pathname.endsWith('.xml')?sitemap(origin):robots(origin));return}next()})},async closeBundle(){if(!isBuild)return;await writeFile(resolve('dist/sitemap.xml'),sitemap(origin));await writeFile(resolve('dist/robots.txt'),robots(origin))}}]
})
