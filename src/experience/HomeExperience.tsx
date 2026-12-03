import {useEffect,useRef,useState} from 'react'
import {storyProgress,heroFrame,approach,clamp} from './motion.ts'
const chapters=[
 {kicker:'WHEEKFLOW / VALOR COM CRITÉRIO',title:'Nem todo valor é apenas um número.',text:'Transforme esforço, técnica e tempo em propostas claras.'},
 {kicker:'01 / O TEMPO',title:'O tempo tem valor.',text:'Da meta mensal às horas de trabalho, cada estimativa tem seu lugar.'},
 {kicker:'02 / A PRECISÃO',title:'Cada detalhe compõe o valor.',text:'Complexidade, urgência, serviços e ajustes: uma proposta construída com critério.'},
 {kicker:'03 / AÇÃO',title:'Precifique. Revise. Entregue.',text:'Organize seus orçamentos, revise versões e gere o PDF no seu dispositivo.'}
]
function sessionMotion(){try{return sessionStorage.getItem('wheekflow:full-motion-consent')==='yes'}catch{return false}}
export function HomeExperience({onCreate,onHistory,onModels,active,versions}:{onCreate:()=>void;onHistory:()=>void;onModels:()=>void;active:number;versions:number}){
 const ref=useRef<HTMLDivElement>(null),stage=useRef<HTMLDivElement>(null),bridge=useRef<HTMLDivElement>(null)
 const [systemReduced,setSystemReduced]=useState(()=>matchMedia('(prefers-reduced-motion: reduce)').matches),[optIn,setOptIn]=useState(sessionMotion)
 const reduced=systemReduced&&!optIn
 useEffect(()=>{const mq=matchMedia('(prefers-reduced-motion: reduce)'),change=()=>setSystemReduced(mq.matches);mq.addEventListener('change',change);return()=>mq.removeEventListener('change',change)},[])
 useEffect(()=>{
  const el=ref.current,viewport=stage.current;if(!el||!viewport)return
  const layers=Array.from(el.querySelectorAll<HTMLElement>('[data-wf-chapter]'))
  const pointer=matchMedia('(hover:hover) and (pointer:fine) and (min-width:960px)')
  let pending=0,pointerFrame=0,displayed=0,target=0,departure=0,lastTime=0,lastChapter=-1,px=0,py=0
  const apply=(p:number)=>{
   const f=heroFrame(p,departure),s=el.style
   const values:Record<string,number>={progress:f.p,'mark-side':f.side,'mark-down':f.down,'mark-scale':f.scale,'mark-rotation':f.rotation,'mark-tilt':f.tilt,'mark-depth':f.depth,'stage-exit':f.exit,'frame-alpha':f.frame,'chart-draw':f.draw}
   f.opacity.forEach((a,i)=>{values['alpha-'+i]=a;values['y-'+i]=f.y[i];values['blur-'+i]=4*(1-a)})
   Object.entries(values).forEach(([k,v])=>s.setProperty('--wf-'+k,v.toFixed(4)))
   if(lastChapter!==f.chapter){layers.forEach((layer,i)=>{layer.inert=i!==f.chapter;layer.setAttribute('aria-hidden',String(i!==f.chapter))});el.dataset.chapter=String(f.chapter+1);lastChapter=f.chapter}
  }
  const tick=(now:number)=>{pending=0;displayed=approach(displayed,target,now-lastTime);lastTime=now;apply(displayed);if(displayed!==target)pending=requestAnimationFrame(tick);else el.dataset.animating='false'}
  const schedule=()=>{if(reduced)return;const b=el.getBoundingClientRect(),h=viewport.getBoundingClientRect().height;target=storyProgress(b.top, b.height,h);departure=clamp((h-b.bottom)/Math.max(1,h));el.dataset.animating='true';if(!pending){lastTime=performance.now();pending=requestAnimationFrame(tick)}}
  const onPointer=(e:PointerEvent)=>{if(reduced||!pointer.matches)return;px=(e.clientX/Math.max(1,innerWidth)-.5)*26;py=(e.clientY/Math.max(1,innerHeight)-.5)*18;if(!pointerFrame)pointerFrame=requestAnimationFrame(()=>{pointerFrame=0;el.style.setProperty('--wf-pointer-x',px+'px');el.style.setProperty('--wf-pointer-y',py+'px')})}
  el.style.setProperty('--wf-pointer-x','0px');el.style.setProperty('--wf-pointer-y','0px')
  apply(0);el.dataset.animating='false';if(!reduced)schedule()
  addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule,{passive:true});addEventListener('pointermove',onPointer,{passive:true})
  const observer=typeof ResizeObserver==='function'?new ResizeObserver(schedule):undefined;observer?.observe(viewport)
  return()=>{removeEventListener('scroll',schedule);removeEventListener('resize',schedule);removeEventListener('pointermove',onPointer);observer?.disconnect();if(pending)cancelAnimationFrame(pending);if(pointerFrame)cancelAnimationFrame(pointerFrame)}
 },[reduced])
 const toggleMotion=()=>{const next=!optIn;try{if(next)sessionStorage.setItem('wheekflow:full-motion-consent','yes');else sessionStorage.removeItem('wheekflow:full-motion-consent')}catch{}setOptIn(next)}
 const skip=()=>bridge.current?.scrollIntoView({behavior:'instant',block:'start'})
 const nextScene=()=>{const el=ref.current,h=stage.current?.getBoundingClientRect().height;if(!el||!h)return;if(reduced){skip();return}const b=el.getBoundingClientRect(),travel=Math.max(1,b.height-h),p=storyProgress(b.top,b.height,h);const next=[.31,.60,.91,1].find(x=>x>p+.025);if(next===undefined){skip();return}window.scrollTo({top:window.scrollY+b.top+travel*next,behavior:'smooth'})}
 return <div className="wf-home">
 <div className="wf-story" ref={ref} data-reduced={reduced} data-chapter="1" role="group" aria-label="Experiência de abertura WHEEKFLOW">
  <div className="wf-stage" ref={stage}>
   <div className="wf-environment" aria-hidden="true"><div className="wf-glow"/><div className="wf-grid"/><div className="wf-fog wf-fog-far"/><div className="wf-fog wf-fog-near"/><div className="wf-frame"><span>WF / 01</span><span>PRECIFICAÇÃO · ORÇAMENTOS</span></div></div>
   <div className="wf-visual" aria-hidden="true">
    <div className="wf-mark-position"><div className="wf-mark-arrival"><div className="wf-mark-turn">{Array.from({length:9},(_,i)=><img key={i} className="wf-mark-slice" src="/wheekflow.svg" alt="" width="378" height="373" style={{transform:`translateZ(${i*2.25-9}px)`}}/>)}<img className="wf-mark-front" src="/wheekflow.svg" alt="" width="378" height="373" style={{transform:"translateZ(11px)"}}/><img className="wf-mark-back" src="/wheekflow.svg" alt="" width="378" height="373" style={{transform:"rotateY(180deg) translateZ(11px)"}}/></div></div></div>
    <div className="wf-rail wf-rail-time"><span className="wf-rail-caption">TEMPO / CRITÉRIO / SEQUÊNCIA</span>{['Meta mensal','Horas faturáveis','Horas por serviço','Preço-base'].map((label,i)=><div className="wf-track" key={label}><i>0{i+1}</i><b/><span>{label}</span><em>0{i+1} / 04</em></div>)}</div>
    <div className="wf-rail wf-rail-value"><span className="wf-rail-caption">COMPOSIÇÃO / PRECISÃO</span><svg viewBox="0 0 480 150" aria-hidden="true"><path className="wf-chart-base" d="M8 132H472 M8 90H472 M8 48H472"/><path className="wf-chart-fill" d="M8 132H100V105H190V75H280V46H365V22H472V132Z"/><path className="wf-chart-line" pathLength="1" d="M8 132H100V105H190V75H280V46H365V22H472"/></svg><div className="wf-rail-labels"><span>Base</span><span>Complexidade</span><span>Urgência</span><span>Extras</span></div></div>
    <div className="wf-rail wf-rail-action"><span className="wf-rail-caption">DO CRITÉRIO À PROPOSTA</span><div className="wf-workflow">{['Precificar','Revisar','Emitir PDF'].map((label,i)=><span key={label}><i>0{i+1}</i>{label}</span>)}</div></div>
   </div>
   <div className="wf-editorial" aria-hidden="true"><span>01 — VALOR DO TRABALHO</span><span>02 — CLAREZA COMERCIAL</span></div>
   <div className="wf-chapters">{chapters.map((c,i)=><div className={'wf-chapter wf-chapter-'+i} key={c.kicker} data-wf-chapter={i} inert={i!==0} aria-hidden={i!==0}><span className="wf-kicker">{c.kicker}</span>{i===0?<h1>{c.title}</h1>:<h2>{c.title}</h2>}<p>{c.text}</p>{i===0&&<div className="wf-hero-actions"><button className="primary" onClick={onCreate}>Precificar agora <span aria-hidden="true">↗</span></button><button onClick={onHistory}>Meus orçamentos</button></div>}{i===3&&<div className="wf-hero-actions"><button className="primary" onClick={onModels}>Explorar modelos ↗</button></div>}</div>)}</div>
   <div className="wf-stage-footer"><button onClick={nextScene}>{reduced?'Ir ao espaço de trabalho':'Explorar a experiência ↓'}</button><div className="wf-steps" aria-hidden="true"><span>01</span><i><b/></i><span>04</span></div><button onClick={skip}>Ir ao espaço de trabalho</button></div>
   {(systemReduced||optIn)&&<button className="wf-motion-choice" onClick={toggleMotion} aria-pressed={optIn}>{optIn?'Desativar efeitos extras':'Ativar animações nesta sessão'}</button>}
  </div>
 </div>
 <div className="wf-bridge" ref={bridge}><span className="wf-kicker">SEU ESPAÇO DE TRABALHO</span><h2>Do valor à proposta.</h2><p>Seus orçamentos, modelos e revisões em um só lugar.</p></div>
  <div className="wf-home-content"><p className="eyebrow">SEU ESPAÇO DE TRABALHO</p><h2>Valor com critério.</h2><div className="wf-home-cards"><section><p className="eyebrow">01 / HISTÓRICO</p><strong className="wf-stat">{active}/10</strong><p>Orçamentos ativos</p><button onClick={onHistory}>Consultar histórico ↗</button></section><section><p className="eyebrow">02 / REVISÕES</p><strong className="wf-stat">{versions}</strong><p>Versões ativas no navegador</p><button onClick={onCreate}>Continuar rascunho ↗</button></section><section><p className="eyebrow">03 / MODELOS</p><h3>Seu método, sua rotina.</h3><p>Reutilize parâmetros e escopos sem alterar os orçamentos emitidos.</p><button onClick={onModels}>Explorar modelos ↗</button></section></div><p className="wf-local-note">LOCAL-FIRST / Sem conta · Sem banco remoto de orçamentos · PDF gerado no dispositivo</p></div>

 </div>
}
