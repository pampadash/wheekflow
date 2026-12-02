import {useLayoutEffect,useRef} from 'react'
export type Page='inicio'|'precificar'|'orcamentos'|'lixeira'|'modelos'|'guia'|'configuracoes'
export const pages:[Page,string][]=[['inicio','Início'],['precificar','Precificar'],['orcamentos','Orçamentos'],['lixeira','Lixeira'],['modelos','Modelos'],['guia','Guia'],['configuracoes','Configurações']]
export function Navigation({page,theme,onTheme,onNavigate,disabled}:{page:Page;theme:string;onTheme:(v:string)=>void;onNavigate:(p:Page)=>void;disabled:boolean}){
 const strip=useRef<HTMLDivElement>(null),indicator=useRef<HTMLSpanElement>(null),nav=useRef<HTMLElement>(null)
 useLayoutEffect(()=>{const el=strip.current,mark=indicator.current,bar=nav.current;if(!el||!mark||!bar)return
 const update=()=>{const active=el.querySelector<HTMLElement>('[aria-current=page]');if(active){mark.style.width=active.offsetWidth+'px';mark.style.transform='translateX('+active.offsetLeft+'px)';mark.style.opacity='1'}document.documentElement.style.setProperty('--wf-nav-bottom',Math.ceil(bar.getBoundingClientRect().bottom)+'px')}
 update();const observer=typeof ResizeObserver==='function'?new ResizeObserver(update):undefined;observer?.observe(el);observer?.observe(bar);el.querySelectorAll('button').forEach(b=>observer?.observe(b));addEventListener('resize',update)
 const active=el.querySelector<HTMLElement>('[aria-current=page]');if(active)el.scrollTo({left:Math.max(0,active.offsetLeft-(el.clientWidth-active.offsetWidth)/2),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
 return()=>{observer?.disconnect();removeEventListener('resize',update)}
 },[page])
 return <header className="app-nav wf-nav"><nav ref={nav} aria-label="Navegação principal"><button className="brand" disabled={disabled} onClick={()=>onNavigate('inicio')}><img src="/wheekflow.svg" alt=""/>WHEEKFLOW</button><div className="wf-nav-links" ref={strip}><span className="wf-nav-indicator" aria-hidden="true" ref={indicator}/>{pages.map(([id,label])=><button key={id} disabled={disabled} aria-current={page===id?'page':undefined} onClick={()=>onNavigate(id)}>{label}</button>)}</div><label className="wf-theme"><span className="wf-visually-hidden">Tema da interface</span><select value={theme} onChange={e=>onTheme(e.target.value)}><option value="system">Automático</option><option value="light">Claro</option><option value="dark">Escuro</option></select></label></nav></header>
}
