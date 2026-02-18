import { logger, Platform } from '@cali-bot/shared';
import { ChatInputCommandInteraction, Events } from 'discord.js';
import { commands } from '../commands/index';
import type { DiscordEvent } from '../types';

const log = logger(Platform.Discord);

export const interactionCreate: DiscordEvent<'interactionCreate'> = {
  name: Events.InteractionCreate,
  async onCall(interaction) {
    if (!interaction.isChatInputCommand()) return;

    const command = commands.find((c) => c.name === interaction.commandName);

    if (!command) {
      log.warn(`No handler found for command: ${interaction.commandName}`);
      await (interaction as ChatInputCommandInteraction).reply({
        content: 'Unknown command.',
        ephemeral: true,
      });
      return;
    }

    try {
      await command.onCall(interaction as ChatInputCommandInteraction);
    } catch (err) {
      log.error(`Error running command /${interaction.commandName}`, err);
      const reply = { content: 'An error occurred running that command.', ephemeral: true };
      if (interaction.replied || interaction.deferred) {
        await interaction.followUp(reply);
      } else {
        await interaction.reply(reply);
      }
    }
  },
};
