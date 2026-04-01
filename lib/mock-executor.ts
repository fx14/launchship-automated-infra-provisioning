import type { LogLine } from './types';

const STEPS: Array<{ text: string; ms: number }> = [
  { text: 'Authenticating with GitHub...',                           ms: 700  },
  { text: 'Scaffolding repo from next+supabase template...',        ms: 1400 },
  { text: 'Pushing initial commit to launchship-apps/grantpilot-uae...', ms: 900 },
  { text: 'Creating Supabase project "grantpilot-uae"...',          ms: 2200 },
  { text: 'Provisioning schema: grants, applications, users...',    ms: 1100 },
  { text: 'Enabling Supabase Auth (email + OAuth)...',              ms: 600  },
  { text: 'Creating Vercel project...',                             ms: 800  },
  { text: 'Linking GitHub repo to Vercel...',                       ms: 500  },
  { text: 'Injecting environment variables...',                     ms: 400  },
  { text: 'Triggering deployment...',                               ms: 3500 },
  { text: 'Registering domain grantpilot.io via Cloudflare...',     ms: 2100 },
  { text: 'Configuring DNS A + CNAME records...',                   ms: 700  },
  { text: 'Waiting for SSL certificate provisioning...',            ms: 1800 },
  { text: 'Running smoke tests...',                                 ms: 1200 },
];

export async function* executeLaunch(slug: string, domain: string): AsyncGenerator<LogLine> {
  const steps = STEPS.map((s, i) => ({ ...s, id: `step-${i}` }));

  for (const step of steps) {
    yield { id: step.id, status: 'running', text: step.text };
    await delay(step.ms);
    yield { id: step.id, status: 'done',    text: step.text };
  }

  yield {
    id:     'final',
    status: 'final',
    text:   `LIVE — https://${domain}`,
  };
}

function delay(ms: number) {
  return new Promise(resolve => setTimeout(resolve, ms));
}
