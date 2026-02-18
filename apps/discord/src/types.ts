import type { BotCommand, BotEventHandler } from '@cali-bot/shared';
import type {
    ChatInputCommandInteraction,
    ClientEvents,
    SlashCommandBuilder,
    SlashCommandOptionsOnlyBuilder,
} from 'discord.js';

/**
 * A fully-typed Discord slash command.
 * Extend this interface when adding new commands.
 */
export interface DiscordCommand extends BotCommand {
  /** The builder used to register the command with the Discord API. */
  data: SlashCommandBuilder | SlashCommandOptionsOnlyBuilder;
  /** Runs when a user invokes this slash command. */
  onCall: (interaction: ChatInputCommandInteraction) => Promise<void>;
}

/**
 * A fully-typed Discord event handler.
 * K narrows `name` and the `onCall` args to the matching ClientEvents entry.
 */
export interface DiscordEvent<K extends keyof ClientEvents = keyof ClientEvents>
  extends BotEventHandler {
  name: K;
  onCall: (...args: ClientEvents[K]) => Promise<void> | void;
}
