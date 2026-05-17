'use client';

import { useCallback, useRef } from 'react';
import { Search, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface SearchBarProps {
  value: string;
  onChange: (val: string) => void;
}

export default function SearchBar({ value, onChange }: SearchBarProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleClear = useCallback(() => {
    onChange('');
    inputRef.current?.focus();
  }, [onChange]);

  return (
    <div className="relative w-full max-w-xl mx-auto mb-8">
      <div className="relative flex items-center">
        <Search className="absolute left-4 w-4 h-4 text-text-muted pointer-events-none z-10" />
        <input
          ref={inputRef}
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Search games by name or genre..."
          className="w-full pl-11 pr-11 py-3 bg-bg-card border border-border focus:border-accent-cyan/50 rounded-xl text-text-primary placeholder:text-text-muted text-sm outline-none transition-all duration-300 focus:shadow-glow-cyan/20 font-body"
        />
        <AnimatePresence>
          {value && (
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              onClick={handleClear}
              className="absolute right-4 text-text-muted hover:text-text-primary transition-colors z-10"
            >
              <X className="w-4 h-4" />
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
