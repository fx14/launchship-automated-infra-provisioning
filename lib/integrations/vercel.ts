export interface VercelConfig {
  token:   string;
  teamId?: string;
}

export interface CreateProjectOptions {
  name:   string;
  gitOrg: string;
  gitRepo: string;
  envVars: Record<string, string>;
}

export interface VercelProject {
  id:   string;
  name: string;
  url:  string;
}

export class VercelClient {
  constructor(private cfg: VercelConfig) {}

  private get headers() {
    return { Authorization: `Bearer ${this.cfg.token}`, 'Content-Type': 'application/json' };
  }

  private teamQuery() {
    return this.cfg.teamId ? `?teamId=${this.cfg.teamId}` : '';
  }

  async createProject(opts: CreateProjectOptions): Promise<VercelProject> {
    const res = await fetch(`https://api.vercel.com/v10/projects${this.teamQuery()}`, {
      method:  'POST',
      headers: this.headers,
      body: JSON.stringify({
        name: opts.name,
        framework: 'nextjs',
        gitRepository: { type: 'github', repo: `${opts.gitOrg}/${opts.gitRepo}` },
      }),
    });
    if (!res.ok) throw new Error(`Vercel createProject: ${res.statusText}`);
    const d = await res.json();
    return { id: d.id, name: d.name, url: `https://${d.name}.vercel.app` };
  }

  async addDomain(projectId: string, domain: string): Promise<void> {
    const res = await fetch(
      `https://api.vercel.com/v10/projects/${projectId}/domains${this.teamQuery()}`,
      { method: 'POST', headers: this.headers, body: JSON.stringify({ name: domain }) }
    );
    if (!res.ok) throw new Error(`Vercel addDomain: ${res.statusText}`);
  }

  async setEnvVars(projectId: string, envVars: Record<string, string>): Promise<void> {
    const body = Object.entries(envVars).map(([key, value]) => ({
      key, value, type: 'encrypted' as const,
      target: ['production', 'preview', 'development'],
    }));
    const res = await fetch(
      `https://api.vercel.com/v10/projects/${projectId}/env${this.teamQuery()}`,
      { method: 'POST', headers: this.headers, body: JSON.stringify(body) }
    );
    if (!res.ok) throw new Error(`Vercel setEnvVars: ${res.statusText}`);
  }
}
