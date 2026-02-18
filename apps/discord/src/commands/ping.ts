import { SlashCommandBuilder } from 'discord.js';
import type { DiscordCommand } from '../types';
import { buildSystemInfoText } from '../utils';

export const ping: DiscordCommand = {
  name: 'ping',
  description: 'Displays bot latency and system information.',
  data: new SlashCommandBuilder()
    .setName('ping')
    .setDescription('Displays bot latency and system information.'),
  async onCall(interaction) {
    await interaction.deferReply();

    const wsLatency = interaction.client.ws.ping;
    const apiLatency = Date.now() - interaction.createdTimestamp;
    const systemInfo = await buildSystemInfoText();

    const lines = [
      `WS Latency  : ${wsLatency}ms`,
      `API Latency : ${apiLatency}ms`,
      ...systemInfo,
    ];

    await interaction.editReply({ content: `\`\`\`\n${lines.join('\n')}\n\`\`\`` });
  },
};
