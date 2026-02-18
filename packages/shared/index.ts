export * from './enums/index';
export * from './types/index';

export const BOT_NAME = 'cali-bot';
export const BOT_VERSION = '1.0.0';

export function logger(scope: string) {
  const prefix = `[${scope}]`;
  return {
    info: (msg: string) => console.log(`${prefix} ${msg}`),
    warn: (msg: string) => console.warn(`${prefix} WARN: ${msg}`),
    error: (msg: string, err?: unknown) => console.error(`${prefix} ERROR: ${msg}`, err ?? ''),
  };
}
