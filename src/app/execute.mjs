import { hasApproval } from '../domain/approval.mjs';
import { executionState, isTerminal } from '../domain/state.mjs';
import { toolCatalogue } from '../protocol/catalog.mjs';
import { interpretToolResult } from '../protocol/response.mjs';

export function executor(checkpoints, adapters, trace) {
    return {
        async run(job, { time, approval, afterEffect=()=>{} }) {
            const past=checkpoints.read(job);
            const state=executionState(past);
            if (isTerminal(state)) return past;
            const tool=Object.hasOwn(toolCatalogue,job.tool) ? toolCatalogue[job.tool] : null;
            if (!tool || !tool.input(job.args)) return {state:'failed',reason:'bad_tool_request'};
            if (tool.effect && !hasApproval(job,approval,time)) {
                trace.record(job,'approval_needed','awaiting_approval',time);
                return {state:'awaiting_approval'};
            }
            trace.record(job,'requested',state,time);
            const called=await adapters[job.tool](job);
            const result=interpretToolResult(tool,called,job);
            if (tool.effect&&result.ok) await afterEffect(result);
            const snapshot=result.ok?{state:'complete',result:result.payload}
                :result.code==='temporary_timeout'?{state:'retryable',reason:result.code}:{state:'failed',reason:result.code};
            checkpoints.put(job,snapshot);
            trace.record(job,'completed',snapshot.state,time);
            return snapshot;
        },
        cancel(job, time) {
            const snapshot=checkpoints.read(job);
            if (snapshot && isTerminal(snapshot.state)) return snapshot;
            const cancelled={state:'cancelled'};
            checkpoints.put(job,cancelled);
            trace.record(job,'cancelled','cancelled',time);
            return cancelled;
        },
    };
}
