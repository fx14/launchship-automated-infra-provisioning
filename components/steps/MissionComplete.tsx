'use client';

import { motion } from 'framer-motion';
import type { LaunchScript, NameOption } from '@/lib/types';
import MonoCard from '@/components/MonoCard';
import LED from '@/components/LED';

interface MissionCompleteProps {
  script:  LaunchScript;
  appName: NameOption;
  domain:  string;
  onReset: () => void;
}

const FAKE_SUPABASE_REF = 'xyzabcdefghij';

export default function MissionComplete({ script, appName, domain, onReset }: MissionCompleteProps) {
  const urls = [
    { label: 'LIVE APP',        url: `https://${domain}`,                                     status: 'LIVE' },
    { label: 'VERCEL PROJECT',  url: `https://vercel.com/launchship/${script.slug}`,          status: 'ACTIVE' },
    { label: 'SUPABASE STUDIO', url: `https://app.supabase.com/project/${FAKE_SUPABASE_REF}`, status: 'ACTIVE' },
    { label: 'GITHUB REPO',     url: `https://github.com/${script.github.org}/${script.slug}`, status: 'ACTIVE' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: 'spring', stiffness: 300, damping: 35 }}
      className="w-full max-w-2xl mx-auto"
    >
      {/* Header */}
      <div className="mb-8">
        <div className="text-[9px] uppercase tracking-[0.25em] text-te-muted mb-2">07 / COMPLETE</div>
        <h1 className="text-3xl font-light text-te-text">
          <span className="text-te-orange">{appName.name}</span><br />
          is live.
        </h1>
        <p className="text-te-muted text-sm font-mono mt-3">{appName.tagline}</p>
      </div>

      {/* URLs */}
      <MonoCard label="LIVE URLS" className="mb-4">
        <div className="divide-y divide-te-border">
          {urls.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, x: 8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.08, type: 'spring', stiffness: 500 }}
              className="flex items-center justify-between p-4 gap-4"
            >
              <div className="min-w-0">
                <div className="text-[9px] uppercase tracking-widest text-te-muted mb-1">{item.label}</div>
                <div className="text-sm font-mono text-te-text truncate">{item.url}</div>
              </div>
              <LED
                color={item.status === 'LIVE' ? 'orange' : 'green'}
                pulse={item.status === 'LIVE'}
                label={item.status}
              />
            </motion.div>
          ))}
        </div>
      </MonoCard>

      {/* Stack summary */}
      <MonoCard label="STACK" className="mb-6">
        <div className="p-4 grid grid-cols-2 gap-3">
          {[
            { k: 'FRAMEWORK',  v: 'Next.js 14'  },
            { k: 'DATABASE',   v: 'Supabase'    },
            { k: 'DEPLOYMENT', v: 'Vercel'      },
            { k: 'DNS',        v: 'Cloudflare'  },
            { k: 'TABLES',     v: script.supabase.tables.length.toString() },
            { k: 'DOMAIN',     v: domain        },
          ].map(({ k, v }) => (
            <div key={k}>
              <div className="text-[9px] uppercase tracking-widest text-te-muted">{k}</div>
              <div className="text-sm font-mono text-te-text mt-0.5">{v}</div>
            </div>
          ))}
        </div>
      </MonoCard>

      {/* Actions */}
      <div className="flex gap-3">
        <a
          href={`https://${domain}`}
          target="_blank"
          rel="noreferrer"
          className="flex-1 py-3 px-4 border border-te-orange text-te-orange font-mono text-xs
                     uppercase tracking-[0.15em] hover:bg-te-orange hover:text-te-bg
                     transition-colors text-center"
        >
          Open app ↗
        </a>
        <motion.button
          onClick={onReset}
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.99 }}
          className="flex-1 py-3 px-4 border border-te-border text-te-muted font-mono text-xs
                     uppercase tracking-[0.15em] hover:border-te-subtle hover:text-te-text
                     transition-colors"
        >
          Launch another →
        </motion.button>
      </div>
    </motion.div>
  );
}
