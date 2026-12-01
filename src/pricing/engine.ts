/** Decimal exato por frações BigInt; entradas decimais textuais, sem ponto flutuante monetário. */
type Rational = { n: bigint; d: bigint }
function decimal(value: string): Rational {
  if (typeof value !== 'string' || !/^\d{1,12}(?:\.\d{1,8})?$/.test(value)) throw new RangeError('Valor decimal inválido')
  const [whole, fraction = ''] = value.split('.')
  return { n: BigInt(whole + fraction), d: 10n ** BigInt(fraction.length) }
}
const mul = (a: Rational, b: Rational): Rational => ({ n: a.n * b.n, d: a.d * b.d })
const div = (a: Rational, b: Rational): Rational => { if (b.n === 0n) throw new RangeError('Divisor deve ser positivo'); return {n:a.n*b.d,d:a.d*b.n} }
const add = (a: Rational, b: Rational): Rational => ({ n:a.n*b.d+b.n*a.d,d:a.d*b.d })
const zero = decimal('0')
const cents = (a: Rational): bigint => (2n*a.n*100n+a.d)/(2n*a.d)
const fromCents = (n: bigint): Rational => ({n,d:100n})
export type Extra = { kind:'fixed'|'percent'; value:string; quantity?:string }
function positive(value:string):Rational { const x=decimal(value); if(x.n===0n) throw new RangeError('Valor deve ser positivo');return x }
function adjustment(base: Rational, extra: Extra): Rational {
  const v=decimal(extra.value); const q=positive(extra.quantity??'1')
  if(extra.kind==='fixed') return mul(v,q)
  if(extra.kind==='percent') return mul(mul(base,div(v,decimal('100'))),q)
  throw new RangeError('Tipo de ajuste inválido')
}
export type Urgency = 'normal'|'72h'|'48h'|'24h'|'same-day'
const urgencyFactors:Record<Urgency,string> = {normal:'1','72h':'1.2','48h':'1.3','24h':'1.5','same-day':'2'}
export function complexityFactor(scores: readonly number[]): string {
  if(scores.length!==5||scores.some(s=>!Number.isInteger(s)||s<1||s>3)) throw new RangeError('São necessários cinco critérios de 1 a 3')
  const sum=scores.reduce((a,b)=>a+b,0);return sum<=7?'1':sum<=11?'1.5':'2'
}
export function classifyUrgency(hours:number,sameDay:boolean):Urgency {
  if(!Number.isFinite(hours)||hours<=0) throw new RangeError('Prazo inválido')
  if(sameDay&&hours>=24) throw new RangeError('Prazo incompatível com mesmo dia')
  return sameDay?'same-day':hours<=24?'24h':hours<=48?'48h':hours<=72?'72h':'normal'
}
export interface PricingInput { monthlyTarget:string; billableHours:string; hoursPerUnit:string; scores:readonly number[]; urgency:Urgency; extras:readonly Extra[] }
export function calculateUnit(input:PricingInput) {
  const hourly=div(positive(input.monthlyTarget),positive(input.billableHours))
  const base=mul(hourly,positive(input.hoursPerUnit))
  const complex=mul(base,decimal(complexityFactor(input.scores)))
  if(!Object.hasOwn(urgencyFactors,input.urgency)) throw new RangeError('Urgência inválida')
  const subtotal=mul(complex,decimal(urgencyFactors[input.urgency]))
  const extras=input.extras.reduce((s,e)=>add(s,adjustment(subtotal,e)),zero)
  const total=cents(add(subtotal,extras))
  // As diferenças de parcelas arredondadas garantem reconciliação visual.
  return {hourlyCents:cents(hourly),baseCents:cents(base),complexityCents:cents(complex)-cents(base),urgencyCents:cents(subtotal)-cents(complex),extrasCents:total-cents(subtotal),unitCents:total}
}
export type QuoteItem = {quantity:string; unitCents:bigint}
export function calculateQuote(items:readonly QuoteItem[], increases:readonly Extra[]=[], fees:readonly Extra[]=[], discounts:readonly Extra[]=[]) {
  if(!items.length) throw new RangeError('Adicione pelo menos um item')
  const totals=items.map(i=>{if(i.unitCents<0n)throw new RangeError('Preço negativo');return cents(mul(fromCents(i.unitCents),positive(i.quantity)))})
  const subtotal=totals.reduce((a,b)=>a+b,0n);const base=fromCents(subtotal)
  // Arredondamento por ajuste, para corresponder ao valor efetivamente exibido.
  const sum=(xs:readonly Extra[])=>xs.reduce((a,e)=>a+cents(adjustment(base,e)),0n)
  const increase=sum(increases),fee=sum(fees),discount=sum(discounts),total=subtotal+increase+fee-discount
  if(total<0n) throw new RangeError('Total não pode ser negativo')
  return {itemTotals:totals,subtotalCents:subtotal,increaseCents:increase,feeCents:fee,discountCents:discount,totalCents:total}
}
export const manualUnitCents=(value:string)=>cents(decimal(value))
export function formatBRL(value:bigint):string { const negative=value<0n;const v=negative?-value:value;return `${negative?'− ':''}R$ ${(v/100n).toLocaleString('pt-BR')},${String(v%100n).padStart(2,'0')}` }
