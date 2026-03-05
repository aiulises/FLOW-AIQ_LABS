import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { BRAND, NAV_LINKS } from '../constants';
import { cn } from '../lib/utils';
import { SystemStatus } from './SystemStatus';

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const topLinks = [
    { name: 'GitHub', url: 'https://github.com/aiulises' },
    { name: 'AIQ Labs', url: 'https://aiq-labs.com/' },
    { name: 'AIQ Hair', url: 'https://aiqhair.com/' },
    { name: 'AI Catfish', url: 'https://aicatfishhub.com/' }
  ];

  return (
    <header className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
      scrolled ? "bg-bg/90 backdrop-blur-md border-b border-white/10" : "bg-transparent"
    )}>
      {/* Top Glowing Bar */}
      <div className="w-full border-b border-white/10 bg-bg-2/80 py-2 overflow-x-auto hide-scrollbar">
        <div className="container-custom flex items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <SystemStatus />
          </div>
          <div className="flex items-center gap-3 sm:gap-6 min-w-max sm:min-w-0">
            {topLinks.map(link => (
              <a
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noreferrer"
                className="text-[10px] sm:text-xs font-mono text-accent-strong px-3 py-1.5 rounded-full border border-white/20 glow-badge bg-white/5 whitespace-nowrap"
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <nav className="h-[56px] md:h-[64px] flex items-center">
        <div className="container-custom w-full flex items-center justify-between">
          <Link to="/" className="flex flex-col">
            <span className="font-display font-bold text-xl leading-none">{BRAND.name}</span>
            <span className="text-[10px] tracking-[0.2em] font-mono text-accent/70 uppercase">{BRAND.tagline}</span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              link.href.startsWith('/#') ? (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm font-medium transition-colors hover:text-accent-strong text-muted-on-dark"
                >
                  {link.label}
                </a>
              ) : (
                <Link
                  key={link.href}
                  to={link.href}
                  className={cn(
                    "text-sm font-medium transition-colors hover:text-accent-strong",
                    location.pathname === link.href ? "text-accent-strong" : "text-muted-on-dark"
                  )}
                >
                  {link.label}
                </Link>
              )
            ))}
            <a
              href="https://calendar.app.google/MUnZ2tgKPHUAPTKFA"
              target="_blank" rel="noreferrer"
              className="bg-surface-light text-bg px-5 py-2 rounded-md text-sm font-semibold hover:bg-accent transition-colors"
            >
              Book 15 min intro
            </a>
          </div>

          {/* Mobile Trigger */}
          <button
            className="md:hidden p-2 text-surface-light"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Åbn menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="fixed inset-0 bg-bg z-40 md:hidden flex flex-col pt-[100px]"
          >
            <div className="absolute top-0 left-0 right-0 flex items-center justify-between p-6 border-b border-white/10 bg-bg">
              <div className="flex flex-col">
                <span className="font-display font-bold text-xl leading-none">{BRAND.name}</span>
                <span className="text-[10px] tracking-[0.2em] font-mono text-accent/70 uppercase">{BRAND.tagline}</span>
              </div>
              <button onClick={() => setIsOpen(false)} className="p-2">
                <X size={24} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-6 mt-16">
              {NAV_LINKS.map((link) => (
                link.href.startsWith('/#') ? (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="text-2xl font-display font-semibold flex items-center justify-between group"
                  >
                    {link.label}
                    <ChevronRight className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                ) : (
                  <Link
                    key={link.href}
                    to={link.href}
                    onClick={() => setIsOpen(false)}
                    className="text-2xl font-display font-semibold flex items-center justify-between group"
                  >
                    {link.label}
                    <ChevronRight className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                )
              ))}
            </div>

            <div className="p-6 border-t border-white/10 flex flex-col gap-4">
              <a
                href="https://calendar.app.google/MUnZ2tgKPHUAPTKFA"
                target="_blank" rel="noreferrer"
                className="w-full bg-surface-light text-bg h-12 flex items-center justify-center rounded-md font-semibold"
              >
                Book 15 min intro
              </a>
              <a
                href="https://github.com/aiulises"
                target="_blank"
                rel="noreferrer"
                className="w-full border border-white/20 text-surface-light h-12 flex items-center justify-center rounded-md font-semibold"
              >
                Se GitHub
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
