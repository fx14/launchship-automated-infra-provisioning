'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { MOCK_LAUNCH_SCRIPT } from '@/lib/mock-data';
import type { LaunchScript, NameOption } from '@/lib/types';
import MonoCard from '@/components/MonoCard';

interface ScriptPreviewProps {
  appName: NameOption;
  domain:  string;
  onLaunch: (script: LaunchScript) => void;
}

export default function ScriptPreview({ appName, domain, onLaunch }: ScriptPreviewProps) {
  const [script] = useState<LaunchScript>({
    ...MOCK_LAUNCH_SCRIPT,
    appName:  appName.name,
    slug:     appName.name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, ''),
    tagline:  appName.tagline,
    domains: [domain, ...MOCK_LAUNCH_SCRIPT.domains.filter(d => d !== domain)],
  });

  const Section = ({ label, children }: { label: string; children: React.ReactNode }) => (
    <MonoCard label={label} className="p-4 mb-3">
      {children}
    </MonoCard>
  );

  const Row = ({ k, v }: { k: string; v: string | boolean }) => (
    <div className="flex items-start gap-4 py-1 border-b border-te-border last:border-0">
      <span className="text-[10px] uppercase tracking-widest text-te-muted font-mono w-28 flex-shrink-0 pt-0.5">{k}</span>
      <span className="text-sm font-mono text-te-text">{String(v)}</span>
    </div>
  );

  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -40 }}
      transition={{ type: 'spring', stiffness: 400, damping: 40 }}
      className="w-full max-w-2xl mx-auto"
    >
      <div className="mb-8">
        <div className="text-[9px] uppercase tracking-[0.25em] text-te-muted mb-2">05 / REVIEW</div>
        <h1 className="text-3xl font-light text-te-text">
          LaunchScript<br />
          <span className="text-te-orange">ready</span>
        </h1>
      </div>

      {/* App section */}
      <Section label="APP">
        <Row k="NAME"    v={script.appName} />
        <Row k="SLUG"    v={script.slug} />
        <Row k="TAGLINE" v={script.tagline} />
        <Row k="STACK"   v={script.stack} />
        <Row k="DOMAIN"  v={domain} />
      </Section>

      {/* Database section */}
      <Section label="DATABASE">
        <Row k="AUTH"    v={script.supabase.auth} />
        <Row k="STORAGE" v={script.supabase.storage} />
        <Row k="TABLES"  v={script.supabase.tables.join(', ')} />
      </Section>

      {/* Landing section */}
      <Section label="LANDING PAGE">
        <Row k="HEADLINE" v={script.landing.headline} />
        <Row k="CTA"      v={script.landing.cta} />
        <Row k="FEATURES" v={script.landing.features.join(' · ')} />
      </Section>

      {/* Infra section */}
      <Section label="INFRASTRUCTURE">
        <Row k="TEMPLATE" v={script.github.template} />
        <Row k="GITHUB"   v={`${script.github.org}/${script.slug}`} />
        <Row k="VERCEL"   v={`${script.slug}.vercel.app`} />
      </Section>

      {/* Actions */}
      <div className="flex gap-3 mt-6">
        <div className="flex-1 py-3 px-4 border border-te-border text-[10px] font-mono text-te-muted
                        uppercase tracking-widest flex items-center justify-center">
          <span className="text-te-orange">■</span>
          <span className="ml-2">PROTOTYPE — EXECUTION MOCKED</span>
        </div>
      </div>
      <motion.button
        onClick={() => onLaunch(script)}
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.99 }}
        className="w-full mt-3 py-3 px-6 bg-te-orange text-te-bg font-mono text-xs
                   uppercase tracking-[0.2em] hover:bg-te-orange-dim transition-colors"
      >
        ■ Launch →
      </motion.button>
    </motion.div>
  );
}
