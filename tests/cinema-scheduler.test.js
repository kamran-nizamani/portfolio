import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import test from 'node:test';

const source=readFileSync(new URL('../src/components/cinema.js',import.meta.url),'utf8');
const loop=source.slice(source.indexOf('function loop(now)'),source.indexOf('function sync()'));
for(const compact of [true,false]){
 test('cinematic frame loop starts, pauses and resumes on '+(compact?'compact':'full')+' quality',()=>{
  const env={disposed:false,paused:false,lost:false,ready:true,document:{hidden:false},compact,
   previous:0,elapsed:0,slow:0,ratio:1,raf:0,requestAnimationFrame:()=>1,draw:()=>{},resize:()=>{}};
  runInNewContext(loop+';loop(12);',env);
  assert.ok(env.elapsed>0);
  const first=env.elapsed;
  runInNewContext('loop(19)',env);assert.equal(env.elapsed,first);
  runInNewContext('loop(48)',env);assert.ok(env.elapsed>first);
  const second=env.elapsed;
  runInNewContext('paused=true;loop(130)',env);assert.equal(env.elapsed,second);assert.equal(env.raf,0);
  runInNewContext('paused=false;previous=0;loop(205)',env);assert.ok(env.elapsed>second);
  const resumed=env.elapsed;
  runInNewContext('document.hidden=true;loop(300)',env);assert.equal(env.elapsed,resumed);
 });
}
