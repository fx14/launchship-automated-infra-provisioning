import type { LaunchScript, NameOption, DomainAvailability } from './types';

export const MOCK_NAMES: NameOption[] = [
  { name: 'GrantPilot UAE',   tagline: 'Navigate funding for Dubai startups' },
  { name: 'FundBridge',       tagline: 'Connect UAE founders with government grants' },
  { name: 'Khazna AI',        tagline: 'Smart grant matching for UAE founders' },
];

export const MOCK_LAUNCH_SCRIPT: LaunchScript = {
  appName:  'GrantPilot UAE',
  slug:     'grantpilot-uae',
  tagline:  'Navigate funding for Dubai startups',
  stack:    'next+supabase',
  supabase: {
    tables:  ['grants', 'applications', 'users', 'consultations'],
    auth:    true,
    storage: false,
  },
  landing: {
    headline:    'Get Your Dubai Startup Funded',
    subheadline: 'AI-powered grant matching and expert application support for UAE founders.',
    cta:         'Find My Grants',
    features: [
      'Match with 200+ UAE grant programs',
      'AI-assisted application writing',
      'Expert review and coaching',
      'Real-time application tracking',
    ],
  },
  domains: ['grantpilot.ae', 'grantpilot.io', 'dubaigrants.com', 'khazna.ai'],
  github: {
    template: 'launchship/next-supabase-starter',
    org:      'launchship-apps',
  },
};

export const MOCK_DOMAINS: DomainAvailability[] = [
  { domain: 'grantpilot.ae',    available: true,  price: '$12/yr' },
  { domain: 'grantpilot.io',    available: true,  price: '$35/yr' },
  { domain: 'dubaigrants.com',  available: false },
  { domain: 'khazna.ai',        available: true,  price: '$89/yr' },
];

export const GENERATING_STEPS = [
  'Parsing idea...',
  'Identifying vertical...',
  'Generating name candidates...',
  'Designing database schema...',
  'Writing landing copy...',
  'Selecting domain candidates...',
  'LaunchScript ready.',
];
