import { createHash } from 'node:crypto';

export function fingerprint(job) {
    return createHash('sha256').update(JSON.stringify([job.session,job.id,job.tool,job.args])).digest('hex');
}

export function makeApproval(job, time, ttl) {
    return { commandHash:fingerprint(job), session:job.session, expiresAt:time+ttl };
}

export function hasApproval(job, approval, time) {
    return approval?.session===job.session && approval.expiresAt>time && approval.commandHash===fingerprint(job);
}
