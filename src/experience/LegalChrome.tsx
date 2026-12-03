import {useEffect,useLayoutEffect,useState} from 'react'
import {createRoot} from 'react-dom/client'
import {Navigation} from './Navigation.tsx'
import {Footer} from './Brand.tsx'
import {legalPath,legalRoutes,pageHref} from './routes.ts'
import {scrollPreference,useScrollPreference} from './presentation.ts'
import './fonts.ts'
import '../style.css'
import '../workspace.css'
import './experience.css'
import './chrome.css'
import './legal.css'

function LegalChrome(){
 const [theme,setTheme]=useState(()=>{try{const t=localStorage.getItem('wheekflow:theme');return t&&['system','light','dark'].includes(t)?t:'system'}catch{return 'system'}}),[smooth,setSmooth]=useState(scrollPreference)
 useScrollPreference(smooth,true)
 useLayoutEffect(()=>{document.documentElement.dataset.legalEnhanced='true';return()=>{delete document.documentElement.dataset.legalEnhanced}},[])
 useEffect(()=>{document.documentElement.dataset.theme=theme;try{localStorage.setItem('wheekflow:theme',theme)}catch{}},[theme])
 useEffect(()=>{
  let pending:AbortController|undefined,motion:Animation|undefined
  const syncNav=(path:string)=>{const nav=document.querySelector<HTMLElement>('.legal-doc-nav');if(!nav)return;nav.dataset.active=String(legalRoutes.indexOf(path as typeof legalRoutes[number]));document.querySelectorAll<HTMLAnchorElement>('a[data-legal-route]').forEach(a=>{if(legalPath(new URL(a.href).pathname)===path)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')})}
  syncNav(legalPath(location.pathname)??'/termos/')
  async function openDocument(url:URL,push:boolean){
   pending?.abort();motion?.cancel();const controller=new AbortController();pending=controller
   try{
    const response=await fetch(url,{signal:controller.signal});if(!response.ok||new URL(response.url).origin!==location.origin)throw Error('Documento indisponível')
    const next=new DOMParser().parseFromString(await response.text(),'text/html'),incoming=next.querySelector<HTMLElement>('#conteudo'),current=document.querySelector<HTMLElement>('#conteudo'),path=legalPath(url.pathname)
    if(!incoming||!current||!path)throw Error('Estrutura inválida')
    if(controller.signal.aborted)return
    current.replaceChildren(...Array.from(incoming.childNodes).map(n=>document.importNode(n,true)));document.title=next.title
    for(const selector of ['link[rel="canonical"]','meta[name="description"]','meta[property="og:url"]','meta[property="og:title"]','meta[property="og:description"]','meta[name="twitter:title"]','meta[name="twitter:description"]']){
     const attr=selector.startsWith('link')?'href':'content',value=next.querySelector(selector)?.getAttribute(attr);if(value)document.querySelector(selector)?.setAttribute(attr,value)
    }
    if(push)history.pushState(null,'',path);syncNav(path);window.scrollTo({top:0,behavior:'instant'});current.querySelector<HTMLElement>('h1')?.focus({preventScroll:true})
    if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&typeof current.animate==='function')motion=current.animate([{translate:'0 10px'},{translate:'0 0'}],{duration:320,easing:'cubic-bezier(.22,.78,.22,1)'})
   }catch{if(!controller.signal.aborted)location.assign(url.href)}
  }
  const click=(event:MouseEvent)=>{if(event.defaultPrevented||event.button!==0||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey||!(event.target instanceof Element))return;const link=event.target.closest<HTMLAnchorElement>('a[data-legal-route]');if(!link||link.target||link.hasAttribute('download'))return;const url=new URL(link.href),path=legalPath(url.pathname);if(url.origin!==location.origin||!path)return;event.preventDefault();if(path===legalPath(location.pathname)){pending?.abort();return}void openDocument(url,true)}
  const pop=()=>{if(legalPath(location.pathname))void openDocument(new URL(location.href),false);else location.reload()}
  document.addEventListener('click',click);window.addEventListener('popstate',pop)
  return()=>{pending?.abort();motion?.cancel();document.removeEventListener('click',click);window.removeEventListener('popstate',pop)}
 },[])
 return <Navigation page={null} theme={theme} onTheme={setTheme} disabled={false} smooth={smooth} onSmooth={()=>setSmooth(v=>!v)} onNavigate={page=>location.assign(pageHref(page))}/>
}
const header=document.getElementById('wf-legal-root'),footer=document.getElementById('wf-legal-footer-root')
if(header&&footer){createRoot(header).render(<LegalChrome/>);createRoot(footer).render(<Footer legal/>)}
