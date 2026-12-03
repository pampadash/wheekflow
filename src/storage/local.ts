import type {Profile,Quote,Issued,Template} from '../quotes/model.ts'
import type {TrashEntry} from '../quotes/history.ts'
export type Workspace={profile:Profile;draft:Quote;history:Issued[];templates:Template[];trash?:TrashEntry[];revisionHighWater?:Record<string,number>}
export type StoredWorkspace={format:'wheekflow-workspace';revision:string;state:Workspace}
const DB='wheekflow-local',STORE='workspace',KEY='current'
export class StorageConflict extends Error {
 constructor(){super('Outra aba alterou os dados locais. Esta aba foi bloqueada para evitar sobrescrever alterações. Exporte um backup antes de recarregar.');this.name='StorageConflict'}
}
export function assertRevision(actual:string|null,expected:string|null):void{
 if(actual!==expected)throw new StorageConflict()
}
function readRecord(value:unknown):StoredWorkspace|undefined{
 if(value===undefined)return undefined
 if(!value||typeof value!=='object'||!('format' in value)||value.format!=='wheekflow-workspace'||!('revision' in value)||typeof value.revision!=='string'||!value.revision||!('state' in value)||!value.state||typeof value.state!=='object')throw new Error('Registro local incompatível. Não será sobrescrito.')
 return value as StoredWorkspace
}
function open(databaseName:string):Promise<IDBDatabase>{
 return new Promise((resolve,reject)=>{
  const r=indexedDB.open(databaseName,3)
  let blocked=false
  r.onupgradeneeded=event=>{
   const db=r.result,tx=r.transaction!
   const store=db.objectStoreNames.contains(STORE)?tx.objectStore(STORE):db.createObjectStore(STORE)
   const get=store.get(KEY)
   get.onsuccess=()=>{
    if(get.result!==undefined){
     // V1: envelope novo. V2: preservar o conteúdo, renovar revisão e impedir cliente antigo.
     try{const state=event.oldVersion===1?get.result:readRecord(get.result)!.state;store.put({format:'wheekflow-workspace',revision:crypto.randomUUID(),state},KEY)}catch{tx.abort()}
    }
   }
  }
  r.onblocked=()=>{blocked=true;reject(new Error('Feche as outras abas do WHEEKFLOW e recarregue para atualizar o armazenamento.'))}
  r.onerror=()=>reject(r.error)
  r.onsuccess=()=>{const db=r.result;db.onversionchange=()=>db.close();if(blocked){db.close();return}resolve(db)}
 })
}
export async function load(databaseName=DB):Promise<StoredWorkspace|undefined>{
 const db=await open(databaseName)
 try{return await new Promise((resolve,reject)=>{
  const tx=db.transaction(STORE,'readonly'),r=tx.objectStore(STORE).get(KEY)
  let result:StoredWorkspace|undefined
  r.onsuccess=()=>{try{result=readRecord(r.result)}catch(e){reject(e);tx.abort()}}
  tx.oncomplete=()=>resolve(result);tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error)
 })}finally{db.close()}
}
export async function save(state:Workspace,expectedRevision:string|null,databaseName=DB):Promise<string>{
 const db=await open(databaseName)
 try{return await new Promise<string>((resolve,reject)=>{
  const tx=db.transaction(STORE,'readwrite'),store=tx.objectStore(STORE),r=store.get(KEY)
  const revision=crypto.randomUUID()
  let failure:unknown
  // Leitura e escrita na mesma transação readwrite: abas concorrentes não podem intercalar o compare-and-swap.
  r.onsuccess=()=>{
   try{assertRevision(readRecord(r.result)?.revision??null,expectedRevision);store.put({format:'wheekflow-workspace',revision,state},KEY)}
   catch(e){failure=e;tx.abort()}
  }
  tx.oncomplete=()=>resolve(revision);tx.onerror=()=>reject(failure??tx.error);tx.onabort=()=>reject(failure??tx.error??new Error('Gravação cancelada.'))
 })}finally{db.close()}
}
export function exportBackup(state:Workspace){const blob=new Blob([JSON.stringify({format:'wheekflow',version:1,data:state},null,2)],{type:'application/json'});if(blob.size>32*1024*1024)throw new Error('O backup excede o limite de restauração de 32 MiB.');const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='wheekflow-backup-'+new Date().toISOString().slice(0,10)+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}
