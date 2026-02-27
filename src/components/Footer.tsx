import React from 'react';
import { BRAND } from '../constants';

export const Footer = () => {
  return (
    <footer className="bg-bg border-t border-white/5 py-12">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          <div className="flex flex-col">
            <span className="font-display font-bold text-lg">{BRAND.name} · {BRAND.tagline}</span>
            <span className="text-sm text-accent/60">AIQ Labs. Små systemer. Klar retning.</span>
          </div>

          <div className="flex flex-wrap gap-x-8 gap-y-4 text-sm text-accent/60">
            <a href="mailto:ulises@aiq-labs.com" className="hover:text-accent-strong transition-colors">ulises@aiq-labs.com</a>
            <a href="https://www.aiq-labs.com" target="_blank" rel="noreferrer" className="hover:text-accent-strong transition-colors">aiq-labs.com</a>
            <a href="https://github.com/aiulises" target="_blank" rel="noreferrer" className="hover:text-accent-strong transition-colors">GitHub</a>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/5 text-[10px] uppercase tracking-widest text-accent/30 text-center">
          © {new Date().getFullYear()} AIQ Labs. Alle rettigheder forbeholdes.
        </div>
      </div>
    </footer>
  );
};
