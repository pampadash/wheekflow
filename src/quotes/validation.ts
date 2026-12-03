import type {Party} from './model.ts'

// Validação de sintaxe e dígitos verificadores, não de existência cadastral.
export function cpfValid(s:string):boolean {
  if(!/^\d{11}$/.test(s)||/^(\d)\1{10}$/.test(s))return false
  const digit=(n:number)=>{const sum=Array.from(s.slice(0,n), (c,i)=>Number(c)*(n+1-i)).reduce((a,b)=>a+b,0);const r=sum*10%11;return r===10?0:r}
  return digit(9)===Number(s[9])&&digit(10)===Number(s[10])
}
export function cnpjValid(s:string):boolean {
  if(!/^[A-Z0-9]{12}\d{2}$/.test(s)||/^(\d)\1{13}$/.test(s))return false
  const digit=(n:number)=>{const sum=Array.from(s.slice(0,n),(c,i)=>(c.charCodeAt(0)-48)*(2+(n-1-i)%8)).reduce((a,b)=>a+b,0);const r=sum%11;return r<2?0:11-r}
  return digit(12)===Number(s[12])&&digit(13)===Number(s[13])
}
export const cepValid=(s:string)=>/^\d{8}$/.test(s)
// Códigos Nacionais em uso (MCom, atualização de 27/10/2026).
// https://www.gov.br/mcom/pt-br/noticias/2026/agosto/saiba-a-importancia-da-discagem-direta-a-distancia-ddd
const validDDDs=new Set('11 12 13 14 15 16 17 18 19 21 22 24 27 28 31 32 33 34 35 37 38 41 42 43 44 45 46 47 48 49 51 53 54 55 61 62 63 64 65 66 67 68 69 71 73 74 75 77 79 81 82 83 84 85 86 87 88 89 91 92 93 94 95 96 97 98 99'.split(' '))
export const dddOptions=Array.from(validDDDs)
export const dddValid=(s:string):boolean=>validDDDs.has(s)
// A edição aceita os estados intermediários S e S/; a emissão exige S/N completo.
export function addressNumberEdit(s:string):string|null {
  if(/[^0-9A-Za-z/]/.test(s))return null
  const value=s.toUpperCase()
  return /^(?:\d+[A-Z]?|S(?:\/N?)?)?$/.test(value)?value:null
}
export function addressNumberValid(s:string):boolean {
  const value=addressNumberEdit(s)
  return value!==null&&value!=='S'&&value!=='S/'
}
export function emailValid(s:string):boolean {
  if(s.length>254||/\s/.test(s))return false
  const parts=s.split('@');if(parts.length!==2)return false
  const [local,domain]=parts
  if(local.length>64||!local.split('.').every(part=>/^[A-Za-z0-9!#$%&'*+\/=?^_\x60{|}~-]+$/.test(part)))return false
  const labels=domain.split('.')
  return labels.length>=2&&labels.every(label=>/^[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?$/.test(label))
}
export function numericEdit(s:string):string|null {
  if(!/^\d{0,12}(?:[.,]\d{0,8})?$/.test(s))return null
  return s.replace(',','.')
}
export function digitsEdit(s:string,max:number,punctuation=''):string|null {
  const cleaned=Array.from(s).filter(c=>!punctuation.includes(c)).join('')
  return /^\d*$/.test(cleaned)&&cleaned.length<=max?cleaned:null
}
export function documentEdit(kind:Party['kind'],s:string):string|null {
  if(kind==='PF')return digitsEdit(s,11,'.-')
  const cleaned=s.replace(/[./-]/g,'').toUpperCase()
  return /^[A-Z0-9]{0,12}\d{0,2}$/.test(cleaned)&&cleaned.length<=14?cleaned:null
}
export function formatDocument(p:Party):string {
  const s=documentEdit(p.kind,p.document)
  if(s===null)return p.document
  if(p.kind==='PF'&&/^\d{11}$/.test(s))return s.replace(/^(\d{3})(\d{3})(\d{3})(\d{2})$/,'$1.$2.$3-$4')
  if(p.kind==='PJ'&&/^[A-Z0-9]{12}\d{2}$/.test(s))return s.replace(/^(.{2})(.{3})(.{3})(.{4})(.{2})$/,'$1.$2.$3/$4-$5')
  return p.document
}
export function formatCep(s:string):string {
  const d=digitsEdit(s,8,'-')
  return d!==null&&cepValid(d)?d.slice(0,5)+'-'+d.slice(5):s
}
export function mobileParts(p:Party):{ddd:string;number:string;legacy:string} {
  if(p.phoneDDD!==undefined||p.phoneNumber!==undefined)return {ddd:p.phoneDDD??'',number:p.phoneNumber??'',legacy:p.phone}
  if(!p.phone.trim())return {ddd:'',number:'',legacy:''}
  // Só converter legado inequivocamente compatível com celular brasileiro de nove dígitos.
  const s=p.phone.replace(/[()+\s-]/g,'')
  const m=/^(?:55)?(\d{2})9(\d{8})$/.exec(s)
  return m?{ddd:m[1],number:m[2],legacy:''}:{ddd:'',number:'',legacy:p.phone}
}
export function formatPhone(p:Party):string {
  if(p.phoneDDD===undefined&&p.phoneNumber===undefined)return p.phone
  const {ddd,number,legacy}=mobileParts(p)
  if(/^\d{2}$/.test(ddd)&&/^\d{8}$/.test(number))return '+55 ('+ddd+') 9 '+number.slice(0,4)+'-'+number.slice(4)
  return legacy||''
}
export function partyErrors(p:Party):Record<string,string>{
  const errors:Record<string,string>={}
  const doc=documentEdit(p.kind,p.document)
  if(p.document!==''&&(doc===null||!(p.kind==='PF'?cpfValid(doc):cnpjValid(doc))))errors.document=p.kind==='PF'?'CPF deve ter 11 algarismos e dígitos verificadores válidos.':'CNPJ deve ter 14 caracteres e dígitos verificadores válidos.'
  const cep=digitsEdit(p.cep,8,'-')
  if(p.cep!==''&&(cep===null||!cepValid(cep)))errors.cep='CEP deve ter exatamente 8 algarismos.'
  if(!addressNumberValid(p.number))errors.number='Informe um número, um número com letra (12A) ou S/N.'
  if(p.email!==''&&!emailValid(p.email))errors.email='Informe um e-mail válido, sem espaços.'
  const {ddd,number,legacy}=mobileParts(p)
  if(legacy)errors.phone='Revise ou remova o telefone antigo antes de emitir.'
  if(ddd||number){if(!/^\d{2}$/.test(ddd))errors.ddd='Informe exatamente 2 algarismos.';else if(!dddValid(ddd))errors.ddd='DDD não está entre os códigos em uso no Brasil.';if(!/^\d{8}$/.test(number))errors.phoneNumber='Informe exatamente 8 algarismos finais.'}
  return errors
}
export function normalizedParty(p:Party,label:string):Party {
  const errors=Object.values(partyErrors(p))
  if(errors.length)throw new Error(label+': '+errors.join(' '))
  const {ddd,number}=mobileParts(p)
  return {...p,number:addressNumberEdit(p.number)??p.number,document:documentEdit(p.kind,p.document)??p.document,cep:digitsEdit(p.cep,8,'-')??p.cep,phone:'',phoneDDD:ddd,phoneNumber:number}
}

export const emailDomains=['gmail.com','outlook.com','hotmail.com','live.com','icloud.com','yahoo.com','yahoo.com.br','proton.me','protonmail.com','uol.com.br','bol.com.br','terra.com.br','aol.com','msn.com','me.com','gmx.com']
export function emailLocalEdit(s:string):string|null{return s.length<=64&&/^[A-Za-z0-9.!#$%&'*+\/=?^_\x60{|}~-]*$/.test(s)?s:null}
export function emailDomainEdit(s:string):string|null{return s.length<=253&&/^[A-Za-z0-9.-]*$/.test(s)?s.toLowerCase():null}
export function splitEmail(s:string):{local:string;domain:string}{const i=s.indexOf('@');return i<0?{local:s,domain:''}:{local:s.slice(0,i),domain:s.slice(i+1)}}
