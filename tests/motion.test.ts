import test from 'node:test'
import assert from 'node:assert/strict'
import {storyProgress,storyChapter} from '../src/experience/motion.ts'
test('progresso da abertura é limitado e reversível',()=>{assert.equal(storyProgress(20,3000,1000),0);assert.equal(storyProgress(-1000,3000,1000),.5);assert.equal(storyProgress(-2500,3000,1000),1);assert.equal(storyProgress(-500,3000,1000),.25)})
test('capítulos incluem os quatro estados sem ultrapassar índices',()=>{assert.deepEqual([0,.25,.5,.75,1].map(storyChapter),[0,1,2,3,3]);assert.equal(storyChapter(-1),0)})
