import { BotStatus, logger, Platform } from '@cali-bot/shared';
import type { TwitchEvent } from '../types';

const log = logger(Platform.Twitch);

export const connected: TwitchEvent = {
  name: 'connected',
  onCall(addr: string, port: number) {
    log.info(`Connected to ${addr}:${port} — status: ${BotStatus.Ready}`);
  },
};
