'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import LED from '@/components/LED';
import MonoCard from '@/components/MonoCard';

interface IdeaInputProps {
  onSubmit: (idea: string) => void;
}

export default function IdeaInput({ onSubmit }: IdeaInputProps) {
  const [idea, setIdea] = useState('');

  const handleSubmit = () => {
    const trimmed = idea.trim();
    if (trimmed.length < 5) return;
    onSubmit(trimmed);
  };

  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) handleSubmit();
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -40 }}
      transition={{ type: 'spring', stiffness: 400, damping: 40 }}
      className="w-full max-w-2xl mx-auto"
    >
      {/* Step header */}
      <div className="mb-8">
        <div className="text-[9px] uppercase tracking-[0.25em] text-te-muted mb-2">01 / DESCRIBE</div>
        <h1 className="text-3xl font-light text-te-text leading-tight">
          What are you<br />
          <span className="text-te-orange">building?</span>
        </h1>
      </div>

      {/* Input card */}
      <MonoCard label="IDEA" className="mb-6 mt-6">
        <div className="p-4">
          <textarea
            autoFocus
            value={idea}
            onChange={e => setIdea(e.target.value)}
            onKeyDown={handleKey}
            placeholder="grant counseling for Dubai startups..."
            rows={4}
            className={[
              'w-full bg-transparent text-te-text text-sm font-mono',
              'placeholder:text-te-dim resize-none outline-none',
              'leading-relaxed',
            ].join(' ')}
          />
          <div className="flex items-center justify-between mt-3 pt-3 border-t border-te-border">
            <LED
              color={idea.trim().length > 4 ? 'orange' : 'dim'}
              pulse={idea.trim().length > 4}
              label={idea.trim().length > 4 ? 'READY' : 'WAITING FOR INPUT'}
            />
            <span className="text-[10px] text-te-muted">⌘↵ to generate</span>
          </div>
        </div>
      </MonoCard>

      {/* Submit */}
      <motion.button
        onClick={handleSubmit}
        disabled={idea.trim().length < 5}
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.99 }}
        className={[
          'w-full py-3 px-6 border font-mono text-xs uppercase tracking-[0.2em]',
          'transition-colors duration-150',
          idea.trim().length >= 5
            ? 'border-te-orange text-te-orange hover:bg-te-orange hover:text-te-bg'
            : 'border-te-border text-te-muted cursor-not-allowed',
        ].join(' ')}
      >
        Generate LaunchScript →
      </motion.button>

      {/* Examples */}
      <div className="mt-6">
        <div className="text-[9px] uppercase tracking-[0.2em] text-te-muted mb-3">EXAMPLES</div>
        <div className="flex flex-wrap gap-2">
          {[
            'AI meal planner for gym-goers',
            'B2B invoicing for freelancers in MENA',
            'Carbon tracking for SMEs',
          ].map(ex => (
            <button
              key={ex}
              onClick={() => setIdea(ex)}
              className="text-[11px] font-mono text-te-muted border border-te-border px-3 py-1.5
                         hover:border-te-subtle hover:text-te-text transition-colors"
            >
              {ex}
            </button>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
