import { BotStatus, logger, Platform } from '@cali-bot/shared';
import 'dotenv/config';
import tmi from 'tmi.js';

const log = logger(Platform.Twitch);

const username = process.env.TWITCH_USERNAME;
const token = process.env.TWITCH_TOKEN;
const channels = process.env.TWITCH_CHANNELS?.split(',').map((c) => c.trim()) ?? [];

if (!username || !token || channels.length === 0) {
  log.error('TWITCH_USERNAME, TWITCH_TOKEN, and TWITCH_CHANNELS must be set in .env');
  process.exit(1);
}

log.info(`Starting for channels: ${channels.join(', ')} — status: ${BotStatus.Starting}`);

const client = new tmi.Client({
  identity: {
    username,
    password: token,
  },
  channels,
});

client.on('connected', (addr, port) => {
  log.info(`Connected to ${addr}:${port} — status: ${BotStatus.Ready}`);
});

client.on('message', (channel, tags, message, self) => {
  if (self) return;
  log.info(`[${channel}] ${tags['display-name']}: ${message}`);
});

client.on('disconnected', (reason) => {
  log.warn(`Disconnected: ${reason}`);
});

client.connect().catch((err) => {
  log.error('Failed to connect', err);
  process.exit(1);
});
