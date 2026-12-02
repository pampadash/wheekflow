import {calculateUnit,calculateQuote,manualUnitCents,type Extra,type PricingInput} from '../pricing/engine.ts'
import {normalizedParty,formatCep} from './validation.ts'

export type Party={kind:'PF'|'PJ';name:string;tradeName:string;representative:string;document:string;email:string;phone:string;phoneDDD?:string;phoneNumber?:string;street:string;number:string;complement:string;district:string;cep:string;city:string;state:string;country:string}
export type Adjustment=Extra & {id:string;description:string}
export type Item={id:string;kind:'service'|'product';name:string;description:string;unit?:string;quantity:string;mode:'manual'|'calculated';manualPrice:string;pricing:PricingInput}
export type Quote={id:string;number:string;revision:number;revisionSource?:string;issuedOn:string;validUntil:string;provider:Party;client:Party;logo:string;title:string;category:string;scope:string;items:Item[];increases:Adjustment[];fees:Adjustment[];discounts:Adjustment[];payment:string;paymentParts:string[];deadline:string;deliverables:string[];observations:string}
export type Profile={party:Party;logo:string;monthlyTarget:string;billableHours:string}
export type Template={id:string;name:string;item:Item}
export type Issued={id:string;quote:Quote;createdAt:string;methodVersion:1;documentVersion:1|2;totals:{units:string[];items:string[];increases:string[];fees:string[];discounts:string[];subtotal:string;total:string}}
export const uid=()=>crypto.randomUUID()
export const emptyParty=():Party=>({kind:'PF',name:'',tradeName:'',representative:'',document:'',email:'',phone:'',phoneDDD:'',phoneNumber:'',street:'',number:'',complement:'',district:'',cep:'',city:'',state:'',country:''})
export const emptyProfile=():Profile=>({party:emptyParty(),logo:'',monthlyTarget:'',billableHours:''})
export const blankItem=(p:Profile):Item=>({id:uid(),kind:'service',name:'',description:'',quantity:'1',mode:'manual',manualPrice:'',pricing:{monthlyTarget:p.monthlyTarget,billableHours:p.billableHours,hoursPerUnit:'1',scores:[1,1,1,1,1],urgency:'normal',extras:[]}})
function localDate(d:Date){return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')}
export function newQuote(p:Profile):Quote {const now=new Date(),valid=new Date(now);valid.setDate(valid.getDate()+10);return {id:uid(),number:'',revision:1,issuedOn:localDate(now),validUntil:localDate(valid),provider:{...p.party},client:emptyParty(),logo:p.logo,title:'',category:'',scope:'',items:[blankItem(p)],increases:[],fees:[],discounts:[],payment:'',paymentParts:[],deadline:'',deliverables:[],observations:''}}
export const unitPrice=(i:Item)=>i.mode==='manual'?manualUnitCents(i.manualPrice):calculateUnit(i.pricing).unitCents
export function totals(q:Quote){const units=q.items.map(unitPrice);const items=q.items.map((i,k)=>({quantity:i.quantity,unitCents:units[k]}));const result=calculateQuote(items,q.increases,q.fees,q.discounts);
 const each=(xs:Adjustment[])=>xs.map(x=>calculateQuote(items,[x]).increaseCents);
 return {units,items:result.itemTotals,increases:each(q.increases),fees:each(q.fees),discounts:each(q.discounts),subtotal:result.subtotalCents,total:result.totalCents}}
export function checkQuote(q:Quote){if(!q.number.trim()||!q.provider.name.trim()||!q.client.name.trim()||!q.issuedOn||!q.validUntil||q.validUntil<q.issuedOn||!q.items.length||q.items.some(i=>!i.name.trim()))throw new Error('Preencha identificação, partes, datas válidas e nome dos itens.');return totals(q)}
export function issue(q:Quote):Issued {q={...q,provider:normalizedParty(q.provider,'Prestador'),client:normalizedParty(q.client,'Cliente')};const t=checkQuote(q);return {id:uid(),quote:structuredClone(q),createdAt:new Date().toISOString(),methodVersion:1,documentVersion:2,totals:{units:t.units.map(String),items:t.items.map(String),increases:t.increases.map(String),fees:t.fees.map(String),discounts:t.discounts.map(String),subtotal:String(t.subtotal),total:String(t.total)}}}
export function revise(record:Issued,history:Issued[]):Quote {const q=structuredClone(record.quote);return {...q,id:uid(),revision:Math.max(q.revision,...history.filter(x=>x.quote.number===q.number).map(x=>x.quote.revision))+1}}
export function nextNumber(history:Issued[],year=new Date().getFullYear()){const prefix='ORC-'+year+'-';let max=0;for(const r of history){const s=r.quote.number;if(s.startsWith(prefix)&&/^\d{1,9}$/.test(s.slice(prefix.length)))max=Math.max(max,Number(s.slice(prefix.length)))}return prefix+String(max+1).padStart(4,'0')}
export function filename(q:Quote){return (q.number.trim().replace(/[^\p{L}\p{N}_.-]+/gu,'-').replace(/^\.+|\.+$/g,'').slice(0,120)||'orcamento')+(q.revision>1?'-R'+String(q.revision).padStart(2,'0'):'')+'.pdf'}
export const join=(xs:string[],separator=' · ')=>xs.map(x=>x.trim()).filter(Boolean).join(separator)
export function address(p:Party){return join([p.street,p.number,p.complement,p.district],', ')}
export function location(p:Party){return join([formatCep(p.cep),join([p.city,p.state],'/'),p.country],' — ')}
export const presets=['Design para redes sociais','Logotipo','Identidade visual','Material gráfico','Landing page','Site institucional','UI/UX Design','Apresentação digital']

const presetDescriptions:Record<string,string>={
 'Design para redes sociais':'Criação de peça visual para redes sociais. Definir dimensões, formatos, conteúdo fornecido, quantidade de versões e revisões.',
 'Logotipo':'Desenvolvimento de símbolo e/ou assinatura visual. Definir versões, arquivos de entrega, aplicações e revisões.',
 'Identidade visual':'Desenvolvimento de sistema de identidade visual. Definir elementos, aplicações, manual e arquivos incluídos.',
 'Material gráfico':'Criação de material gráfico. Definir dimensões, conteúdo, especificações de impressão e arquivos finais.',
 'Landing page':'Design e/ou desenvolvimento de página de conversão. Definir seções, responsividade, integrações e entrega.',
 'Site institucional':'Design e/ou desenvolvimento de site institucional. Definir páginas, conteúdo, recursos, responsividade e escopo de publicação.',
 'UI/UX Design':'Design de interface e experiência. Definir telas, fluxos, protótipo, pesquisa e entregáveis.',
 'Apresentação digital':'Design de apresentação. Definir quantidade de slides, conteúdo fornecido, formatos e revisões.'
}
export function presetItem(name:string,profile:Profile):Item{
 return {...blankItem(profile),name,description:Object.hasOwn(presetDescriptions,name)?presetDescriptions[name]:''}
}
export function copyTemplateItem(item:Item):Item{return {...structuredClone(item),id:uid()}}
