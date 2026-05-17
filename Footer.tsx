import Link from 'next/link';
import { Gamepad2, Github, Heart, Zap } from 'lucide-react';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative mt-24 border-t border-border-subtle bg-bg-secondary">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-px bg-gradient-to-r from-transparent via-accent-cyan/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-gradient-to-br from-accent-cyan/20 to-accent-purple/20 border border-accent-cyan/30 rounded-lg p-2">
                <Gamepad2 className="w-5 h-5 text-accent-cyan" />
              </div>
              <div>
                <span className="font-display text-text-primary font-bold text-lg">
                  Free<span className="text-accent-cyan">Games</span> Tracker
                </span>
              </div>
            </div>
            <p className="text-text-secondary text-sm leading-relaxed">
              Track free and heavily discounted games from Epic Games Store and Steam. Never miss a free game again.
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-text-primary font-semibold text-sm uppercase tracking-wider mb-4">Platforms</h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="https://store.epicgames.com/en-US/free-games"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-text-secondary hover:text-accent-cyan text-sm transition-colors"
                >
                  Epic Games Store
                </a>
              </li>
              <li>
                <a
                  href="https://store.steampowered.com/search/?maxprice=free&specials=1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-text-secondary hover:text-accent-cyan text-sm transition-colors"
                >
                  Steam Store
                </a>
              </li>
            </ul>
          </div>

          {/* GitHub */}
          <div>
            <h3 className="text-text-primary font-semibold text-sm uppercase tracking-wider mb-4">Open Source</h3>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 bg-bg-card hover:bg-bg-elevated border border-border text-text-secondary hover:text-text-primary rounded-lg text-sm transition-all group"
            >
              <Github className="w-4 h-4" />
              <span>View on GitHub</span>
            </a>
            <div className="mt-4 flex items-center gap-2 text-xs text-text-muted">
              <Zap className="w-3 h-3 text-accent-cyan" />
              <span>Data refreshes every hour</span>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-border-subtle flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-text-muted text-sm flex items-center gap-1">
            © {year} FreeGames Tracker. Made with <Heart className="w-3 h-3 text-accent-red fill-accent-red" /> for gamers.
          </p>
          <p className="text-text-muted text-xs">
            Not affiliated with Epic Games or Valve Corporation.
          </p>
        </div>
      </div>
    </footer>
  );
}
