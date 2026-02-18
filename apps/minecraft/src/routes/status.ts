import { logger, Platform } from '@cali-bot/shared';
import type { FastifyInstance } from 'fastify';
import { status } from 'minecraft-server-util';
import type { ServerStatusResponse } from '../types';

const log = logger(Platform.Minecraft);

const MC_HOST = process.env.MC_HOST!;
const MC_PORT = parseInt(process.env.MC_PORT ?? '25565', 10);

export async function statusRoutes(app: FastifyInstance) {
  app.get<{ Reply: ServerStatusResponse }>(
    '/status',
    {
      schema: {
        response: {
          200: {
            type: 'object',
            properties: {
              online: { type: 'boolean' },
              host: { type: 'string' },
              port: { type: 'number' },
              motd: { type: 'string' },
              version: { type: 'string' },
              players: {
                type: 'object',
                properties: {
                  online: { type: 'number' },
                  max: { type: 'number' },
                  list: { type: 'array', items: { type: 'string' } },
                },
              },
              latencyMs: { type: 'number' },
              error: { type: 'string' },
            },
          },
        },
      },
    },
    async (_req, reply) => {
      const start = Date.now();
      try {
        const result = await status(MC_HOST, MC_PORT, { timeout: 5000 });

        const motd = result.motd?.clean ?? result.motd?.raw ?? undefined;
        const playerList = result.players?.sample?.map((p) => p.name).filter(Boolean) ?? [];

        const body: ServerStatusResponse = {
          online: true,
          host: MC_HOST,
          port: MC_PORT,
          motd,
          version: result.version?.name,
          players: {
            online: result.players?.online ?? 0,
            max: result.players?.max ?? 0,
            list: playerList as string[],
          },
          latencyMs: Date.now() - start,
        };

        return reply.status(200).send(body);
      } catch (err) {
        log.warn(`Status ping to ${MC_HOST}:${MC_PORT} failed — server may be offline`);

        const body: ServerStatusResponse = {
          online: false,
          host: MC_HOST,
          port: MC_PORT,
          error: err instanceof Error ? err.message : String(err),
        };

        return reply.status(200).send(body);
      }
    },
  );
}
