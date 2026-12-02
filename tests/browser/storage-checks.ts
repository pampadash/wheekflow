import {load,save,StorageConflict,type Workspace} from '../../src/storage/local.ts'
import {emptyProfile,newQuote} from '../../src/quotes/model.ts'
function check(value:unknown,message:string){if(!value)throw new Error(message)}
async function legacy(dbName:string,state:Workspace){await new Promise<void>((resolve,reject)=>{const r=indexedDB.open(dbName,1);r.onupgradeneeded=()=>r.result.createObjectStore('workspace').put(state,'current');r.onerror=()=>reject(r.error);r.onsuccess=()=>{r.result.close();resolve()}})}
async function v2(dbName:string,state:Workspace){await new Promise<void>((resolve,reject)=>{const r=indexedDB.open(dbName,2);r.onupgradeneeded=()=>r.result.createObjectStore('workspace').put({format:'wheekflow-workspace',revision:'old',state},'current');r.onerror=()=>reject(r.error);r.onsuccess=()=>{r.result.close();resolve()}})}
async function remove(dbName:string){await new Promise<void>((resolve,reject)=>{const r=indexedDB.deleteDatabase(dbName);r.onsuccess=()=>resolve();r.onerror=()=>reject(r.error);r.onblocked=()=>reject(new Error('Banco de teste ocupado'))})}
export async function runStorageChecks(){
 const name='wheekflow-test-'+crypto.randomUUID(),profile=emptyProfile(),state:Workspace={profile,draft:newQuote(profile),history:[],templates:[]}
 try{
  await legacy(name,state);const migrated=await load(name);check(migrated?.state.draft.id===state.draft.id,'Migração V1 perdeu dados')
  const expected=migrated!.revision
  const a={...state,draft:{...state.draft,title:'A'}},b={...state,draft:{...state.draft,title:'B'}}
  const results=await Promise.allSettled([save(a,expected,name),save(b,expected,name)])
  check(results.filter(r=>r.status==='fulfilled').length===1,'Deveria haver exatamente uma gravação')
  check(results.some(r=>r.status==='rejected'&&r.reason instanceof StorageConflict),'Conflito não identificado')
  const latest=await load(name);check(latest?.state.draft.title===(results[0].status==='fulfilled'?'A':'B'),'Dados sobrescritos')
  const revision=await save(state,latest!.revision,name);check((await load(name))?.revision===revision,'Nova revisão não persistida')
  await new Promise<void>((resolve,reject)=>{const r=indexedDB.open(name,1);r.onerror=()=>{if(r.error?.name==='VersionError')resolve();else reject(r.error)};r.onsuccess=()=>{r.result.close();reject(new Error('Versão antiga ainda escreve'))}})
  const second=name+'-v2';try{await v2(second,state);const m=await load(second);check(m?.state.draft.id===state.draft.id&&m.revision!=='old','Migração V2 perdeu dados ou revisão');await new Promise<void>((resolve,reject)=>{const r=indexedDB.open(second,2);r.onerror=()=>{if(r.error?.name==='VersionError')resolve();else reject(r.error)};r.onsuccess=()=>{r.result.close();reject(new Error('Versão V2 ainda escreve'))}})}finally{await remove(second)}
  return 'PASS: migrações V1/V2, gravações concorrentes, preservação do vencedor, nova revisão e bloqueio de versões antigas.'
 }finally{await remove(name)}
}
