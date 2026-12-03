import test from 'node:test'
import assert from 'node:assert/strict'
import type {Party} from '../src/quotes/model.ts'
import {addressNumberEdit,addressNumberValid,dddValid,partyErrors,normalizedParty,formatPhone} from '../src/quotes/validation.ts'

const party=():Party=>({kind:'PF',name:'Pessoa fictícia',tradeName:'',representative:'',document:'',email:'',phone:'',phoneDDD:'',phoneNumber:'',street:'',number:'',complement:'',district:'',cep:'',city:'',state:'',country:''})
test('DDD: todos os 67 códigos oficiais e rejeição dos demais códigos de dois dígitos',()=>{
 const groups=['11 12 13 14 15 16 17 18 19','21 22 24 27 28','31 32 33 34 35 37 38','41 42 43 44 45 46 47 48 49','51 53 54 55','61 62 63 64 65 66 67 68 69','71 73 74 75 77 79','81 82 83 84 85 86 87 88 89','91 92 93 94 95 96 97 98 99']
 const expected=new Set(groups.flatMap(g=>g.split(' ')));assert.equal(expected.size,67)
 for(let i=0;i<100;i++){const code=String(i).padStart(2,'0');assert.equal(dddValid(code),expected.has(code),code)}
 for(const code of ['','9','091','9a','91 ',' 91','91\n'])assert.equal(dddValid(code),false)
})
test('número do endereço aceita dígitos, sufixo e S/N; rejeita texto arbitrário',()=>{
 for(const s of ['','0','12','0012','1234567890','12A','S/N']){assert.equal(addressNumberEdit(s),s);assert.ok(addressNumberValid(s))}
 assert.equal(addressNumberEdit('12a'),'12A');assert.equal(addressNumberEdit('s/n'),'S/N')
 for(const s of ['S','S/']){assert.equal(addressNumberEdit(s),s);assert.ok(!addressNumberValid(s))}
 for(const s of ['abcde','A12','12AB','1.2','1,2','1-2','12 ',' 12','12\n','-1','+1','S/X']){assert.equal(addressNumberEdit(s),null);assert.ok(!addressNumberValid(s))}
})
test('validação de emissão para PF e PJ preserva campos opcionais',()=>{
 for(const kind of ['PF','PJ'] as const){const p={...party(),kind};assert.deepEqual(partyErrors(p),{});assert.deepEqual(partyErrors({...p,number:'12A'}),{});assert.equal(normalizedParty({...p,number:'s/n'},'Parte').number,'S/N');assert.equal(normalizedParty({...p,number:'12a'},'Parte').number,'12A');assert.throws(()=>normalizedParty({...p,number:'S/'},'Parte'));assert.throws(()=>normalizedParty({...p,number:'abcde'},'Parte'));assert.equal(normalizedParty({...p,number:'0012'},'Parte').number,'0012');assert.ok(partyErrors({...p,phoneDDD:'23',phoneNumber:'12345678'}).ddd);assert.ok(partyErrors({...p,phoneDDD:'9',phoneNumber:'12345678'}).ddd);assert.ok(partyErrors({...p,phoneDDD:'91'}).phoneNumber);assert.throws(()=>normalizedParty({...p,phoneDDD:'00',phoneNumber:'12345678'},'Parte'));assert.equal(formatPhone(normalizedParty({...p,phoneDDD:'91',phoneNumber:'12345678'},'Parte')),'+55 (91) 9 1234-5678')}
})
test('DDD não é inferido da localidade e a formatação histórica não é modificada',()=>{
 const p={...party(),city:'Cidade fictícia',state:'SP',country:'Brasil',phoneDDD:'91',phoneNumber:'12345678'}
 assert.deepEqual(partyErrors(p),{});assert.equal(normalizedParty(p,'Parte').state,'SP')
 const legacy={...p,phoneDDD:'00'};assert.equal(formatPhone(legacy),'+55 (00) 9 1234-5678');assert.ok(partyErrors(legacy).ddd)
})
