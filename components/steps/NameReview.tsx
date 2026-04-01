'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { MOCK_NAMES } from '@/lib/mock-data';
import type { NameOption } from '@/lib/types';
import LED from '@/components/LED';
import MonoCard from '@/components/MonoCard';

interface NameReviewProps {
  onConfirm: (name: NameOption) => void;
}

export default function NameReview({ onConfirm }: NameReviewProps) {
  const [selected, setSelected] = useState<number>(0);
  const [customMode, setCustomMode] = useState(false);
  const [customName, setCustomName] = useState('');
  const [customTagline, setCustomTagline] = useState('');

  const handleConfirm = () => {
    if (customMode) {
      if (!customName.trim()) return;
      onConfirm({ name: customName.trim(), tagline: customTagline.trim() });
    } else {
      onConfirm(MOCK_NAMES[selected]);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -40 }}
      transition={{ type: 'spring', stiffness: 400, damping: 40 }}
      className="w-full max-w-2xl mx-auto"
    >
      <div className="mb-8">
        <div className="text-[9px] uppercase tracking-[0.25em] text-te-muted mb-2">03 / NAME</div>
        <h1 className="text-3xl font-light text-te-text">
          Select a<br />
          <span className="text-te-orange">name</span>
        </h1>
      </div>

      {/* Name options */}
      {!customMode && (
        <div className="space-y-2 mb-6">
          {MOCK_NAMES.map((n, i) => (
            <motion.button
              key={n.name}
              onClick={() => setSelected(i)}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08, type: 'spring', stiffness: 500 }}
              className={[
                'w-full text-left p-4 border transition-colors duration-150',
                'flex items-center gap-4 group',
                selected === i
                  ? 'border-te-orange bg-te-surface'
                  : 'border-te-border hover:border-te-subtle',
              ].join(' ')}
            >
              <div className={[
                'w-1 h-full self-stretch flex-shrink-0 transition-colors',
                selected === i ? 'bg-te-orange' : 'bg-te-border group-hover:bg-te-dim',
              ].join(' ')} />
              <div className="flex-1 min-w-0">
                <div className={[
                  'text-sm font-mono font-medium transition-colors',
                  selected === i ? 'text-te-orange' : 'text-te-text',
                ].join(' ')}>
                  {n.name}
                </div>
                <div className="text-[11px] text-te-muted mt-0.5 font-mono">{n.tagline}</div>
              </div>
              <LED color={selected === i ? 'orange' : 'dim'} />
            </motion.button>
          ))}
        </div>
      )}

      {/* Custom name input */}
      {customMode && (
        <MonoCard label="CUSTOM NAME" className="mb-6 mt-6">
          <div className="p-4 space-y-3">
            <div>
              <div className="text-[9px] uppercase tracking-widest text-te-muted mb-1.5">APP NAME</div>
              <input
                autoFocus
                value={customName}
                onChange={e => setCustomName(e.target.value)}
                placeholder="My App Name"
                className="w-full bg-transparent text-te-text text-sm font-mono outline-none placeholder:text-te-dim"
              />
            </div>
            <div className="border-t border-te-border pt-3">
              <div className="text-[9px] uppercase tracking-widest text-te-muted mb-1.5">TAGLINE</div>
              <input
                value={customTagline}
                onChange={e => setCustomTagline(e.target.value)}
                placeholder="A short description..."
                className="w-full bg-transparent text-te-text text-sm font-mono outline-none placeholder:text-te-dim"
              />
            </div>
          </div>
        </MonoCard>
      )}

      {/* Actions */}
      <div className="flex gap-3">
        <button
          onClick={() => setCustomMode(!customMode)}
          className="flex-1 py-3 px-4 border border-te-border text-te-muted font-mono text-xs
                     uppercase tracking-[0.15em] hover:border-te-subtle hover:text-te-text
                     transition-colors"
        >
          {customMode ? '← Suggestions' : 'Custom name'}
        </button>
        <motion.button
          onClick={handleConfirm}
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.99 }}
          className="flex-1 py-3 px-4 border border-te-orange text-te-orange font-mono text-xs
                     uppercase tracking-[0.15em] hover:bg-te-orange hover:text-te-bg
                     transition-colors"
        >
          Confirm name →
        </motion.button>
      </div>
    </motion.div>
  );
}
