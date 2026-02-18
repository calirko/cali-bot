import os from 'os';

/** Samples CPU usage over a short interval and returns a percentage (0–100). */
export function getCpuUsage(): Promise<number> {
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

export function toMB(bytes: number): string {
  return (bytes / 1024 / 1024).toFixed(1);
}

export function formatUptime(seconds: number): string {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = Math.floor(seconds % 60);
  return `${h}h ${m}m ${s}s`;
}

export async function buildSystemInfoText(): Promise<string[]> {
  const cpuUsage = await getCpuUsage();
  const totalMem = os.totalmem();
  const usedMem = totalMem - os.freemem();

  return [
    `CPU Usage   : ${cpuUsage}%`,
    `CPU Cores   : ${os.cpus().length}x ${os.cpus()[0].model.trim()}`,
    `RAM Used    : ${toMB(usedMem)} MB / ${toMB(totalMem)} MB`,
    `Bot Uptime  : ${formatUptime(process.uptime())}`,
    `Host Uptime : ${formatUptime(os.uptime())}`,
    `Node.js     : ${process.version}`,
    `OS          : ${os.type()} ${os.release()} (${os.arch()})`,
  ];
}
