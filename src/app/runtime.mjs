import { createTrace } from './trace.mjs';
import { executor } from './execute.mjs';
import { createDesk } from '../adapter/desk.mjs';
import { createEffects } from '../storage/effects.mjs';
import { createCheckpoints } from '../storage/checkpoints.mjs';

export function runtime(drafts, options={}) {
    const checkpoints=options.checkpoints??createCheckpoints();
    const effects=options.effects??createEffects();
    const trace=options.trace??createTrace();
    const adapters={...createDesk(drafts,effects),...options.tools};
    return { checkpoints,effects,trace,...executor(checkpoints,adapters,trace) };
}
