'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import LED from '@/components/LED';
import MonoCard from '@/components/MonoCard';

interface SettingField {
  key:         string;
  label:       string;
  placeholder: string;
  type?:       'password' | 'text';
}

interface SettingGroup {
  service: string;
  fields:  SettingField[];
}

const SETTINGS: SettingGroup[] = [
  {
    service: 'VERCEL',
    fields: [
      { key: 'VERCEL_TOKEN',   label: 'API TOKEN',          placeholder: 'vrcl_xxxxxxxxxx', type: 'password' },
      { key: 'VERCEL_TEAM_ID', label: 'TEAM ID (OPTIONAL)', placeholder: 'team_xxxxxxxxxx' },
    ],
  },
  {
    service: 'SUPABASE',
    fields: [
      { key: 'SUPABASE_MGMT_TOKEN', label: 'MANAGEMENT TOKEN', placeholder: 'sbp_xxxxxxxxxx',  type: 'password' },
      { key: 'SUPABASE_ORG_ID',     label: 'ORGANIZATION ID',  placeholder: 'org_xxxxxxxxxx' },
    ],
  },
  {
    service: 'CLOUDFLARE',
    fields: [
      { key: 'CLOUDFLARE_TOKEN',      label: 'API TOKEN',   placeholder: 'xxxxxxxxxx', type: 'password' },
      { key: 'CLOUDFLARE_ACCOUNT_ID', label: 'ACCOUNT ID',  placeholder: 'xxxxxxxxxx' },
    ],
  },
  {
    service: 'GITHUB',
    fields: [
      { key: 'GITHUB_TOKEN', label: 'PERSONAL TOKEN', placeholder: 'ghp_xxxxxxxxxx', type: 'password' },
      { key: 'GITHUB_ORG',   label: 'ORG / USERNAME', placeholder: 'launchship-apps' },
    ],
  },
];

function useLocalSettings() {
  const [values, setValues] = useState<Record<string, string>>({});

  useEffect(() => {
    try {
      const stored = localStorage.getItem('launchship_settings');
      if (stored) setValues(JSON.parse(stored));
    } catch {}
  }, []);

  const set = (key: string, val: string) => {
    setValues(prev => {
      const next = { ...prev, [key]: val };
      localStorage.setItem('launchship_settings', JSON.stringify(next));
      return next;
    });
  };

  return { values, set };
}

export default function SettingsPage() {
  const { values, set } = useLocalSettings();
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const isConfigured = (key: string) => Boolean(values[key]?.trim());

  // Count configured per service
  const serviceStatus = (group: SettingGroup) => {
    const required = group.fields.filter(f => !f.label.includes('OPTIONAL'));
    const done = required.filter(f => isConfigured(f.key));
    return { total: required.length, done: done.length };
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="border-b border-te-border bg-te-bg flex-shrink-0">
        <div className="max-w-2xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="text-[10px] uppercase tracking-widest text-te-muted font-mono
                         hover:text-te-text transition-colors"
            >
              ← BACK
            </Link>
            <span className="text-te-border">|</span>
            <span className="text-te-orange font-mono font-medium text-sm tracking-wide">⚙ SETTINGS</span>
          </div>
          <motion.button
            onClick={handleSave}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={[
              'px-4 py-2 border font-mono text-xs uppercase tracking-widest transition-colors',
              saved
                ? 'border-te-green text-te-green'
                : 'border-te-orange text-te-orange hover:bg-te-orange hover:text-te-bg',
            ].join(' ')}
          >
            {saved ? '■ Saved' : 'Save'}
          </motion.button>
        </div>
      </header>

      {/* Content */}
      <main className="flex-1 px-6 py-12">
        <div className="max-w-2xl mx-auto">
          <div className="mb-8">
            <h1 className="text-2xl font-light text-te-text">
              API <span className="text-te-orange">Configuration</span>
            </h1>
            <p className="text-te-muted text-xs font-mono mt-2">
              Keys are stored locally in your browser. Never sent to any server.
            </p>
          </div>

          {/* Service groups */}
          <div className="space-y-8">
            {SETTINGS.map((group, gi) => {
              const status = serviceStatus(group);
              return (
                <motion.div
                  key={group.service}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: gi * 0.07, type: 'spring', stiffness: 500 }}
                >
                  {/* Service header */}
                  <div className="flex items-center justify-between mb-3">
                    <div className="text-[9px] uppercase tracking-[0.25em] text-te-muted">
                      {group.service}
                    </div>
                    <LED
                      color={
                        status.done === status.total ? 'green'
                        : status.done > 0 ? 'orange'
                        : 'dim'
                      }
                      label={
                        status.done === status.total ? 'CONFIGURED'
                        : status.done > 0 ? `${status.done}/${status.total}`
                        : 'NOT SET'
                      }
                    />
                  </div>

                  <MonoCard>
                    <div className="divide-y divide-te-border">
                      {group.fields.map(field => (
                        <div key={field.key} className="p-4 flex items-center gap-4">
                          <div className="w-44 flex-shrink-0">
                            <div className="text-[9px] uppercase tracking-widest text-te-muted">
                              {field.label}
                            </div>
                          </div>
                          <div className="flex-1 flex items-center gap-3">
                            <input
                              type={field.type ?? 'text'}
                              value={values[field.key] ?? ''}
                              onChange={e => set(field.key, e.target.value)}
                              placeholder={field.placeholder}
                              className="flex-1 bg-transparent text-te-text text-xs font-mono
                                         outline-none placeholder:text-te-dim border-b border-te-border
                                         focus:border-te-orange pb-1 transition-colors"
                            />
                            <LED color={isConfigured(field.key) ? 'green' : 'dim'} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </MonoCard>
                </motion.div>
              );
            })}
          </div>

          {/* Info box */}
          <div className="mt-10 border border-te-border p-4">
            <div className="text-[9px] uppercase tracking-widest text-te-muted mb-3">HOW IT WORKS</div>
            <div className="space-y-2 text-xs font-mono text-te-subtle">
              {[
                'VERCEL     — Creates projects and configures custom domains',
                'SUPABASE   — Provisions databases with your schema',
                'CLOUDFLARE — Registers domains and configures DNS',
                'GITHUB     — Forks starter templates into your org',
              ].map(line => (
                <div key={line} className="flex gap-3">
                  <span className="text-te-dim">▪</span>
                  <span>{line}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      <footer className="border-t border-te-border">
        <div className="max-w-2xl mx-auto px-6 py-3">
          <span className="text-[10px] font-mono text-te-dim uppercase tracking-widest">
            KEYS STORED IN LOCALSTORAGE — NEVER TRANSMITTED
          </span>
        </div>
      </footer>
    </div>
  );
}
