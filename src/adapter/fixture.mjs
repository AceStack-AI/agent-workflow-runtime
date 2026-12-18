export function scriptedTool(response, fallback) {
    let position=0;
    return async job=>{
        const value=response[position++];
        if (!value) return fallback(job);
        if (value==='timeout') return {ok:false,code:'temporary_timeout',session:job.session,tool:job.tool};
        return structuredClone(value);
    };
}
