import type { TwitchCommand } from '../types';
import { ping } from './ping';

/**
 * All registered chat commands.
 * Add new commands here — they are automatically dispatched by the message event.
 */
export const commands: TwitchCommand[] = [ping];
