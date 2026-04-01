import clsx from 'clsx';
import type { ReactNode } from 'react';

interface MonoCardProps {
  children: ReactNode;
  className?: string;
  label?: string;
  accent?: boolean;
}

export default function MonoCard({ children, className, label, accent }: MonoCardProps) {
  return (
    <div
      className={clsx(
        'border bg-te-surface relative',
        accent ? 'border-te-orange' : 'border-te-border',
        className
      )}
    >
      {label && (
        <div
          className={clsx(
            'absolute -top-px left-4 px-2 text-[9px] uppercase tracking-[0.2em] font-mono',
            'bg-te-surface border-x border-t',
            accent ? 'border-te-orange text-te-orange' : 'border-te-border text-te-muted',
            '-translate-y-full'
          )}
        >
          {label}
        </div>
      )}
      {children}
    </div>
  );
}
