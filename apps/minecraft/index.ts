import { BotStatus, logger, Platform } from '@cali-bot/shared';
import 'dotenv/config';
import mineflayer from 'mineflayer';
import { startServer } from './src/server';

const log = logger(Platform.Minecraft);

const host = process.env.MC_HOST;
const port = parseInt(process.env.MC_PORT ?? '25565', 10);
const username = process.env.MC_USERNAME;

if (!host || !username) {
  log.error('MC_HOST and MC_USERNAME must be set in .env');
  process.exit(1);
}

// Start the REST API
startServer().catch((err) => {
  log.error('Failed to start REST API', err);
  process.exit(1);
});

// Start the mineflayer bot
log.info(`Connecting to ${host}:${port} as ${username} — status: ${BotStatus.Starting}`);

const bot = mineflayer.createBot({
  host,
  port,
  username,
  password: process.env.MC_PASSWORD,
  auth: process.env.MC_PASSWORD ? 'microsoft' : 'offline',
});

bot.once('spawn', () => {
  log.info(`Spawned in world — status: ${BotStatus.Ready}`);
});

bot.on('error', (err) => {
  log.error('Bot error', err);
});

bot.on('end', (reason) => {
  log.warn(`Disconnected: ${reason}`);
});

