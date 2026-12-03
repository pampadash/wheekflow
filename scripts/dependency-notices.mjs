// Reúne os avisos originais dos pacotes instalados, sem distribuir fontes proprietárias.
import {readFile,readdir,writeFile} from 'node:fs/promises'
import {resolve} from 'node:path'
import {readReviewedNotice} from './reviewed-notices.mjs'
const lock=JSON.parse(await readFile('package-lock.json','utf8'))
const entries=[],missing=[]
for(const [path,info] of Object.entries(lock.packages).sort(([a],[b])=>a.localeCompare(b))){
 if(!path||info.dev)continue
 const folder=resolve(path)
 let files
 try{files=await readdir(folder,{withFileTypes:true})}catch(e){if(info.optional&&e.code==='ENOENT')continue;throw e}
 const names=files.filter(f=>f.isFile()&&/^(licen[cs]e|copying|notice|copyright|ofl)([-_.].*|$)/i.test(f.name)).map(f=>f.name).sort()
 const label=path.split('node_modules/').at(-1)+'@'+info.version
 const texts=[]
 for(const name of names){const body=await readFile(resolve(folder,name),'utf8');if(body.trim())texts.push('--- '+name+' ---\n'+body.trim())}
 const reviewed=await readReviewedNotice(path.split('node_modules/').at(-1),info)
 if(reviewed)texts.push('--- Aviso complementar com proveniência ---\n'+reviewed.trim())
 if(!texts.length&&info.license==='BlueOak-1.0.0')texts.push('Blue Oak Model License 1.0.0: https://blueoakcouncil.org/license/1.0.0')
 if(!texts.length)missing.push(label)
 entries.push(label+' | '+(info.license??'não declarada')+'\n'+(texts.join('\n\n')||'[REVISÃO PENDENTE: aviso original não localizado]'))
}
const header='WHEEKFLOW — Avisos de terceiros\nInventário conservador de dependências de execução instaladas. Cada componente conserva sua licença original; este arquivo não altera a licença do projeto.\n'
await writeFile('dist/third-party-notices.txt',header+'\n'+entries.join('\n\n====================\n\n')+'\n','utf8')
console.log('Avisos de terceiros: '+entries.length+' pacotes; '+missing.length+' pendências.')
if(missing.length)console.warn('Revisar antes da publicação: '+missing.join(', '))
