export interface CloudflareConfig {
  apiToken:  string;
  accountId: string;
}

export interface DnsRecord {
  type:    'A' | 'CNAME' | 'MX' | 'TXT';
  name:    string;
  content: string;
  ttl?:    number;
}

export class CloudflareClient {
  constructor(private cfg: CloudflareConfig) {}

  private get headers() {
    return { Authorization: `Bearer ${this.cfg.apiToken}`, 'Content-Type': 'application/json' };
  }

  async checkAvailability(domain: string): Promise<boolean> {
    const res = await fetch(
      `https://api.cloudflare.com/client/v4/accounts/${this.cfg.accountId}/registrar/domains/${domain}`,
      { headers: this.headers }
    );
    if (!res.ok) return true;
    const d = await res.json();
    return !d.success;
  }

  async registerDomain(domain: string, years = 1): Promise<void> {
    const res = await fetch(
      `https://api.cloudflare.com/client/v4/accounts/${this.cfg.accountId}/registrar/domains/${domain}`,
      {
        method:  'POST',
        headers: this.headers,
        body:    JSON.stringify({ name: domain, years, privacy_protection: true }),
      }
    );
    if (!res.ok) throw new Error(`Cloudflare registerDomain: ${res.statusText}`);
  }

  async createZone(domain: string): Promise<string> {
    const res = await fetch('https://api.cloudflare.com/client/v4/zones', {
      method:  'POST',
      headers: this.headers,
      body:    JSON.stringify({ name: domain, account: { id: this.cfg.accountId }, jump_start: true }),
    });
    if (!res.ok) throw new Error(`Cloudflare createZone: ${res.statusText}`);
    const d = await res.json();
    return d.result.id as string;
  }

  async addDnsRecord(zoneId: string, record: DnsRecord): Promise<void> {
    const res = await fetch(`https://api.cloudflare.com/client/v4/zones/${zoneId}/dns_records`, {
      method:  'POST',
      headers: this.headers,
      body: JSON.stringify({
        type:    record.type,
        name:    record.name,
        content: record.content,
        ttl:     record.ttl ?? 1,
        proxied: record.type !== 'MX',
      }),
    });
    if (!res.ok) throw new Error(`Cloudflare addDnsRecord: ${res.statusText}`);
  }
}
