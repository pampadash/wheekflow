import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {initialPage,pageHref,legalPath,supportsNativeRoute,pages,legalRoutes} from '../src/experience/routes.ts'
test('destinos da navbar aceitam somente páginas conhecidas',()=>{for(const [id] of pages)assert.equal(initialPage(new URL(pageHref(id),'https://example.com').search),id);assert.equal(initialPage('?pagina=externa'),'inicio');assert.equal(initialPage(''),'inicio')})
test('rotas jurídicas normalizam barra e index sem aceitar caminhos estranhos',()=>{for(const p of legalRoutes){assert.equal(legalPath(p),p);assert.equal(legalPath(p.slice(0,-1)),p);assert.equal(legalPath(p+'index.html'),p)}assert.equal(legalPath('/outro/'),undefined);assert.equal(legalPath('/termosindex.html'),undefined);assert.equal(legalPath('/termos//'),undefined)})
test('morph nativo usa fallback no WebKit e em navegadores sem API',()=>{assert.ok(supportsNativeRoute('AppleWebKit/537.36 Chrome/158.0',true));assert.ok(!supportsNativeRoute('AppleWebKit/605.1 Safari/605.1',true));assert.ok(!supportsNativeRoute('Firefox/120',false))})
test('jurídicos mantêm conteúdo e links reais sem depender da navbar React',()=>{for(const p of legalRoutes){const html=readFileSync(new URL('..'+p+'index.html',import.meta.url),'utf8');assert.ok(html.includes('id="conteudo"'));assert.ok(html.includes('id="wf-legal-root"'));assert.ok(html.includes('class="wf-legal-fallback"'));for(const route of legalRoutes)assert.ok(html.includes('href="'+route+'"'));assert.ok(html.includes('ORÇAMENTOS'))}})
