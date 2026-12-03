export const routes=['/','/termos/','/privacidade/','/cookies/']
export function siteOrigin(value=''){
 if(!value)return ''
 const u=new URL(value);if(u.protocol!=='https:'||u.username||u.password||u.pathname!=='/'||u.search||u.hash)throw new Error('WHEEKFLOW_SITE_ORIGIN deve ser uma origem HTTPS, sem caminho ou credenciais.')
 return u.origin
}
export function sitemap(origin){return '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+(origin?routes.map(p=>'  <url><loc>'+origin+p+'</loc></url>').join('\n'):'  <!-- A origem pública será configurada antes da publicação. -->')+'\n</urlset>\n'}
export function robots(origin){return 'User-agent: *\nAllow: /\n'+(origin?'\nSitemap: '+origin+'/sitemap.xml\n':'')}
export function canonicalPath(path){const p=path.replace(/index\.html$/,'');return routes.includes(p)?p:'/'}
export function metadata(html,origin,path){
 if(!origin)return html
 const canonical=origin+canonicalPath(path)
 return html.replace(/(<meta (?:property="og:image"|name="twitter:image") content=")(\/[^"]+)"/g,'$1'+origin+'$2"').replace('</head>','<link rel="canonical" href="'+canonical+'"><meta property="og:url" content="'+canonical+'"></head>')
}
