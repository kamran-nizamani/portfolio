import test from 'node:test';
import assert from 'node:assert/strict';
import { createCloth } from '../src/components/cloth.js';
import { readFileSync } from 'node:fs';

test('shoulder seams are pinned while the trailing cloth responds to a gust',()=>{
 const cloth=createCloth(20,18);
 let max=0;
 for(let frame=0;frame<240;frame++){
   cloth.step(frame/60);
   for(let i=0;i<cloth.weight.length;i++){
     const k=i*3;
     const d=Math.hypot(...[0,1,2].map(a=>cloth.pos[k+a]-cloth.rest[k+a]));
     assert.ok(Number.isFinite(d)&&d<26);
     if(!cloth.weight[i])assert.equal(d,0);
     else max=Math.max(max,d);
   }
 }
 assert.ok(max>4);
});
test('both adaptive cloth resolutions keep valid indexed topology',()=>{
 for(const [w,h] of [[20,18],[32,26]]){
  const {faces,pos}=createCloth(w,h);
  assert.equal(faces.length,w*h*6);
  assert.ok(faces.every(i=>i>=0&&i<pos.length/3));
 }
});
test('all routes share the renderer, motion control and still fallback',()=>{
 const ambient=readFileSync(new URL('../src/components/AmbientGlass.jsx',import.meta.url),'utf8');
 assert.match(ambient,/import\('\.\/cinema'\)/);
 assert.doesNotMatch(ambient,/hero3d|<canvas[^>]*key=/);
 assert.match(ambient,/data-scene=/);
 assert.match(ambient,/sceneRef\.current\?\.reframe/);
 assert.match(ambient,/horizon-still/);
 assert.equal(ambient.match(/<canvas/g).length,1);
});
