export interface GitHubConfig {
  token: string;
  org:   string;
}

export interface CreateFromTemplateOptions {
  templateOwner: string;
  templateRepo:  string;
  newName:       string;
  description?:  string;
  isPrivate?:    boolean;
}

export interface GitHubRepo {
  id:       number;
  name:     string;
  fullName: string;
  htmlUrl:  string;
  cloneUrl: string;
}

export class GitHubClient {
  constructor(private cfg: GitHubConfig) {}

  private get headers() {
    return {
      Authorization: `Bearer ${this.cfg.token}`,
      'Content-Type': 'application/json',
      Accept: 'application/vnd.github.v3+json',
    };
  }

  async createFromTemplate(opts: CreateFromTemplateOptions): Promise<GitHubRepo> {
    const res = await fetch(
      `https://api.github.com/repos/${opts.templateOwner}/${opts.templateRepo}/generate`,
      {
        method:  'POST',
        headers: this.headers,
        body: JSON.stringify({
          owner:                this.cfg.org,
          name:                 opts.newName,
          description:          opts.description ?? '',
          include_all_branches: false,
          private:              opts.isPrivate ?? false,
        }),
      }
    );
    if (!res.ok) throw new Error(`GitHub createFromTemplate: ${res.statusText}`);
    const d = await res.json();
    return { id: d.id, name: d.name, fullName: d.full_name, htmlUrl: d.html_url, cloneUrl: d.clone_url };
  }
}
