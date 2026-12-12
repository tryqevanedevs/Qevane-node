import test from 'node:test';import assert from 'node:assert/strict';import {tick} from '../src/worker.js';
const hash='0x'+'a'.repeat(64);const api={block:async n=>({number:n==='latest'?15:n,hash,chainId:1}),archive:async n=>({objectId:'b'.repeat(64),capsule:{payload:{block:{number:n,hash,chainId:1}}}})};
test('only archives lagged heights, checkpoints each success',async()=>{const writes=[];const s=await tick({api,checkpoint:{next:10},confirmations:3,persist:async x=>writes.push(x)});assert.equal(s.next,13);assert.equal(writes.length,3)});
test('fork halts before writing',async()=>{await assert.rejects(tick({api,checkpoint:{next:10,lastHash:'other',chainId:1},persist:async()=>assert.fail()}),/fork/)});
