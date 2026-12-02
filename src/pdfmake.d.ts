/// <reference types="vite/client" />
declare module 'pdfmake/build/pdfmake' {
  type FontFamily={normal:string;bold:string;italics:string;bolditalics:string}
  const pdfMake:{addVirtualFileSystem(vfs:Record<string,string>):void;addFonts(fonts:Record<string,FontFamily>):void;setUrlAccessPolicy(policy:(url:string)=>boolean):void;createPdf(definition:import('./documents/pdfDefinition.ts').QuotePdfDefinition):{download(filename:string):Promise<void>}}
  export default pdfMake
}
