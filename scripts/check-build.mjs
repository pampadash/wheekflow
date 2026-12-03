import {readFile,stat} from 'node:fs/promises'
import {resolve} from 'node:path'
import {routes,siteOrigin} from './site-metadata.mjs'
const origin=siteOrigin(process.env.WHEEKFLOW_SITE_ORIGIN)
const root=resolve('dist'),release=process.argv.includes('--release')
const {version}=JSON.parse(await readFile('package.json','utf8'))
if(release&&!origin)throw Error('Publicação bloqueada: defina WHEEKFLOW_SITE_ORIGIN com a origem HTTPS confirmada.')
async function exists(path){const file=resolve(root,path.replace(/^\//,''));if(!(await stat(file)).isFile())throw Error('Arquivo ausente: '+path)}
for(const path of routes){
 const file=path+'index.html',html=await readFile(resolve(root,file.slice(1)),'utf8')
 if(release&&path!=='/'&&(/Minuta de desenvolvimento|Não vigente/i.test(html)))throw Error('Publicação bloqueada: minuta jurídica não vigente em '+file)
 if(/noindex|nofollow|norobots/i.test(html))throw Error('Bloqueio de indexação: '+file)
 if(path==='/'?!html.includes('id="root"'):!html.includes('id="conteudo"')||!html.includes('id="wf-legal-root"'))throw Error('Entrada incorreta: '+file)
 for(const match of html.matchAll(/(?:src|href)="(\/assets\/[^"]+)"/g))await exists(match[1])
 if(!html.includes('wheekflow-og-dark.png')||!html.includes('wheekflow-og-light.png'))throw Error('Metadados OG incompletos: '+file)
 if(!html.includes('name="twitter:image:alt"'))throw Error('Texto alternativo de compartilhamento ausente: '+file)
 if(path==='/'){const match=html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);if(!match)throw Error('JSON-LD ausente');const data=JSON.parse(match[1]);if(data.softwareVersion!==version||(origin&&data.url!==origin+'/'))throw Error('JSON-LD divergente de versão ou origem')}
 if(origin&&!html.includes('rel="canonical" href="'+origin+path+'"'))throw Error('Canonical divergente: '+file)
}
for(const name of ['favicon.svg','favicon-light.svg','favicon-dark.svg','wheekflow-og-light.png','wheekflow-og-dark.png','llms.txt','robots.txt','sitemap.xml','third-party-notices.txt'])await exists(name)
const notices=await readFile(resolve(root,'third-party-notices.txt'),'utf8');if(!notices.includes('WHEEKFLOW — Avisos de terceiros'))throw Error('Avisos de terceiros inválidos');if(release&&notices.includes('[REVISÃO PENDENTE:'))throw Error('Publicação bloqueada: revisar avisos de licenças de terceiros.')
const cf=JSON.parse(await readFile('wrangler.jsonc','utf8'));if(cf.main||cf.assets?.binding||cf.assets?.run_worker_first||cf.assets?.directory!=='./dist'||cf.assets?.html_handling!=='auto-trailing-slash'||cf.assets?.not_found_handling!=='none')throw Error('Configuração Cloudflare deve servir apenas assets MPA.')
// Evita habilitar coleta opcional de telemetria de Workers no projeto estático.
if(cf.observability?.enabled!==false||cf.logpush)throw Error('Observabilidade opcional deve permanecer desativada.')
await exists('_headers');const headers=await readFile(resolve(root,'_headers'),'utf8');for(const key of ['X-Content-Type-Options: nosniff','Referrer-Policy: strict-origin-when-cross-origin','X-Frame-Options: DENY','frame-ancestors \'none\''])if(!headers.includes(key))throw Error('Cabeçalho ausente: '+key)
const xml=await readFile(resolve(root,'sitemap.xml'),'utf8'),robots=await readFile(resolve(root,'robots.txt'),'utf8')
if(origin){for(const path of routes)if(!xml.includes('<loc>'+origin+path+'</loc>'))throw Error('Sitemap incompleto');if(!robots.includes('Sitemap: '+origin+'/sitemap.xml'))throw Error('Robots incompleto')}else if(xml.includes('<loc>'))throw Error('Origem não configurada, sitemap deveria estar vazio')
if(release)console.log('PASS: gate técnico de origem e minutas; não substitui autorização, revisão jurídica ou CI.')
console.log('PASS: quatro entradas HTML, assets locais, OG, favicon, llms, robots e sitemap.')
if(!origin)console.log('Publicação bloqueada até configurar a origem HTTPS real; build local válido.')
