import type { BotCommand, BotEventHandler } from '@cali-bot/shared';
import type { ChatUserstate, Client } from 'tmi.js';

/**
 * A fully-typed Twitch chat command (triggered by `!name`).
 * Extend this interface when adding new commands.
 */
export interface TwitchCommand extends BotCommand {
  /** The prefix character used to trigger this command. Defaults to `!`. */
  prefix?: string;
  /** Runs when a chatter invokes this command. */
  onCall: (
    client: Client,
    channel: string,
    tags: ChatUserstate,
    args: string[],
  ) => Promise<void> | void;
}

/**
 * A fully-typed Twitch event handler.
 */
export interface TwitchEvent extends BotEventHandler {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  onCall: (...args: any[]) => Promise<void> | void;
}
