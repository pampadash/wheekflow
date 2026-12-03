import {readFile} from 'node:fs/promises'
const records=JSON.parse(await readFile(new URL('../third-party/sources.json',import.meta.url),'utf8'))
// Só aceita a revisão e o artefato conhecidos; uma atualização exige nova conferência.
export function reviewedNotice(name,info){const record=records[name+'@'+info.version];return record&&info.license==='MIT'&&record.integrity===info.integrity?record:undefined}
export async function readReviewedNotice(name,info){const record=reviewedNotice(name,info);return record?readFile(new URL('../third-party/'+record.file,import.meta.url),'utf8'):undefined}
