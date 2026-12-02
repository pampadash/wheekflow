import {useEffect,useRef,useState} from 'react'
import {storyProgress,storyChapter} from './motion.ts'
const chapters=[
 {kicker:'01 / VALOR',title:'Nem todo valor é apenas um número.',text:'Precifique o seu trabalho. Transforme esforço, técnica e tempo em propostas claras.'},
 {kicker:'02 / CRITÉRIO',title:'O tempo tem valor.',text:'Defina sua meta mensal, estime horas e considere a complexidade de cada entrega.'},
 {kicker:'03 / CLAREZA',title:'Cada detalhe conta.',text:'Organize serviços, ajustes e condições comerciais em um orçamento consistente.'},
 {kicker:'04 / ENTREGA',title:'Da criação à proposta.',text:'Revise, emita e baixe seu documento. Seus registros permanecem no navegador.'}
]
export function HomeExperience({onCreate,onHistory,onModels,active,versions}:{onCreate:()=>void;onHistory:()=>void;onModels:()=>void;active:number;versions:number}){
 const ref=useRef<HTMLDivElement>(null),[chapter,setChapter]=useState(0),[reduced,setReduced]=useState(()=>matchMedia('(prefers-reduced-motion: reduce)').matches)
 useEffect(()=>{
  const el=ref.current;if(!el)return
  const mq=matchMedia('(prefers-reduced-motion: reduce)'),compact=matchMedia('(max-width:600px), (max-height:600px)');let frame=0
  const update=()=>{frame=0;if(mq.matches||compact.matches){el.style.setProperty('--wf-progress','0');setChapter(0);return}const b=el.getBoundingClientRect(),p=storyProgress(b.top,b.height,innerHeight);el.style.setProperty('--wf-progress',String(p));setChapter(storyChapter(p))}
  const schedule=()=>{if(!frame)frame=requestAnimationFrame(update)}
  const change=()=>{setReduced(mq.matches);schedule()}
  mq.addEventListener('change',change);compact.addEventListener('change',schedule);addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule,{passive:true});schedule()
  return()=>{mq.removeEventListener('change',change);compact.removeEventListener('change',schedule);removeEventListener('scroll',schedule);removeEventListener('resize',schedule);if(frame)cancelAnimationFrame(frame)}
 },[])
 const c=chapters[chapter]
 return <div className="wf-home"><h1 className="wf-visually-hidden">WHEEKFLOW — Nem todo valor é apenas um número.</h1>
  <div className="wf-story" ref={ref} data-reduced={reduced}>
   <div className="wf-stage">
    <div className="wf-grid" aria-hidden="true"/><div className="wf-orbit" aria-hidden="true"/><div className="wf-orbit wf-orbit-inner" aria-hidden="true"/>
    <div className="wf-mark" aria-hidden="true"><img src="/wheekflow.svg" alt=""/></div>
    <div className="wf-scene" key={chapter}><p className="eyebrow">{c.kicker}</p><h2>{c.title}</h2><p className="wf-lead">{c.text}</p></div>
    <div className="wf-hero-actions"><button className="primary" onClick={onCreate}>Precificar agora <span aria-hidden="true">↗</span></button><button onClick={onHistory}>Meus orçamentos</button></div>
    <div className="wf-hud" aria-hidden="true"><span>WF / 0{chapter+1}</span><div><i/></div><span>{reduced?'MOVIMENTO REDUZIDO':'ROLE PARA EXPLORAR'}</span></div>
   </div>
  </div>
  <div className="wf-home-content"><p className="eyebrow">SEU ESPAÇO DE TRABALHO</p><h2>Valor com critério.</h2><div className="wf-home-cards"><section><p className="eyebrow">01 / HISTÓRICO</p><strong className="wf-stat">{active}/10</strong><p>Orçamentos ativos</p><button onClick={onHistory}>Consultar histórico ↗</button></section><section><p className="eyebrow">02 / REVISÕES</p><strong className="wf-stat">{versions}</strong><p>Versões ativas no navegador</p><button onClick={onCreate}>Continuar rascunho ↗</button></section><section><p className="eyebrow">03 / MODELOS</p><h3>Seu método, sua rotina.</h3><p>Reutilize parâmetros e escopos sem alterar os orçamentos emitidos.</p><button onClick={onModels}>Explorar modelos ↗</button></section></div><p className="wf-local-note">LOCAL-FIRST / Sem conta · Sem banco remoto de orçamentos · PDF gerado no dispositivo</p></div>
 </div>
}
