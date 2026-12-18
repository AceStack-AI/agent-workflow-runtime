import fixture from '../fixtures/desk.json' with { type:'json' };
import { runtime } from './app/runtime.mjs';
import { makeApproval } from './domain/approval.mjs';

const app=runtime(fixture.drafts);
const first=await app.run(fixture.job,{time:1});
const done=await app.run(fixture.job,{time:2,approval:makeApproval(fixture.job,2,3)});
console.log(JSON.stringify({first,done,effects:app.effects.list(fixture.job.session),trace:app.trace.read(fixture.job.session)},null,2));
