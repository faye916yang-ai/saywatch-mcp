// Run with node examples/check-ja.mjs. No personal recordings are used.
import {mkdtempSync,mkdirSync,writeFileSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';
import assert from 'node:assert/strict';
const root=mkdtempSync(join(tmpdir(),'saywatch-demo-'));
try {
  mkdirSync(join(root,'recordings'));
  const start='2026-11-01T00:00:00Z';
  const sample={version:1,id:'demo',start,end:'2026-11-01T00:00:20Z',duration:20,language:'ja',marks:[],
    lines:[{time:start,text:'予算は金曜日に確認します。'},{time:'2026-11-01T00:00:10Z',text:'資料は明日配ります。'}]};
  writeFileSync(join(root,'recordings','demo.json'),JSON.stringify(sample));
  const input=['予算 金曜日','予算 資料'].map((query,id)=>JSON.stringify({jsonrpc:'2.0',id:id+1,method:'tools/call',
    params:{name:'search_recordings',arguments:{query,context:0}}})).join('\n')+'\n';
  const result=spawnSync(process.execPath,[fileURLToPath(new URL('../server.mjs',import.meta.url)),'--dir',root],{input,encoding:'utf8'});
  assert.equal(result.status,0,result.stderr);
  const rows=result.stdout.trim().split('\n').map(line=>JSON.parse(line)).sort((a,b)=>a.id-b.id);
  const answers=rows.map(r=>r.result.content[0].text);
  assert.match(answers[0],/予算は金曜日/);
  assert.match(answers[1],/No sentences contain all/);
  console.log(answers.join('\n'));
}finally{rmSync(root,{recursive:true,force:true})}
