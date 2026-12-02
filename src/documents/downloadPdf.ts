import pdfMake from 'pdfmake/build/pdfmake'
import carlitoRegular from '@fontsource/carlito/files/carlito-latin-400-normal.woff?url'
import carlitoBold from '@fontsource/carlito/files/carlito-latin-700-normal.woff?url'
import carlitoItalic from '@fontsource/carlito/files/carlito-latin-400-italic.woff?url'
import carlitoBoldItalic from '@fontsource/carlito/files/carlito-latin-700-italic.woff?url'
import arimoRegular from '@fontsource/arimo/files/arimo-latin-400-normal.woff?url'
import arimoBold from '@fontsource/arimo/files/arimo-latin-700-normal.woff?url'
import arimoItalic from '@fontsource/arimo/files/arimo-latin-400-italic.woff?url'
import arimoBoldItalic from '@fontsource/arimo/files/arimo-latin-700-italic.woff?url'
import {buildQuotePdf} from './pdfDefinition.ts'
import {filename,type Issued} from '../quotes/model.ts'

const sources={'Carlito-Regular.woff':carlitoRegular,'Carlito-Bold.woff':carlitoBold,'Carlito-Italic.woff':carlitoItalic,'Carlito-BoldItalic.woff':carlitoBoldItalic,'Arimo-Regular.woff':arimoRegular,'Arimo-Bold.woff':arimoBold,'Arimo-Italic.woff':arimoItalic,'Arimo-BoldItalic.woff':arimoBoldItalic}
async function localFont(src:string):Promise<string>{
 const url=new URL(src,location.href)
 if(url.protocol!=='data:'&&url.origin!==location.origin)throw new Error('Fonte externa não permitida.')
 const r=await fetch(url,{credentials:'same-origin',redirect:'error'})
 if(!r.ok)throw new Error('Não foi possível carregar a fonte local.')
 const data=await r.arrayBuffer()
 return btoa(Array.from(new Uint8Array(data),b=>String.fromCharCode(b)).join(''))
}
let fontsReady:Promise<void>|undefined
async function prepareFonts(){if(!fontsReady)fontsReady=(async()=>{
 const vfs=Object.fromEntries(await Promise.all(Object.entries(sources).map(async([name,url])=>[name,await localFont(url)])))
 pdfMake.addVirtualFileSystem(vfs)
 pdfMake.addFonts({Carlito:{normal:'Carlito-Regular.woff',bold:'Carlito-Bold.woff',italics:'Carlito-Italic.woff',bolditalics:'Carlito-BoldItalic.woff'},Arimo:{normal:'Arimo-Regular.woff',bold:'Arimo-Bold.woff',italics:'Arimo-Italic.woff',bolditalics:'Arimo-BoldItalic.woff'}})
 pdfMake.setUrlAccessPolicy(()=>false)
 })().catch(e=>{fontsReady=undefined;throw e});await fontsReady}
export async function downloadQuote(record:Issued){await prepareFonts();await pdfMake.createPdf(buildQuotePdf(record)).download(filename(record.quote))}
