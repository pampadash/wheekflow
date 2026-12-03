import test from 'node:test'
import assert from 'node:assert/strict'
import {assertRevision,StorageConflict} from '../src/storage/local.ts'
test('revisão esperada permite primeira gravação ou atualização do mesmo registro',()=>{assert.doesNotThrow(()=>assertRevision(null,null));assert.doesNotThrow(()=>assertRevision('rev-a','rev-a'))})
test('revisões divergentes bloqueiam sobrescrita, inclusive primeira gravação concorrente',()=>{for(const [actual,expected] of [['rev-b','rev-a'],['rev-a',null],[null,'rev-a']] as const)assert.throws(()=>assertRevision(actual,expected),StorageConflict)})
