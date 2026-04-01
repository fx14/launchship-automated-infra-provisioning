'use client';

import { motion } from 'framer-motion';
import clsx from 'clsx';

type LEDColor = 'orange' | 'green' | 'red' | 'dim';

interface LEDProps {
  color?: LEDColor;
  pulse?: boolean;
  label?: string;
}

const colors: Record<LEDColor, string> = {
  orange: 'bg-te-orange shadow-[0_0_6px_#ff6600]',
  green:  'bg-te-green  shadow-[0_0_6px_#22c55e]',
  red:    'bg-te-red    shadow-[0_0_6px_#ef4444]',
  dim:    'bg-te-dim',
};

export default function LED({ color = 'dim', pulse = false, label }: LEDProps) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <motion.span
        className={clsx('inline-block w-2 h-2 rounded-sm flex-shrink-0', colors[color])}
        animate={pulse ? { opacity: [1, 0.3, 1] } : {}}
        transition={pulse ? { duration: 1.2, repeat: Infinity, ease: 'easeInOut' } : {}}
      />
      {label && (
        <span className="text-[10px] uppercase tracking-widest text-te-muted font-mono">
          {label}
        </span>
      )}
    </span>
  );
}
