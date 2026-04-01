'use client';

import { useState, useCallback } from 'react';
import { AnimatePresence } from 'framer-motion';
import Link from 'next/link';

import StepBar from '@/components/StepBar';
import IdeaInput      from '@/components/steps/IdeaInput';
import PlanGenerating from '@/components/steps/PlanGenerating';
import NameReview     from '@/components/steps/NameReview';
import DomainPicker   from '@/components/steps/DomainPicker';
import ScriptPreview  from '@/components/steps/ScriptPreview';
import LaunchTerminal from '@/components/steps/LaunchTerminal';
import MissionComplete from '@/components/steps/MissionComplete';

import type { StepId, LaunchScript, NameOption } from '@/lib/types';

export default function Home() {
  const [step, setStep] = useState<StepId>('IDEA');
  const [idea, setIdea]       = useState('');
  const [appName, setAppName] = useState<NameOption | null>(null);
  const [domain, setDomain]   = useState<string | null>(null);
  const [script, setScript]   = useState<LaunchScript | null>(null);

  const handleIdeaSubmit = (submitted: string) => {
    setIdea(submitted);
    setStep('GENERATING');
  };

  const handleGeneratingDone = useCallback(() => setStep('NAME'), []);

  const handleNameConfirm = (name: NameOption) => {
    setAppName(name);
    setStep('DOMAIN');
  };

  const handleDomainConfirm = (d: string) => {
    setDomain(d);
    setStep('SCRIPT');
  };

  const handleLaunch = (s: LaunchScript) => {
    setScript(s);
    setStep('EXECUTING');
  };

  const handleLaunchComplete = useCallback(() => setStep('COMPLETE'), []);

  const handleReset = () => {
    setStep('IDEA');
    setIdea('');
    setAppName(null);
    setDomain(null);
    setScript(null);
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Top bar */}
      <header className="border-b border-te-border bg-te-bg flex-shrink-0">
        <div className="max-w-2xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-te-orange font-mono font-medium text-sm tracking-wide">◈ LAUNCHSHIP</span>
            <span className="text-[9px] uppercase tracking-widest text-te-dim font-mono hidden sm:block">
              PROTOTYPE
            </span>
          </div>
          <Link
            href="/settings"
            className="text-[10px] uppercase tracking-widest text-te-muted font-mono
                       hover:text-te-text transition-colors flex items-center gap-1.5"
          >
            <span className="w-1.5 h-1.5 rounded-sm bg-te-dim" />
            SETTINGS
          </Link>
        </div>

        {/* Step bar */}
        {step !== 'COMPLETE' && (
          <div className="max-w-2xl mx-auto px-6 pb-3">
            <StepBar current={step} />
          </div>
        )}
      </header>

      {/* Main content */}
      <main className="flex-1 flex items-start justify-center px-6 py-12 overflow-y-auto">
        <div className="w-full max-w-2xl">
          <AnimatePresence mode="wait">
            {step === 'IDEA' && (
              <IdeaInput key="IDEA" onSubmit={handleIdeaSubmit} />
            )}
            {step === 'GENERATING' && (
              <PlanGenerating key="GENERATING" idea={idea} onDone={handleGeneratingDone} />
            )}
            {step === 'NAME' && (
              <NameReview key="NAME" onConfirm={handleNameConfirm} />
            )}
            {step === 'DOMAIN' && appName && (
              <DomainPicker key="DOMAIN" appName={appName} onConfirm={handleDomainConfirm} />
            )}
            {step === 'SCRIPT' && appName && domain && (
              <ScriptPreview key="SCRIPT" appName={appName} domain={domain} onLaunch={handleLaunch} />
            )}
            {step === 'EXECUTING' && script && domain && (
              <LaunchTerminal key="EXECUTING" script={script} domain={domain} onComplete={handleLaunchComplete} />
            )}
            {step === 'COMPLETE' && script && appName && domain && (
              <MissionComplete key="COMPLETE" script={script} appName={appName} domain={domain} onReset={handleReset} />
            )}
          </AnimatePresence>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-te-border flex-shrink-0">
        <div className="max-w-2xl mx-auto px-6 py-3 flex items-center justify-between">
          <span className="text-[10px] font-mono text-te-dim uppercase tracking-widest">
            EXECUTION MOCKED — PROTOTYPE
          </span>
          <span className="text-[10px] font-mono text-te-dim">v0.1.0</span>
        </div>
      </footer>
    </div>
  );
}
