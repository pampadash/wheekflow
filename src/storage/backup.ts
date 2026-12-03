import {checkQuote,type Party,type Profile,type Item,type Adjustment,type Quote,type Issued,type Template} from '../quotes/model.ts'
import type {Extra,PricingInput} from '../pricing/engine.ts'
import type {Workspace} from './local.ts'
import {verifyCapacity} from '../quotes/history.ts'

export const MAX_BACKUP_BYTES=32*1024*1024
function invalid():never{throw new Error('Backup inválido, incompatível ou inconsistente. Nenhum dado foi substituído.')}
function obj(x:unknown):Record<string,unknown>{if(!x||typeof x!=='object'||Array.isArray(x))return invalid();return x as Record<string,unknown>}
function str(x:unknown):string{if(typeof x!=='string'||x.length>200000)return invalid();return x}
function choice<T extends string>(x:unknown,options:readonly T[]):T{if(typeof x!=='string'||!options.includes(x as T))return invalid();return x as T}
function list<T>(x:unknown,parse:(v:unknown)=>T):T[]{if(!Array.isArray(x)||x.length>100000)return invalid();return x.map(parse)}
function unique<T extends {id:string}>(xs:T[]):T[]{if(xs.some(x=>!x.id)||new Set(xs.map(x=>x.id)).size!==xs.length)return invalid();return xs}
function positiveInt(x:unknown):number{if(typeof x!=='number'||!Number.isSafeInteger(x)||x<1)return invalid();return x}
function logo(x:unknown):string{
 if(x==='')return ''
 if(typeof x!=='string'||x.length>2800000)return invalid()
 const m=/^data:image\/(png|jpeg);base64,([A-Za-z0-9+/]+={0,2})$/.exec(x);if(!m)return invalid()
 let bytes:string;try{bytes=atob(m[2])}catch{return invalid()}
 if(bytes.length>2*1024*1024)return invalid()
 const header=Array.from(bytes.slice(0,8),c=>c.charCodeAt(0))
 if(m[1]==='png'?header.join(',')!=='137,80,78,71,13,10,26,10':!(header[0]===255&&header[1]===216&&header[2]===255))return invalid()
 return x
}
function party(x:unknown):Party{const p=obj(x);return {kind:choice(p.kind,['PF','PJ']),name:str(p.name),tradeName:str(p.tradeName),representative:str(p.representative),document:str(p.document),email:str(p.email),phone:str(p.phone),...(p.phoneDDD===undefined?{}:{phoneDDD:str(p.phoneDDD)}),...(p.phoneNumber===undefined?{}:{phoneNumber:str(p.phoneNumber)}),street:str(p.street),number:str(p.number),complement:str(p.complement),district:str(p.district),cep:str(p.cep),city:str(p.city),state:str(p.state),country:str(p.country)}}
function profile(x:unknown):Profile{const p=obj(x);return {party:party(p.party),logo:logo(p.logo),monthlyTarget:str(p.monthlyTarget),billableHours:str(p.billableHours)}}
function extra(x:unknown):Extra{const e=obj(x);return {kind:choice(e.kind,['fixed','percent']),value:str(e.value),...(e.quantity===undefined?{}:{quantity:str(e.quantity)})}}
function adjustment(x:unknown):Adjustment{const a=obj(x);return {...extra(a),id:str(a.id),description:str(a.description)}}
function pricing(x:unknown):PricingInput{const p=obj(x);const scores=list(p.scores,s=>{if(s!==1&&s!==2&&s!==3)return invalid();return s});if(scores.length!==5)return invalid();return {monthlyTarget:str(p.monthlyTarget),billableHours:str(p.billableHours),hoursPerUnit:str(p.hoursPerUnit),scores,urgency:choice(p.urgency,['normal','72h','48h','24h','same-day']),extras:list(p.extras,extra)}}
function item(x:unknown):Item{const i=obj(x);return {id:str(i.id),kind:choice(i.kind,['service','product']),name:str(i.name),description:str(i.description),...(i.unit===undefined?{}:{unit:str(i.unit)}),quantity:str(i.quantity),mode:choice(i.mode,['manual','calculated']),manualPrice:str(i.manualPrice),pricing:pricing(i.pricing)}}
function quote(x:unknown):Quote{const q=obj(x);return {id:str(q.id),number:str(q.number),revision:positiveInt(q.revision),...(q.revisionSource===undefined?{}:{revisionSource:str(q.revisionSource)}),issuedOn:str(q.issuedOn),validUntil:str(q.validUntil),provider:party(q.provider),client:party(q.client),logo:logo(q.logo),title:str(q.title),category:str(q.category),scope:str(q.scope),items:unique(list(q.items,item)),increases:unique(list(q.increases,adjustment)),fees:unique(list(q.fees,adjustment)),discounts:unique(list(q.discounts,adjustment)),payment:str(q.payment),paymentParts:q.paymentParts===undefined?[]:list(q.paymentParts,str),deadline:str(q.deadline),deliverables:list(q.deliverables,str),observations:str(q.observations)}}
function date(s:string):boolean{if(!/^\d{4}-\d{2}-\d{2}$/.test(s))return false;const d=new Date(s+'T00:00:00Z');return Number.isFinite(d.getTime())&&d.toISOString().slice(0,10)===s}
function issued(x:unknown):Issued{const r=obj(x),q=quote(r.quote),stored=obj(r.totals);if(r.methodVersion!==1||(r.documentVersion!==1&&r.documentVersion!==2)||!date(q.issuedOn)||!date(q.validUntil))return invalid()
 const createdAt=str(r.createdAt);if(!Number.isFinite(Date.parse(createdAt)))return invalid()
 let t:ReturnType<typeof checkQuote>;try{t=checkQuote(q)}catch{return invalid()}
 const calculated={units:t.units.map(String),items:t.items.map(String),increases:t.increases.map(String),fees:t.fees.map(String),discounts:t.discounts.map(String),subtotal:String(t.subtotal),total:String(t.total)}
 for(const [key,value] of Object.entries(calculated)){const actual=stored[key];if(Array.isArray(value)){if(!Array.isArray(actual)||actual.length!==value.length||actual.some((v,i)=>v!==value[i]))return invalid()}else if(actual!==value)return invalid()}
 return {id:str(r.id),quote:q,createdAt,methodVersion:1,documentVersion:r.documentVersion,totals:calculated}
}
function template(x:unknown):Template{const t=obj(x);return {id:str(t.id),name:str(t.name),item:item(t.item)}}
export function parseBackup(text:string):Workspace{
 if(new TextEncoder().encode(text).length>MAX_BACKUP_BYTES)return invalid()
 let raw:unknown;try{raw=JSON.parse(text)}catch{return invalid()}
 const root=obj(raw);if(root.format!=='wheekflow'||root.version!==1)return invalid()
 const data=obj(root.data),history=unique(list(data.history,issued))
 const trash=data.trash===undefined?undefined:list(data.trash,x=>{const t=obj(x),deletedAt=str(t.deletedAt);if(!Number.isFinite(Date.parse(deletedAt))||typeof t.whole!=='boolean')return invalid();return {record:issued(t.record),deletedAt,whole:t.whole}})
 const retained=unique([...history,...(trash??[]).map(t=>t.record)])
 const revisionHighWater=data.revisionHighWater===undefined?undefined:Object.fromEntries(Object.entries(obj(data.revisionHighWater)).map(([k,v])=>[str(k),positiveInt(v)]))
 if(new Set(retained.map(r=>JSON.stringify([r.quote.number,r.quote.revision]))).size!==retained.length)return invalid()
 const result={profile:profile(data.profile),draft:quote(data.draft),history,templates:unique(list(data.templates,template)),...(trash===undefined?{}:{trash}),...(revisionHighWater===undefined?{}:{revisionHighWater})}
 verifyCapacity(result);return result
}
export async function verifyBackupImages(state:Workspace):Promise<void>{
 const logos=new Set([state.profile.logo,state.draft.logo,...state.history.map(r=>r.quote.logo),...(state.trash??[]).map(t=>t.record.quote.logo)].filter(Boolean))
 for(const logo of logos){const image=new Image();image.src=logo;try{await image.decode()}catch{return invalid()}if(!image.naturalWidth||!image.naturalHeight||image.naturalWidth*image.naturalHeight>16000000)return invalid()}
}
