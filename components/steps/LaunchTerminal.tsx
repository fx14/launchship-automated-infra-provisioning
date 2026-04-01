'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { executeLaunch } from '@/lib/mock-executor';
import type { LaunchScript, LogLine } from '@/lib/types';

interface LaunchTerminalProps {
  script: LaunchScript;
  domain: string;
  onComplete: () => void;
}

export default function LaunchTerminal({ script, domain, onComplete }: LaunchTerminalProps) {
  const [lines, setLines] = useState<Map<string, LogLine>>(new Map());
  const [orderedIds, setOrderedIds] = useState<string[]>([]);
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const TOTAL = 14; // matches STEPS in mock-executor

  useEffect(() => {
    let active = true;
    async function run() {
      let stepsDone = 0;
      for await (const line of executeLaunch(script.slug, domain)) {
        if (!active) break;
        setLines(prev => {
          const next = new Map(prev);
          next.set(line.id, line);
          return next;
        });
        setOrderedIds(prev =>
          prev.includes(line.id) ? prev : [...prev, line.id]
        );
        if (line.status === 'done') {
          stepsDone++;
          setProgress(Math.min(100, Math.round((stepsDone / TOTAL) * 100)));
        }
        if (line.status === 'final') {
          setProgress(100);
          setDone(true);
          setTimeout(onComplete, 1200);
        }
      }
    }
    run();
    return () => { active = false; };
  }, [script.slug, domain, onComplete]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [orderedIds]);

  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -40 }}
      transition={{ type: 'spring', stiffness: 400, damping: 40 }}
      className="w-full max-w-2xl mx-auto"
    >
      <div className="mb-6">
        <div className="text-[9px] uppercase tracking-[0.25em] text-te-muted mb-2">06 / LAUNCH</div>
        <h1 className="text-3xl font-light text-te-text">
          {done ? 'Mission' : 'Launching'}<br />
          <span className="text-te-orange">{done ? 'complete' : script.slug}</span>
        </h1>
      </div>

      {/* Terminal */}
      <div className="border border-te-border bg-[#0a0a0a]">
        {/* Terminal header */}
        <div className="flex items-center gap-2 px-4 py-2 border-b border-te-border">
          <div className="w-2 h-2 rounded-full bg-te-red opacity-70" />
          <div className="w-2 h-2 rounded-full bg-yellow-500 opacity-70" />
          <div className="w-2 h-2 rounded-full bg-te-green opacity-70" />
          <span className="text-[10px] font-mono text-te-muted ml-2">
            launchship deploy {script.slug}
          </span>
        </div>

        {/* Log output */}
        <div className="p-4 h-72 overflow-y-auto font-mono text-[12px] space-y-1 scrollbar-none">
          <div className="text-te-muted mb-3">
            <span className="text-te-orange">$</span>{' '}
            <span className="text-te-subtle">launchship deploy {script.slug} --domain {domain}</span>
          </div>

          <AnimatePresence initial={false}>
            {orderedIds.map(id => {
              const line = lines.get(id);
              if (!line) return null;
              return (
                <motion.div
                  key={id}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ type: 'spring', stiffness: 600, damping: 50 }}
                  className="flex items-start gap-2"
                >
                  {line.status === 'final' ? (
                    <span className="text-te-orange font-bold">■</span>
                  ) : line.status === 'done' ? (
                    <span className="text-te-green">■</span>
                  ) : (
                    <motion.span
                      className="text-te-orange"
                      animate={{ opacity: [1, 0.2, 1] }}
                      transition={{ duration: 0.8, repeat: Infinity }}
                    >▶</motion.span>
                  )}
                  <span className={
                    line.status === 'final'
                      ? 'text-te-orange font-medium'
                      : line.status === 'done'
                      ? 'text-te-subtle'
                      : 'text-te-text'
                  }>
                    {line.text}
                  </span>
                </motion.div>
              );
            })}
          </AnimatePresence>

          <div ref={bottomRef} />
        </div>

        {/* Progress bar */}
        <div className="px-4 pb-4">
          <div className="h-px bg-te-border relative overflow-hidden mb-1">
            <motion.div
              className="absolute inset-y-0 left-0 bg-te-orange"
              animate={{ width: `${progress}%` }}
              transition={{ ease: 'easeOut', duration: 0.4 }}
            />
          </div>
          <div className="flex justify-between">
            <span className="text-[10px] font-mono text-te-muted uppercase tracking-widest">
              {done ? 'COMPLETE' : 'DEPLOYING'}
            </span>
            <span className="text-[10px] font-mono text-te-muted">{progress}%</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
