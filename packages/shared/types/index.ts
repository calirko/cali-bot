export interface BotConfig {
  name: string;
  version: string;
}

export interface BotEvent<T = unknown> {
  platform: string;
  type: string;
  data: T;
  timestamp: Date;
}

/** Base interface for a bot slash/application command. */
export interface BotCommand {
  /** The command name (must be lowercase, no spaces). */
  name: string;
  /** Short description shown in the command picker. */
  description: string;
}

/** Base interface for a bot event listener. */
export interface BotEventHandler {
  /** The event name to listen on. */
  name: string;
  /** If true, the listener fires only once. */
  once?: boolean;
}
