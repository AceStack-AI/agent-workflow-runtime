export function createTrace() {
    const transitions=[];
    return {
        record(job, event, state, time) {
            transitions.push({jobId:job.id,session:job.session,event,state,time});
        },
        read(session) { return transitions.filter(entry=>entry.session===session).map(row=>({...row})); },
    };
}
