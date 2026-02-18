import { BotStatus, logger, Platform } from '@cali-bot/shared';
import 'dotenv/config';
import tmi from 'tmi.js';
import { createEvents } from './src/events';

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
  identity: { username, password: token },
  channels,
});

// Bind all event handlers from src/events/index.ts
for (const event of createEvents(client)) {
  if (event.once) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    client.once(event.name as any, (...args: unknown[]) => event.onCall(...args));
  } else {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    client.on(event.name as any, (...args: unknown[]) => event.onCall(...args));
  }
}

client.on('disconnected', (reason) => {
  log.warn(`Disconnected: ${reason}`);
});

client.connect().catch((err) => {
  log.error('Failed to connect', err);
  process.exit(1);
});

