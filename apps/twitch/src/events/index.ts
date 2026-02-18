import type { Client } from 'tmi.js';
import type { TwitchEvent } from '../types';
import { connected } from './connected';
import { createMessageEvent } from './message';

/**
 * All registered event handlers.
 * Add new events here — they are automatically bound to the client in index.ts.
 */
export function createEvents(client: Client): TwitchEvent[] {
  return [connected, createMessageEvent(client)];
}
