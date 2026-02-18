import type { DiscordCommand } from '../types';
import { ping } from './ping';

/**
 * All registered slash commands.
 * Add new commands here — they are automatically registered and dispatched.
 */
export const commands: DiscordCommand[] = [ping];
