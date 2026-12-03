// A cor do favicon segue o navegador/SO, independentemente do tema interno.
(()=>{const root=document.documentElement,mq=matchMedia('(prefers-color-scheme: dark)');try{const saved=localStorage.getItem('wheekflow:theme');root.dataset.theme=['light','dark','system'].includes(saved)?saved:'system';root.dataset.smooth=localStorage.getItem('wheekflow:smooth-scroll')==='yes'?'yes':'no'}catch{}
const update=()=>{const link=document.querySelector('link[rel="icon"]');if(link)link.setAttribute('href',mq.matches?'/favicon-dark.svg':'/favicon-light.svg')};update();mq.addEventListener('change',update)
})();
