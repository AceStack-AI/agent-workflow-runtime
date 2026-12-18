export function createEffects(previous = []) {
    const effects=structuredClone(previous);
    return {
        publish(item) {
            const receipt='announcement-'+(effects.length+1);
            effects.push({ ...item,receipt });
            return receipt;
        },
        snapshot() { return structuredClone(effects); },
        list(session) {
            return effects.filter(item=>item.session===session).map(row=>({...row}));
        },
    };
}
