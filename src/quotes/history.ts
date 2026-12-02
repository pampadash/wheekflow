import type {Workspace} from '../storage/local.ts'
import {issue,revise,uid,nextNumber,type Issued,type Quote} from './model.ts'
export const MAX_QUOTES=10,MAX_VERSIONS=10
export type TrashEntry={record:Issued;deletedAt:string;whole:boolean}
export const allRecords=(s:Workspace)=>[...s.history,...(s.trash??[]).map(t=>t.record)]
const highWater=(s:Workspace,number:string)=>s.revisionHighWater&&Object.hasOwn(s.revisionHighWater,number)?s.revisionHighWater[number]:0
export const groupCount=(s:Workspace)=>new Set(s.history.map(r=>r.quote.number)).size
export const groupVersions=(s:Workspace,number:string)=>s.history.filter(r=>r.quote.number===number)
export function verifyCapacity(s:Workspace):void{
 if(groupCount(s)>MAX_QUOTES||groupHistory(s.history).some(g=>g.versions.length>MAX_VERSIONS))throw new Error('O backup excede 10 orçamentos ativos ou 10 versões ativas por orçamento. Nenhum dado foi substituído.')
}
export function requireNewSlot(s:Workspace){if(groupCount(s)>=MAX_QUOTES)throw new Error('Limite de 10 orçamentos ativos. Mova um orçamento para a lixeira antes de criar outro.')}
export function requireVersionSlot(s:Workspace,number:string){
 if(groupCount(s)>MAX_QUOTES)throw new Error('O histórico legado ultrapassa 10 orçamentos ativos. Mova orçamentos para a lixeira até retornar ao limite.')
 if(groupVersions(s,number).length>=MAX_VERSIONS)throw new Error('Limite de 10 versões ativas neste orçamento. Mova uma versão para a lixeira antes de criar outra.')
}
export function revisionDraft(s:Workspace,id:string):Quote{
 const r=s.history.find(x=>x.id===id);if(!r)throw new Error('A versão de origem não está ativa.')
 requireVersionSlot(s,r.quote.number)
 const q=revise(r,allRecords(s))
 const high=highWater(s,r.quote.number)
 return {...q,revision:Math.max(q.revision,high+1),revisionSource:id}
}
export function duplicateDraft(s:Workspace,r:Issued):Quote{
 requireNewSlot(s)
 return {...structuredClone(r.quote),id:uid(),number:nextNumber(allRecords(s)),revision:1,revisionSource:undefined}
}
export function emitWorkspace(s:Workspace):{state:Workspace;record:Issued}{
 const q={...s.draft,number:s.draft.number.trim()||nextNumber(allRecords(s))}
 const related=allRecords(s).filter(r=>r.quote.number===q.number)
 if(q.revisionSource){
  const source=s.history.find(r=>r.id===q.revisionSource)
  if(!source||source.quote.number!==q.number)throw new Error('A versão de origem não está ativa. Inicie uma revisão pelo histórico.')
  requireVersionSlot(s,q.number)
  if(q.revision!==Math.max(highWater(s,q.number),...related.map(r=>r.quote.revision))+1)throw new Error('Esta revisão está desatualizada. Crie outra a partir do histórico.')
 }else{
  if(related.length||q.revision!==1)throw new Error('Identificação já utilizada. Use Revisar no histórico ou informe outro número.')
  requireNewSlot(s)
 }
 const record=issue(q)
 const high={...s.revisionHighWater,[q.number]:q.revision}
 return {record,state:{...s,draft:q,history:[record,...s.history],revisionHighWater:high}}
}
export function moveToTrash(s:Workspace,id:string,whole:boolean):Workspace{
 const source=s.history.find(r=>r.id===id);if(!source)throw new Error('Registro não encontrado.')
 const removed=s.history.filter(r=>whole?r.quote.number===source.quote.number:r.id===id)
 const ids=new Set(removed.map(r=>r.id)),deletedAt=new Date().toISOString()
 const high={...s.revisionHighWater}
 for(const r of removed)Object.defineProperty(high,r.quote.number,{value:Math.max(Object.hasOwn(high,r.quote.number)?high[r.quote.number]:0,r.quote.revision),enumerable:true,writable:true,configurable:true})
 return {...s,history:s.history.filter(r=>!ids.has(r.id)),trash:[...(s.trash??[]),...removed.map(record=>({record,deletedAt,whole}))],revisionHighWater:high}
}
export function restoreTrash(s:Workspace,id:string,whole:boolean):Workspace{
 const target=(s.trash??[]).find(t=>t.record.id===id);if(!target)throw new Error('Registro não encontrado na lixeira.')
 const number=target.record.quote.number
 const entries=(s.trash??[]).filter(t=>whole?t.whole&&t.record.quote.number===number:t.record.id===id)
 if(!entries.length)throw new Error('Nenhuma versão selecionada.')
 if(groupCount(s)>MAX_QUOTES)throw new Error('O histórico legado ultrapassa o limite ativo. Reduza o número de orçamentos antes de restaurar.')
 if(!groupVersions(s,number).length)requireNewSlot(s)
 if(groupVersions(s,number).length+entries.length>MAX_VERSIONS)throw new Error('A restauração ultrapassaria o limite de 10 versões ativas.')
 const ids=new Set(entries.map(t=>t.record.id))
 return {...s,history:[...entries.map(t=>t.record),...s.history],trash:(s.trash??[]).filter(t=>!ids.has(t.record.id))}
}
export function purgeTrash(s:Workspace,id:string,whole:boolean):Workspace{
 const target=(s.trash??[]).find(t=>t.record.id===id);if(!target)throw new Error('Registro não encontrado na lixeira.')
 const number=target.record.quote.number,trash=(s.trash??[]).filter(t=>whole?t.record.quote.number!==number:t.record.id!==id)
 const high={...s.revisionHighWater}
 if(!s.history.some(r=>r.quote.number===number)&&!trash.some(t=>t.record.quote.number===number))delete high[number]
 return {...s,trash,revisionHighWater:high}
}
export function groupHistory(records:Issued[]):{number:string;versions:Issued[]}[]{
 const groups=new Map<string,Issued[]>()
 for(const r of records){const g=groups.get(r.quote.number)??[];g.push(r);groups.set(r.quote.number,g)}
 return [...groups].map(([number,versions])=>({number,versions:versions.sort((a,b)=>b.quote.revision-a.quote.revision)})).sort((a,b)=>b.versions[0].createdAt.localeCompare(a.versions[0].createdAt))
}
