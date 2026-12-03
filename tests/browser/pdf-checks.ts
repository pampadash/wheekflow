import {emptyProfile,newQuote,blankItem,issue,filename} from '../../src/quotes/model.ts'
import {downloadQuote} from '../../src/documents/downloadPdf.ts'

// A marca de teste é gerada localmente e não representa um prestador real.
function testLogo(){const canvas=document.createElement('canvas');canvas.width=160;canvas.height=160;const ctx=canvas.getContext('2d');if(!ctx)throw new Error('Canvas indisponível');ctx.fillStyle='#18181a';ctx.fillRect(0,0,160,160);ctx.fillStyle='#ffffff';ctx.font='bold 48px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('WF',80,80);return canvas.toDataURL('image/png')}
function fixture(long:boolean){
 const p=emptyProfile(),q=newQuote(p)
 q.number=long?'TESTE-PDF-LONGO':'TESTE-PDF-CURTO'
 q.revision=long?2:1
 q.provider.name='Prestador fictício — teste'
 q.client.name='Cliente fictício — teste'
 q.title='Homologação documental (sem valor comercial)'
 q.scope='Exemplo exclusivamente técnico. Não representa contratação real.'
 q.logo=long?testLogo():''
 q.items=Array.from({length:long?40:1},(_,i)=>({...blankItem(p),name:'Serviço de teste '+String(i+1).padStart(2,'0'),quantity:long?'2':'5',manualPrice:'80',description:long?'Descrição fictícia para conferência de paginação, acentuação e continuidade. Revisão e organização das informações comerciais; entrega de arquivos de exemplo.':''}))
 q.increases=[{id:crypto.randomUUID(),description:'Reajuste de teste',kind:'percent',value:'10'}]
 if(long)q.discounts=[{id:crypto.randomUUID(),description:'Desconto de teste',kind:'percent',value:'5'}]
 q.observations='Documento fictício. Não enviar a clientes.'
 const record=issue(q)
 if(record.totals.total!==(long?'672000':'44000'))throw new Error('Total da fixture divergente')
 return record
}
const result=document.getElementById('result')!
const buttons=Array.from(document.querySelectorAll<HTMLButtonElement>('button'))
async function run(long:boolean){buttons.forEach(b=>b.disabled=true);result.textContent='Gerando PDF local…';try{const record=fixture(long);await downloadQuote(record);result.textContent='Download solicitado: '+filename(record.quote)+'. Abra o arquivo e confira a paginação e os totais.'}catch(e){result.textContent='FALHA: '+String(e)}finally{buttons.forEach(b=>b.disabled=false)}}
document.getElementById('short')!.addEventListener('click',()=>void run(false))
document.getElementById('long')!.addEventListener('click',()=>void run(true))
