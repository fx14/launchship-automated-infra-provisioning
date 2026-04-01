'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { MOCK_DOMAINS } from '@/lib/mock-data';
import type { NameOption } from '@/lib/types';

interface DomainPickerProps {
  appName: NameOption;
  onConfirm: (domain: string) => void;
}

export default function DomainPicker({ appName, onConfirm }: DomainPickerProps) {
  const [selected, setSelected] = useState<string | null>(null);

  const availableDomains = MOCK_DOMAINS.filter(d => d.available);

  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -40 }}
      transition={{ type: 'spring', stiffness: 400, damping: 40 }}
      className="w-full max-w-2xl mx-auto"
    >
      <div className="mb-8">
        <div className="text-[9px] uppercase tracking-[0.25em] text-te-muted mb-2">04 / DOMAIN</div>
        <h1 className="text-3xl font-light text-te-text">
          Pick a<br />
          <span className="text-te-orange">domain</span>
        </h1>
        <p className="text-te-muted text-sm font-mono mt-3">
          For <span className="text-te-text">{appName.name}</span>
        </p>
      </div>

      {/* Domain list */}
      <div className="space-y-2 mb-6">
        {MOCK_DOMAINS.map((d, i) => (
          <motion.button
            key={d.domain}
            onClick={() => d.available && setSelected(d.domain)}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.07, type: 'spring', stiffness: 500 }}
            disabled={!d.available}
            className={[
              'w-full text-left p-4 border transition-colors duration-150',
              'flex items-center justify-between',
              !d.available
                ? 'border-te-border opacity-40 cursor-not-allowed'
                : selected === d.domain
                ? 'border-te-orange bg-te-surface'
                : 'border-te-border hover:border-te-subtle cursor-pointer',
            ].join(' ')}
          >
            <div className="flex items-center gap-3">
              <span className={[
                'text-sm font-mono transition-colors',
                !d.available
                  ? 'text-te-dim line-through'
                  : selected === d.domain
                  ? 'text-te-orange'
                  : 'text-te-text',
              ].join(' ')}>
                {d.domain}
              </span>
              {d.price && (
                <span className="text-[10px] font-mono text-te-muted">{d.price}</span>
              )}
            </div>
            <div>
              {d.available
                ? <span className={[
                    'text-[9px] uppercase tracking-widest font-mono px-2 py-0.5 border',
                    selected === d.domain
                      ? 'border-te-orange text-te-orange'
                      : 'border-te-green text-te-green',
                  ].join(' ')}>AVAILABLE</span>
                : <span className="text-[9px] uppercase tracking-widest font-mono px-2 py-0.5
                                   border border-te-red text-te-red opacity-60">TAKEN</span>
              }
            </div>
          </motion.button>
        ))}
      </div>

      {/* Stats */}
      <div className="flex gap-6 mb-6 text-[11px] font-mono text-te-muted">
        <span><span className="text-te-green">{availableDomains.length}</span> available</span>
        <span><span className="text-te-red">{MOCK_DOMAINS.length - availableDomains.length}</span> taken</span>
      </div>

      {/* CTA */}
      <motion.button
        onClick={() => selected && onConfirm(selected)}
        disabled={!selected}
        whileHover={selected ? { scale: 1.01 } : {}}
        whileTap={selected ? { scale: 0.99 } : {}}
        className={[
          'w-full py-3 px-6 border font-mono text-xs uppercase tracking-[0.2em] transition-colors',
          selected
            ? 'border-te-orange text-te-orange hover:bg-te-orange hover:text-te-bg'
            : 'border-te-border text-te-muted cursor-not-allowed',
        ].join(' ')}
      >
        {selected ? `Register ${selected} →` : 'Select a domain'}
      </motion.button>
    </motion.div>
  );
}
