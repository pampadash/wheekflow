import test from 'node:test'
import assert from 'node:assert/strict'
import {storyProgress,storyChapter,heroFrame,approach} from '../src/experience/motion.ts'
test('progresso da abertura é limitado e reversível',()=>{assert.equal(storyProgress(20,3000,1000),0);assert.equal(storyProgress(-1000,3000,1000),.5);assert.equal(storyProgress(-2500,3000,1000),1);assert.equal(storyProgress(-500,3000,1000),.25)})
test('capítulos incluem os quatro estados sem ultrapassar índices',()=>{assert.deepEqual([0,.25,.5,.75,1].map(storyChapter),[0,1,2,3,3]);assert.equal(storyChapter(-1),0)})

test('narrativa V11: quatro atos contínuos e duas voltas completas',()=>{assert.deepEqual([0,.32,.63,.93].map(p=>heroFrame(p).chapter),[0,1,2,3]);assert.equal(heroFrame(0).rotation,0);assert.equal(heroFrame(1).rotation,720);assert.equal(heroFrame(0).opacity[0],1);assert.equal(heroFrame(1).opacity[3],1);assert.equal(heroFrame(1,1).opacity[3],0);for(let i=0;i<=100;i++)assert.ok(heroFrame(i/100).opacity.every(a=>a>=0&&a<=1))})
test('progresso e suavização funcionam em janela baixa e no sentido inverso',()=>{for(const height of [400,500,600,719,900]){const total=height*4.85;assert.ok(Math.abs(storyProgress(-(total-height)*.6,total,height)-.6)<1e-9)}assert.ok(approach(.8,.2,16)<.8);assert.ok(approach(.2,.8,16)>.2);assert.equal(approach(.9999,1,16),1)})
