export const clamp=(n:number)=>Math.max(0,Math.min(1,n))
export function storyProgress(top:number,height:number,viewport:number){return clamp(-top/Math.max(1,height-viewport))}
export function storyChapter(p:number){return Math.min(3,Math.floor(clamp(p)*4))}
