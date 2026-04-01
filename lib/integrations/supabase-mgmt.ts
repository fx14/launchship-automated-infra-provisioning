export interface SupabaseMgmtConfig {
  managementToken: string;
}

export interface CreateProjectOptions {
  name:           string;
  organizationId: string;
  dbPassword:     string;
  region?:        string;
}

export interface SupabaseProject {
  id:      string;
  ref:     string;
  name:    string;
  apiUrl:  string;
  anonKey: string;
}

export class SupabaseMgmtClient {
  constructor(private cfg: SupabaseMgmtConfig) {}

  private get headers() {
    return { Authorization: `Bearer ${this.cfg.managementToken}`, 'Content-Type': 'application/json' };
  }

  async createProject(opts: CreateProjectOptions): Promise<SupabaseProject> {
    const res = await fetch('https://api.supabase.com/v1/projects', {
      method:  'POST',
      headers: this.headers,
      body: JSON.stringify({
        name:            opts.name,
        organization_id: opts.organizationId,
        region:          opts.region ?? 'eu-central-1',
        db_pass:         opts.dbPassword,
      }),
    });
    if (!res.ok) throw new Error(`Supabase createProject: ${res.statusText}`);
    const d = await res.json();
    return { id: d.id, ref: d.ref, name: d.name, apiUrl: `https://${d.ref}.supabase.co`, anonKey: d.anon_key };
  }

  async runSql(ref: string, sql: string): Promise<void> {
    const res = await fetch(`https://api.supabase.com/v1/projects/${ref}/database/query`, {
      method:  'POST',
      headers: this.headers,
      body:    JSON.stringify({ query: sql }),
    });
    if (!res.ok) throw new Error(`Supabase runSql: ${res.statusText}`);
  }
}
