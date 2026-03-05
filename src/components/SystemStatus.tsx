import React, { useState, useEffect } from 'react';
import { ShieldCheck, ShieldAlert, Activity } from 'lucide-react';

export const SystemStatus = () => {
  const [status, setStatus] = useState<'loading' | 'healthy' | 'error'>('loading');

  useEffect(() => {
    const checkHealth = async () => {
      try {
        const res = await fetch('/api/health');
        if (res.ok) {
          setStatus('healthy');
        } else {
          setStatus('error');
        }
      } catch (err) {
        setStatus('error');
      }
    };

    checkHealth();
    const interval = setInterval(checkHealth, 30000); // Check every 30 seconds
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10">
      {status === 'loading' && (
        <>
          <Activity size={12} className="text-accent animate-pulse" />
          <span className="text-[10px] font-mono text-accent/60 uppercase tracking-wider">Checking...</span>
        </>
      )}
      {status === 'healthy' && (
        <>
          <ShieldCheck size={12} className="text-emerald-400" />
          <span className="text-[10px] font-mono text-emerald-400/80 uppercase tracking-wider">Self-Healing Active</span>
        </>
      )}
      {status === 'error' && (
        <>
          <ShieldAlert size={12} className="text-rose-400" />
          <span className="text-[10px] font-mono text-rose-400/80 uppercase tracking-wider">Recovery Mode</span>
        </>
      )}
    </div>
  );
};
