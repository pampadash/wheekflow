import {address,location,join,filename,type Party,type Issued} from '../quotes/model.ts'
import {formatDocument,formatPhone} from '../quotes/validation.ts'
import {formatBRL} from '../pricing/engine.ts'

type Align='left'|'center'|'right'
type TextPart={text:string;bold?:boolean;italics?:boolean;fontSize?:number;font?:string}
type Cell={text?:string|TextPart[];stack?:Cell[];bold?:boolean;italics?:boolean;fontSize?:number;font?:string;alignment?:Align;margin?:number[];fillColor?:string}
type Table={table:{widths:(number|'*')[];body:Cell[][];headerRows?:number;keepWithHeaderRows?:number;dontBreakRows?:boolean};layout:{hLineWidth:()=>number;vLineWidth:()=>number;paddingLeft:()=>number;paddingRight:()=>number;paddingTop:()=>number;paddingBottom:()=>number};margin?:number[]}
type Node=Cell|Table|{columns:(Cell|{image:string;fit:number[];width?:number}|{stack:Cell[];width?:number|'*'})[];columnGap?:number;margin?:number[]}|{image:string;fit:number[];margin?:number[]}|{canvas:{type:'line';x1:number;y1:number;x2:number;y2:number;lineWidth:number;lineColor:string}[];margin?:number[]}
export interface QuotePdfDefinition {pageSize:'A4';pageMargins:number[];defaultStyle:{font:string;fontSize:number;color:string;lineHeight:number};info:{title:string;creator:string};content:Node[];footer:()=>Cell}
const money=(s:string)=>formatBRL(BigInt(s))
const date=(s:string)=>s.split('-').reverse().join('/')
const section=(text:string):Cell=>({text,font:'Carlito',fontSize:12,bold:true,margin:[0,10,0,5]})
const layout={hLineWidth:()=>0,vLineWidth:()=>0,paddingLeft:()=>5.25,paddingRight:()=>5.25,paddingTop:()=>4,paddingBottom:()=>4}
const table=(widths:Table['table']['widths'],body:Cell[][],headerRows=0,margin?:number[]):Table=>({table:{widths,body,headerRows,...(headerRows?{keepWithHeaderRows:1}:{}),dontBreakRows:false},layout,...(margin?{margin}:{})})
const colored=(text:string,fillColor:string,alignment:Align='left',bold=false):Cell=>({text,fillColor,alignment,bold})
function party(p:Party):Cell{const stack:Cell[]=[{text:p.name,bold:true}];const identity=join([p.tradeName,p.representative]);if(identity)stack.push({text:identity,italics:true});if(p.document)stack.push({text:[{text:p.kind==='PF'?'CPF: ':'CNPJ: ',bold:true},{text:formatDocument(p)}]});for(const text of [join([p.email,formatPhone(p)],' | '),address(p),location(p)])if(text)stack.push({text});return {stack,fillColor:'#F6F7F7'}}
const terms='Este orçamento apresenta as condições comerciais propostas para o escopo descrito. Alterações de escopo, prazo ou condições poderão exigir novo orçamento, mediante acordo entre as partes.'

