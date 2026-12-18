const key = (session,id) => JSON.stringify([session,id]);

export function createCheckpoints(previous = []) {
    const states=new Map(structuredClone(previous));
    return {
        snapshot() { return structuredClone([...states]); },
        put(job, snapshot) { states.set(key(job.session,job.id),structuredClone(snapshot)); },
        read(job) {
            const value=states.get(key(job.session,job.id));
            return value ? structuredClone(value) : null;
        },
    };
}
