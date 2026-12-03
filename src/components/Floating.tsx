import {useEffect,useId,useRef,useState,type ReactNode} from 'react'
export function Modal({title,children,onClose}:{title:string;children:ReactNode;onClose:()=>void}){
 const dialog=useRef<HTMLDialogElement>(null),id=useId()
 useEffect(()=>{const el=dialog.current,previous=document.activeElement;if(el&&!el.open)el.showModal();return()=>{if(el?.open)el.close();if(previous instanceof HTMLElement&&previous.isConnected)previous.focus()}},[])
 return <dialog ref={dialog} className="floating-dialog" aria-labelledby={id} onCancel={e=>{e.preventDefault();onClose()}}><h2 id={id}>{title}</h2>{children}</dialog>
}
export type Choice={value:string;label:string}
export function SearchChoice({label,value,options,onChange,error}:{label:string;value:string;options:Choice[];onChange:(v:string)=>void;error?:string}){
 const [open,setOpen]=useState(false),[query,setQuery]=useState(''),id=useId()
 const selected=options.find(o=>o.value===value)
 const filtered=options.filter(o=>(o.label+' '+o.value).toLocaleLowerCase('pt-BR').includes(query.toLocaleLowerCase('pt-BR').trim()))
 return <div className="search-choice"><span id={id} className="field-label">{label}</span><button type="button" className="choice-trigger" aria-label={label+': '+(selected?.label??(value||'Selecionar'))} aria-haspopup="dialog" aria-invalid={!!error} onClick={()=>{setQuery('');setOpen(true)}}>{selected?.label??(value||'Selecionar')} <span aria-hidden="true">⌄</span></button>{error&&<small className="field-error" role="alert">{error}</small>}{open&&<Modal title={label} onClose={()=>setOpen(false)}><label>Pesquisar opções<input autoFocus value={query} onChange={e=>setQuery(e.target.value)} placeholder="Digite para pesquisar"/></label><div className="choice-list">{filtered.map(o=><button key={o.value} type="button" aria-pressed={o.value===value} onClick={()=>{onChange(o.value);setOpen(false)}}>{o.label}</button>)}{!filtered.length&&<p>Nenhuma opção encontrada.</p>}</div><button type="button" onClick={()=>setOpen(false)}>Cancelar</button></Modal>}</div>
}
