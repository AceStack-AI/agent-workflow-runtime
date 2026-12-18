export function executionState(previous, fallback='ready') {
    return previous?.state ?? fallback;
}

export const isTerminal=state=>['complete','cancelled','failed'].includes(state);
