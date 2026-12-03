export const pages=[['inicio','Início'],['precificar','Precificar'],['orcamentos','Orçamentos'],['lixeira','Lixeira'],['modelos','Modelos'],['guia','Guia'],['configuracoes','Configurações']] as const
export type Page=typeof pages[number][0]
export function initialPage(search:string):Page{const value=new URLSearchParams(search).get('pagina');return pages.find(([id])=>id===value)?.[0]??'inicio'}
export function pageHref(page:Page){return page==='inicio'?'/':'/?pagina='+page}
export const legalRoutes=['/termos/','/privacidade/','/cookies/'] as const
export function legalPath(path:string){const p=path.replace(/\/index\.html$/,'/').replace(/\/$/,'')+'/';return legalRoutes.find(r=>r===p)}
export function supportsNativeRoute(ua:string,available:boolean){return available&&!(/AppleWebKit/i.test(ua)&&!/(Chrome|Chromium|Edg|OPR)\//i.test(ua))}
