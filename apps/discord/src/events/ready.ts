import { BotStatus, logger, Platform } from '@cali-bot/shared';
import { ActivityType, REST, Routes } from 'discord.js';
import { commands } from '../commands/index';
import type { DiscordEvent } from '../types';
import { buildSystemInfoText } from '../utils';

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
    const calikoId = process.env.DISCORD_CALIRKO_ID;

    if (!clientId) {
      log.warn('DISCORD_CLIENT_ID not set — skipping slash command registration');
      return;
    }

    const rest = new REST().setToken(token);
    const payload = commands.map((c: any) => c.data.toJSON());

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

    // Send readiness DM to calirko if configured
    if (calikoId) {
      try {
        const user = await client.users.fetch(calikoId);
        const systemInfo = await buildSystemInfoText();
        const wsLatency = client.ws.ping;

        const lines = [
          `Bot is ready!`,
          '',
          `WS Latency  : ${wsLatency}ms`,
          ...systemInfo,
        ];

        await user.send({ content: `\`\`\`\n${lines.join('\n')}\n\`\`\`` });
        log.info(`Sent readiness DM to ${user.tag}`);
      } catch (err) {
        log.error(`Failed to send readiness DM to user ${calikoId}`, err);
      }
    }
  },
};
