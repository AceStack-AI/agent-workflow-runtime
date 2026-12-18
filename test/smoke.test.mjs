import assert from 'node:assert/strict';
import { test } from 'node:test';
import { runtime } from '../src/app/runtime.mjs';
import { makeApproval } from '../src/domain/approval.mjs';
import { drafts, publish, lookup } from './helpers.mjs';

test('a read-only tool returns a fixture and produces no effects',async()=>{
    const app=runtime(drafts);
    assert.equal((await app.run(lookup,{time:1})).result.revision,3);
    assert.deepEqual(app.effects.list(lookup.session),[]);
});

test('a publication requires valid approval and remains stable after a saved completed attempt',async()=>{
    const app=runtime(drafts);
    assert.equal((await app.run(publish,{time:1})).state,'awaiting_approval');
    const approval=makeApproval(publish,1,5);
    const first=await app.run(publish,{time:2,approval});
    const again=await app.run(publish,{time:3,approval});
    assert.equal(first.state,'complete');
    assert.deepEqual(first,again);
    assert.equal(app.effects.list(publish.session).length,1);
});

test('a cancelled draft remains cancelled',async()=>{
    const app=runtime(drafts);
    app.cancel(publish,1);
    const result=await app.run(publish,{time:2,approval:makeApproval(publish,1,4)});
    assert.equal(result.state,'cancelled');
    assert.deepEqual(app.effects.list(publish.session),[]);
});
