import os from 'os';
import type { TwitchCommand } from '../types';

function getCpuUsage(): Promise<number> {
  return new Promise((resolve) => {
    const start = os.cpus();
    setTimeout(() => {
      const end = os.cpus();
      let totalIdle = 0;
      let totalTick = 0;
      for (let i = 0; i < start.length; i++) {
        const s = start[i].times;
        const e = end[i].times;
        for (const type of Object.keys(s) as Array<keyof typeof s>) {
          totalTick += e[type] - s[type];
        }
        totalIdle += e.idle - s.idle;
      }
      resolve(Math.round((1 - totalIdle / totalTick) * 100));
    }, 200);
  });
}

function toMB(bytes: number): string {
  return (bytes / 1024 / 1024).toFixed(1);
}

function formatUptime(seconds: number): string {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = Math.floor(seconds % 60);
  return `${h}h ${m}m ${s}s`;
}

export const ping: TwitchCommand = {
  name: 'ping',
  description: 'Replies with bot latency and system info.',
  async onCall(client, channel) {
    const cpuUsage = await getCpuUsage();
    const totalMem = os.totalmem();
    const usedMem = totalMem - os.freemem();

    const parts = [
      `CPU: ${cpuUsage}%`,
      `RAM: ${toMB(usedMem)}/${toMB(totalMem)} MB`,
      `Bot uptime: ${formatUptime(process.uptime())}`,
      `Node: ${process.version}`,
      `OS: ${os.type()} ${os.release()}`,
    ];

    await client.say(channel, `🤖 ${parts.join(' | ')}`);
  },
};
