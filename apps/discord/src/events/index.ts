import type { DiscordEvent } from '../types';
import { interactionCreate } from './interactionCreate';
import { ready } from './ready';

/**
 * All registered event handlers.
 * Add new events here — they are automatically bound to the client.
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const events: DiscordEvent<any>[] = [ready, interactionCreate];
