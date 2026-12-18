export function interpretToolResult(tool, result, job) {
    if (!result || result.ok!==true) return { ok:false, code:result?.code ?? 'tool_failed' };
    return { ok:true, payload:result.payload };
}
