import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {reviewedNotice,readReviewedNotice} from '../scripts/reviewed-notices.mjs'
const lock=JSON.parse(readFileSync(new URL('../package-lock.json',import.meta.url),'utf8'))
test('avisos complementares vinculados às versões e integridades exatas',async()=>{for(const name of ['brotli','dfa']){const info=lock.packages['node_modules/'+name];const record=reviewedNotice(name,info);assert.ok(record);assert.ok(!reviewedNotice(name,{...info,version:'0.0.0'}));assert.ok(!reviewedNotice(name,{...info,integrity:'alterada'}));const notice=await readReviewedNotice(name,info);assert.ok(notice.includes('Devon Govett')&&notice.includes('Permission is hereby granted'));if(name==='brotli'){assert.ok(notice.includes('Copyright 2013 Google Inc.'));assert.ok(notice.includes('TERMS AND CONDITIONS FOR USE, REPRODUCTION, AND DISTRIBUTION'));assert.ok(notice.includes('2009, 2010, 2013-2016 by the Brotli Authors'))}}})
