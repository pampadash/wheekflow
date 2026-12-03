export const routes=['/','/termos/','/privacidade/','/cookies/']
export function siteOrigin(value=''){
 if(!value)return ''
 const u=new URL(value);if(u.protocol!=='https:'||u.username||u.password||u.pathname!=='/'||u.search||u.hash)throw new Error('WHEEKFLOW_SITE_ORIGIN deve ser uma origem HTTPS, sem caminho ou credenciais.')
 return u.origin
}
export function sitemap(origin){return '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+(origin?routes.map(p=>'  <url><loc>'+origin+p+'</loc></url>').join('\n'):'  <!-- A origem pública será configurada antes da publicação. -->')+'\n</urlset>\n'}
export function robots(origin){return 'User-agent: *\nAllow: /\n'+(origin?'\nSitemap: '+origin+'/sitemap.xml\n':'')}
export function canonicalPath(path){const p=path.replace(/index\.html$/,'');return routes.includes(p)?p:'/'}

// A versão do pacote é a fonte única de verdade; a origem só existe após confirmação.
export function metadata(html,origin,path,version){
 const canonical=origin?origin+canonicalPath(path):''
 const updated=html.replace(/(<script type="application\/ld\+json">)([\s\S]*?)(<\/script>)/g,(whole,open,body,close)=>{
  const data=JSON.parse(body)
  if(data['@type']!=='WebApplication')return whole
  if(version)data.softwareVersion=version
  if(canonical)data.url=canonical
  return open+JSON.stringify(data).replace(/</g,'\\u003c')+close
 })
 if(!origin)return updated
 return updated.replace(/(<meta (?:property="og:image"|name="twitter:image") content=")(\/[^"]+)"/g,'$1'+origin+'$2"').replace('</head>','<link rel="canonical" href="'+canonical+'"><meta property="og:url" content="'+canonical+'"></head>')
}

// Origem candidata exibida no formulário do provedor; não implica que o site exista.
export const plannedReleaseOrigin='https://wheekflow.statichost.page'
export function isReleaseOrigin(origin){return origin===plannedReleaseOrigin}
