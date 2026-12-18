export const toolCatalogue = Object.freeze({
    lookup_draft: {
        effect:false,
        input:value=>typeof value?.draftId==='string' && value.draftId.trim().length>0,
        output:value=>typeof value?.text==='string' && typeof value?.revision==='number',
    },
    publish_draft: {
        effect:true,
        input:value=>typeof value?.draftId==='string' && Number.isInteger(value.revision),
        output:value=>typeof value?.receipt==='string' && value.receipt.length>0,
    },
});
