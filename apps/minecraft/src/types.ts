export interface ServerStatusPlayers {
  online: number;
  max: number;
  list: string[];
}

export interface ServerStatusResponse {
  online: boolean;
  host: string;
  port: number;
  motd?: string;
  version?: string;
  players?: ServerStatusPlayers;
  latencyMs?: number;
  error?: string;
}
