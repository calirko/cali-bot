import { BotStatus, logger, Platform } from '@cali-bot/shared';
import { ActivityType, REST, Routes } from 'discord.js';
import { commands } from '../commands';
import type { DiscordEvent } from '../types';

const log = logger(Platform.Discord);

export const ready: DiscordEvent<'ready'> = {
  name: 'ready',
  once: true,
  async onCall(client) {
    log.info(`Logged in as ${client.user.tag} — status: ${BotStatus.Ready}`);

    client.user.setPresence({
      status: 'online',
      activities: [{ name: 'cali-bot', type: ActivityType.Custom }],
    });

    const token = process.env.DISCORD_TOKEN!;
    const clientId = process.env.DISCORD_CLIENT_ID;
    const guildId = process.env.DISCORD_GUILD_ID;

    if (!clientId) {
      log.warn('DISCORD_CLIENT_ID not set — skipping slash command registration');
      return;
    }

    const rest = new REST().setToken(token);
    const payload = commands.map((c) => c.data.toJSON());

    try {
      if (guildId) {
        await rest.put(Routes.applicationGuildCommands(clientId, guildId), { body: payload });
        log.info(`Registered ${payload.length} guild command(s) to guild ${guildId}`);
      } else {
        await rest.put(Routes.applicationCommands(clientId), { body: payload });
        log.info(`Registered ${payload.length} global command(s)`);
      }
    } catch (err) {
      log.error('Failed to register commands', err);
    }
  },
};