export function buildQuotePdf(record:Issued):QuotePdfDefinition{
 const q=record.quote,t=record.totals,v2=record.documentVersion===2,content:Node[]=[]
 const title:Cell={font:'Carlito',fontSize:27,text:[{text:'ORÇAMENTO',bold:true},{text:'    Nº: ',bold:true,fontSize:18},{text:q.number,fontSize:14.25}]}
 const revision:Cell={font:'Carlito',fontSize:27,text:[{text:'Revisão: ',bold:true},{text:String(q.revision).padStart(2,'0'),fontSize:21.75}],margin:[0,3,0,0]}
 if(v2){if(q.logo)content.push({columns:[{image:q.logo,fit:[63.48,63.48],width:63.48},{stack:[title,revision],width:'*'}],columnGap:10});else content.push({stack:[title,revision]})}
 else{if(q.logo)content.push({image:q.logo,fit:[65,65],margin:[0,0,0,5]});content.push({font:'Carlito',fontSize:27,text:[{text:'ORÇAMENTO',bold:true},{text:' Nº: '+q.number+' • '},{text:'Revisão: ',bold:true},{text:String(q.revision).padStart(2,'0')}]})}
 content.push({canvas:[{type:'line',x1:0,y1:0,x2:493.28,y2:0,lineWidth:.75,lineColor:'#4F81BD'}],margin:[0,5,0,4]},{text:'Emissão: '+date(q.issuedOn)+' | Válido até: '+date(q.validUntil)})
 content.push(section('Identificação das partes'),table(['*','*'],[[colored('PRESTADOR','#E9ECEB','left',true),colored('CLIENTE','#E9ECEB','left',true)],[party(q.provider),party(q.client)]]))
 if(q.title.trim()||q.category.trim()||q.scope.trim()){content.push(section('Projeto e escopo'));const name=join([q.title,q.category],' — ');if(name)content.push({text:name,bold:true,margin:[0,0,0,3]});if(q.scope.trim())content.push({text:q.scope})}
 const headers=v2?['Item / descrição','Quantidade','Valor unitário','Total']:['Item / descrição','Un.','Qtd.','Valor unit.','Total']
 const rows:Cell[][]=[headers.map((h,i)=>colored(h,'#E9ECEB',i===0?'left':i===headers.length-1?'right':v2?'center':'right',true))]
 q.items.forEach((item,i)=>{const bg=i%2===0?'#F6F7F7':'#FFFFFF';const cell:Cell={stack:[{text:String(i+1).padStart(2,'0')+' • '+item.name,bold:!v2},...(item.description.trim()?[{text:item.description}]:[])],fillColor:bg};rows.push([cell,...(!v2?[colored(item.unit??'un.',bg,'right')]:[]),colored(item.quantity.replace('.',','),bg,v2?'center':'right'),colored(money(t.units[i]),bg,v2?'center':'right'),colored(money(t.items[i]),bg,'right')])})
 // Larguras líquidas: cada célula recebe 10,5 pt de padding; a soma cabe na área útil.
 content.push(section('Itens do orçamento'),table(v2?['*',51.85,94.4,98.7]:['*',32,29.2,94.4,97.2],rows,1,v2?[9,0,9,0]:undefined))
 const summary:Cell[][]=[[{text:'Subtotal dos itens',italics:true},{text:money(t.subtotal),alignment:'right'}]]
 const groups=[['Acréscimos / reajustes',q.increases,t.increases,'+'],['Taxas / despesas',q.fees,t.fees,'+'],['Descontos',q.discounts,t.discounts,'−']] as const
 for(const [label,adjustments,values,sign] of groups){adjustments.forEach((a,i)=>{if(BigInt(values[i])===0n&&!a.description.trim())return;const bg=summary.length%2===1?'#F6F7F7':'#FFFFFF';summary.push([colored(join([label,a.description],' — '),bg),colored(sign+' '+money(values[i]),bg,'right')])})}
 summary.push([colored('TOTAL DO ORÇAMENTO','#DDE3E1','left',true),colored(money(t.total),'#DDE3E1','right',true)])
 content.push(section('Resumo financeiro'),table(['*',151.05],summary))
 const conditions=[['Pagamento',join([q.payment,...(q.paymentParts??[])],'\n')],['Prazo e entrega',q.deadline],['Entregáveis e revisões',join(q.deliverables,'; ')],['Observações',q.observations]].filter(([,value])=>value.trim())
 if(conditions.length){content.push(section('Condições comerciais e execução'));for(const [label,value] of conditions)content.push({text:[{text:label+': ',bold:true},{text:value}],margin:[0,0,0,4]})}
 content.push({text:terms,italics:v2,margin:[0,24,0,0]})
 return {pageSize:'A4',pageMargins:[51,46.75,51,46.75],defaultStyle:{font:'Arimo',fontSize:9,color:v2?'#000000':'#25282A',lineHeight:1.12},info:{title:filename(q).replace(/\.pdf$/,''),creator:'WHEEKFLOW'},content,footer:()=>({text:join([q.provider.tradeName||q.provider.name,formatPhone(q.provider)||q.provider.email],' • ')+' | Orçamento '+q.number,alignment:'center',fontSize:8.25,margin:[51,5,51,0]})}
}
