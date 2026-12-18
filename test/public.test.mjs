import assert from 'node:assert/strict';
import { test } from 'node:test';
import { runtime } from '../src/app/runtime.mjs';
import { drafts, lookup } from './helpers.mjs';

test('a successful envelope with a malformed lookup result is not accepted',async()=>{
    const app=runtime(drafts,{tools:{lookup_draft:async job=>({ok:true,tool:job.tool,session:job.session,payload:{revision:'3'}})}});
    const result=await app.run(lookup,{time:1});
    assert.equal(result.state,'failed');
    assert.equal(result.reason,'malformed_tool_result');
});
