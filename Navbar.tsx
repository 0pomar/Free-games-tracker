'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Gamepad2, Menu, X, Zap, Github } from 'lucide-react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-bg-primary/90 backdrop-blur-xl border-b border-border-subtle shadow-[0_1px_0_rgba(0,217,255,0.1)]'
          : 'bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative">
              <div className="absolute inset-0 bg-accent-cyan/30 rounded-lg blur-md group-hover:blur-lg transition-all" />
              <div className="relative bg-gradient-to-br from-accent-cyan/20 to-accent-purple/20 border border-accent-cyan/30 rounded-lg p-2">
                <Gamepad2 className="w-5 h-5 text-accent-cyan" />
              </div>
            </div>
            <div>
              <span className="font-display text-text-primary font-bold text-lg tracking-tight">
                Free<span className="text-accent-cyan">Games</span>
              </span>
              <span className="block text-[10px] text-text-muted font-mono uppercase tracking-widest -mt-1">
                Tracker
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <NavLink href="/">Home</NavLink>
            <NavLink href="/#free-now">Free Now</NavLink>
            <NavLink href="/#upcoming">Upcoming</NavLink>
          </div>

          {/* Actions */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-3 py-2 text-text-secondary hover:text-text-primary transition-colors"
            >
              <Github className="w-4 h-4" />
            </a>
            <div className="flex items-center gap-2 px-3 py-1.5 bg-accent-cyan/10 border border-accent-cyan/20 rounded-full text-accent-cyan text-xs font-mono">
              <Zap className="w-3 h-3" />
              <span>Live</span>
              <span className="w-1.5 h-1.5 rounded-full bg-accent-green animate-pulse" />
            </div>
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden text-text-secondary hover:text-text-primary transition-colors p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-bg-secondary border-t border-border-subtle"
          >
            <div className="px-4 py-4 space-y-3">
              <MobileNavLink href="/" onClick={() => setMobileOpen(false)}>Home</MobileNavLink>
              <MobileNavLink href="/#free-now" onClick={() => setMobileOpen(false)}>Free Now</MobileNavLink>
              <MobileNavLink href="/#upcoming" onClick={() => setMobileOpen(false)}>Upcoming</MobileNavLink>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="text-text-secondary hover:text-text-primary text-sm font-medium transition-colors relative group"
    >
      {children}
      <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-accent-cyan group-hover:w-full transition-all duration-300" />
    </Link>
  );
}

function MobileNavLink({
  href,
  children,
  onClick,
}: {
  href: string;
  children: React.ReactNode;
  onClick?: () => void;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className="block px-4 py-3 text-text-secondary hover:text-text-primary hover:bg-bg-card rounded-lg transition-all"
    >
      {children}
    </Link>
  );
}
