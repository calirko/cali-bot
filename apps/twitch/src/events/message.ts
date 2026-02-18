import { logger, Platform } from '@cali-bot/shared';
import type { ChatUserstate, Client } from 'tmi.js';
import { commands } from '../commands';
import type { TwitchEvent } from '../types';

const log = logger(Platform.Twitch);

export function createMessageEvent(client: Client): TwitchEvent {
  return {
    name: 'message',
    async onCall(channel: string, tags: ChatUserstate, text: string, self: boolean) {
      if (self) return;

      const user = tags['display-name'] ?? tags.username ?? 'unknown';
      log.info(`[${channel}] ${user}: ${text}`);

      const trimmed = text.trim();

      for (const cmd of commands) {
        const prefix = cmd.prefix ?? '!';
        const trigger = `${prefix}${cmd.name}`;

        if (trimmed.toLowerCase().startsWith(trigger)) {
          const args = trimmed.slice(trigger.length).trim().split(/\s+/).filter(Boolean);
          try {
            await cmd.onCall(client, channel, tags, args);
          } catch (err) {
            log.error(`Error running command ${trigger}`, err);
          }
          return;
        }
      }
    },
  };
}
