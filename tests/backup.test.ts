import test from 'node:test'
import assert from 'node:assert/strict'
import {emptyProfile,newQuote,issue} from '../src/quotes/model.ts'
import {parseBackup} from '../src/storage/backup.ts'
function fixture(){const profile=emptyProfile(),draft=newQuote(profile);draft.number='ORC-2026-0001';draft.provider.name='Prestador fictício';draft.client.name='Cliente fictício';draft.items[0].name='Arte';draft.items[0].manualPrice='80';return {format:'wheekflow',version:1,data:{profile,draft,history:[issue(draft)],templates:[]}}}
test('backup íntegro mantém snapshots e permite rascunho incompleto',()=>{const b=fixture();b.data.draft.items[0].manualPrice='';const restored=parseBackup(JSON.stringify(b));assert.deepEqual(restored,b.data)})
test('backup rejeita versão desconhecida e JSON inválido',()=>{assert.throws(()=>parseBackup('{'));assert.throws(()=>parseBackup(JSON.stringify({...fixture(),version:99})))})
test('backup rejeita totais emitidos adulterados',()=>{const b=fixture();b.data.history[0].totals.total='1';assert.throws(()=>parseBackup(JSON.stringify(b)))})
test('backup rejeita URLs externas, SVG e assinatura de imagem inválida',()=>{for(const logo of ['https://example.com/logo.png','data:image/svg+xml;base64,PHN2Zz4=','data:image/png;base64,YQ==']){const b=fixture();b.data.profile.logo=logo;assert.throws(()=>parseBackup(JSON.stringify(b)))}})
test('backup preserva V1 legado sem parcelas e aceita V2',()=>{const b=fixture();const r=b.data.history[0];r.documentVersion=1;r.quote.items[0].unit='hora';const raw=JSON.parse(JSON.stringify(b));delete raw.data.history[0].quote.paymentParts;const restored=parseBackup(JSON.stringify(raw));assert.equal(restored.history[0].documentVersion,1);assert.equal(restored.history[0].quote.items[0].unit,'hora');assert.deepEqual(restored.history[0].quote.paymentParts,[])})
test('backup rejeita registros duplicados e formato de dados incorreto',()=>{const b=fixture();b.data.history.push(structuredClone(b.data.history[0]));assert.throws(()=>parseBackup(JSON.stringify(b)));assert.throws(()=>parseBackup(JSON.stringify({...fixture(),data:{}})))})
