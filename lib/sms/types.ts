export interface SmsProvider {
  name: string;
  send(to: string, text: string): Promise<{ ok: boolean; id?: string; error?: string }>;
}

