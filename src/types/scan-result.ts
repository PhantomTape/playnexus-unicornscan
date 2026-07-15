export interface UnicornscanResult {
  id: string;
  target: string;
  ports: string;
  startTime: Date;
  endTime?: Date;
  duration?: number;
  hosts: ScannedHost[];
  status: 'running' | 'completed' | 'stopped' | 'error';
  progress: number;
  error?: string;
}

export interface ScannedHost {
  id: string;
  ip: string;
  hostname?: string;
  ports: PortInfo[];
  timestamp: Date;
}

export interface PortInfo {
  port: number;
  protocol: 'tcp' | 'udp';
  state: 'open' | 'closed' | 'filtered';
  service?: string;
  version?: string;
}

export interface UnicornscanOptions {
  target: string;
  ports?: string;
  interface?: string;
  rate?: number;
  timeout?: number;
  verbose?: boolean;
}
