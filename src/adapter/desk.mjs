export function createDesk(drafts,effects) {
    const find = job => drafts.find(entry=>entry.id===job.args.draftId && entry.session===job.session);
    return {
        async lookup_draft(job) {
            const draft=find(job);
            if (!draft) return {ok:false,code:'missing_draft'};
            return {ok:true,session:job.session,tool:job.tool,payload:{text:draft.text,revision:draft.revision}};
        },
        async publish_draft(job) {
            const draft=find(job);
            if (!draft || draft.revision!==job.args.revision) return {ok:false,code:'draft_revision_changed'};
            const receipt=effects.publish({
                session:job.session,command:job.id,draftId:draft.id,revision:draft.revision,text:draft.text,
            });
            return {ok:true,session:job.session,tool:job.tool,payload:{receipt}};
        },
    };
}
