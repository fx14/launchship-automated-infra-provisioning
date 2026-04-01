'use client';

import { motion } from 'framer-motion';
import clsx from 'clsx';
import type { StepId } from '@/lib/types';

const STEPS: { id: StepId; label: string }[] = [
  { id: 'IDEA',      label: 'IDEA'   },
  { id: 'NAME',      label: 'NAME'   },
  { id: 'DOMAIN',    label: 'DOMAIN' },
  { id: 'SCRIPT',    label: 'SCRIPT' },
  { id: 'EXECUTING', label: 'LAUNCH' },
];

const STEP_ORDER: StepId[] = ['IDEA', 'GENERATING', 'NAME', 'DOMAIN', 'SCRIPT', 'EXECUTING', 'COMPLETE'];

function stepIndex(id: StepId) {
  return STEP_ORDER.indexOf(id);
}

export default function StepBar({ current }: { current: StepId }) {
  const currentIdx = stepIndex(current);

  return (
    <div className="flex items-center gap-0 w-full">
      {STEPS.map((step, i) => {
        const stepIdx = stepIndex(step.id);
        const isDone    = currentIdx > stepIdx;
        const isActive  = currentIdx === stepIdx ||
          (step.id === 'IDEA' && current === 'GENERATING') ||
          (step.id === 'EXECUTING' && current === 'COMPLETE');

        return (
          <div key={step.id} className="flex items-center flex-1 min-w-0">
            <div className="flex flex-col items-center gap-1 px-2 py-1 min-w-0">
              <span
                className={clsx(
                  'text-[9px] uppercase tracking-[0.18em] font-mono truncate transition-colors duration-300',
                  isDone   && 'text-te-green',
                  isActive && 'text-te-orange',
                  !isDone && !isActive && 'text-te-muted'
                )}
              >
                {step.label}
              </span>
              <motion.span
                className={clsx(
                  'w-1.5 h-1.5 rounded-sm transition-colors duration-300',
                  isDone   && 'bg-te-green',
                  isActive && 'bg-te-orange',
                  !isDone && !isActive && 'bg-te-dim'
                )}
                animate={isActive ? { opacity: [1, 0.4, 1] } : {}}
                transition={isActive ? { duration: 1.2, repeat: Infinity, ease: 'easeInOut' } : {}}
              />
            </div>
            {i < STEPS.length - 1 && (
              <div className="flex-1 h-px bg-te-border mx-1" />
            )}
          </div>
        );
      })}
    </div>
  );
}
