import { logger, Platform } from '@cali-bot/shared';
import { Client, Events, GatewayIntentBits } from 'discord.js';
import 'dotenv/config';
import { events } from './src/events';

const log = logger(Platform.Discord);

const token = process.env.DISCORD_TOKEN;

if (!token) {
  log.error('DISCORD_TOKEN is not set in .env');
  process.exit(1);
}

const client = new Client({
  intents: [GatewayIntentBits.Guilds],
});

// Bind all event handlers from src/events/index.ts
for (const event of events) {
  if (event.once) {
    client.once(event.name, (...args) => event.onCall(...args));
  } else {
    client.on(event.name, (...args) => event.onCall(...args));
  }
}

client.on(Events.Error, (err) => {
  log.error('Client error', err);
});

client.login(token);
