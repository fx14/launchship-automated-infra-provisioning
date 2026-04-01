export interface LaunchScript {
  appName: string;
  slug: string;
  tagline: string;
  stack: 'next+supabase' | 'next' | 'react+supabase';
  supabase: {
    tables: string[];
    auth: boolean;
    storage: boolean;
  };
  landing: {
    headline: string;
    subheadline: string;
    cta: string;
    features: string[];
  };
  domains: string[];
  github: {
    template: string;
    org: string;
  };
}

export interface NameOption {
  name: string;
  tagline: string;
}

export interface DomainAvailability {
  domain: string;
  available: boolean;
  price?: string;
}

export type StepId =
  | 'IDEA'
  | 'GENERATING'
  | 'NAME'
  | 'DOMAIN'
  | 'SCRIPT'
  | 'EXECUTING'
  | 'COMPLETE';

export interface LogLine {
  id: string;
  status: 'running' | 'done' | 'final';
  text: string;
}
