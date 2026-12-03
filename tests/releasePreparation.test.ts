import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
const read=(path:string)=>readFileSync(new URL('../'+path,import.meta.url),'utf8')
test('Cloudflare configurada exclusivamente para assets MPA, sem Worker ou binding',()=>{const c=JSON.parse(read('wrangler.jsonc'));assert.equal(c.assets.directory,'./dist');assert.equal(c.assets.html_handling,'auto-trailing-slash');assert.equal(c.assets.not_found_handling,'none');assert.equal(c.main,undefined);assert.equal(c.assets.binding,undefined);assert.equal(c.assets.run_worker_first,undefined);assert.equal(c.preview_urls,false)})
test('licença proprietária preserva licenças de terceiros e pacote privado',()=>{const p=JSON.parse(read('package.json')),l=JSON.parse(read('package-lock.json'));assert.equal(p.private,true);assert.equal(p.license,'UNLICENSED');assert.equal(l.packages[''].license,p.license);assert.ok(read('LICENSE').includes('terceiros'))})
test('minutas incluem canal autorizado sem declarar vigência',()=>{for(const name of ['termos','privacidade','cookies']){const s=read(name+'/index.html');assert.ok(s.includes('mailto:yanveloso1611@gmail.com'));assert.ok(s.includes('Não vigente'));assert.ok(!/noindex|nofollow/i.test(s))}})
