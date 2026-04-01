'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { GENERATING_STEPS } from '@/lib/mock-data';

interface PlanGeneratingProps {
  idea: string;
  onDone: () => void;
}

export default function PlanGenerating({ idea, onDone }: PlanGeneratingProps) {
  const [stepIdx, setStepIdx] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    let i = 0;
    const tick = () => {
      i++;
      if (i >= GENERATING_STEPS.length) {
        setStepIdx(i - 1);
        setDone(true);
        setTimeout(onDone, 600);
        return;
      }
      setStepIdx(i);
      setTimeout(tick, 420 + Math.random() * 280);
    };
    const timer = setTimeout(tick, 500);
    return () => clearTimeout(timer);
  }, [onDone]);

  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -40 }}
      transition={{ type: 'spring', stiffness: 400, damping: 40 }}
      className="w-full max-w-2xl mx-auto"
    >
      <div className="mb-8">
        <div className="text-[9px] uppercase tracking-[0.25em] text-te-muted mb-2">02 / ANALYZE</div>
        <h1 className="text-3xl font-light text-te-text">
          Generating<br />
          <span className="text-te-orange">LaunchScript</span>
        </h1>
      </div>

      {/* Idea echo */}
      <div className="border border-te-border bg-te-surface p-4 mb-6 text-sm text-te-muted font-mono">
        <span className="text-te-dim">INPUT  </span>
        <span className="text-te-text">{idea}</span>
      </div>

      {/* Steps */}
      <div className="space-y-2">
        {GENERATING_STEPS.map((step, i) => {
          const isActive = i === stepIdx && !done;
          const isPast   = i < stepIdx || done;
          return (
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 8 }}
              animate={{ opacity: i <= stepIdx ? 1 : 0.2, x: 0 }}
              transition={{ delay: i * 0.04, type: 'spring', stiffness: 500, damping: 50 }}
              className="flex items-center gap-3 text-sm font-mono"
            >
              <span className="w-4 text-center flex-shrink-0">
                {isPast && !isActive
                  ? <span className="text-te-green">■</span>
                  : isActive
                  ? <motion.span
                      className="text-te-orange inline-block"
                      animate={{ opacity: [1, 0, 1] }}
                      transition={{ duration: 0.7, repeat: Infinity }}
                    >▶</motion.span>
                  : <span className="text-te-dim">▪</span>}
              </span>
              <span className={
                isPast && !isActive ? 'text-te-subtle' :
                isActive ? 'text-te-text' : 'text-te-dim'
              }>
                {step}
              </span>
            </motion.div>
          );
        })}
      </div>

      {/* Progress bar */}
      <div className="mt-8 h-px bg-te-border relative overflow-hidden">
        <motion.div
          className="absolute inset-y-0 left-0 bg-te-orange"
          initial={{ width: '0%' }}
          animate={{ width: `${((stepIdx + 1) / GENERATING_STEPS.length) * 100}%` }}
          transition={{ ease: 'easeOut', duration: 0.3 }}
        />
      </div>
      <div className="flex justify-between mt-1">
        <span className="text-[10px] text-te-muted font-mono uppercase tracking-widest">ANALYZING</span>
        <span className="text-[10px] text-te-muted font-mono">
          {Math.round(((stepIdx + 1) / GENERATING_STEPS.length) * 100)}%
        </span>
      </div>
    </motion.div>
  );
}
