import { logger, Platform } from '@cali-bot/shared';
import Fastify from 'fastify';
import { statusRoutes } from './routes/status';

const log = logger(Platform.Minecraft);

export async function buildServer() {
  const app = Fastify({ logger: false });

  await app.register(statusRoutes);

  return app;
}

export async function startServer() {
  const port = parseInt(process.env.API_PORT ?? '3001', 10);
  const host = process.env.API_HOST ?? '0.0.0.0';

  const app = await buildServer();

  await app.listen({ port, host });
  log.info(`REST API listening on http://${host}:${port}`);
  log.info(`  GET http://${host}:${port}/status`);

  return app;
}
