import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Keyboard, X, Palette } from 'lucide-react';

const SHORTCUTS = [
  { keys: 'Ctrl + K', desc: 'Open Quick Command Palette & Voice-to-Task' },
  { keys: '?', desc: 'Open Keyboard Shortcuts & Accent Themes' },
  { keys: '↑ / ↓', desc: 'Navigate Command Palette items' },
  { keys: 'Enter', desc: 'Execute selected command / Add task' },
  { keys: 'Esc', desc: 'Close active modal or palette' },
];

const ACCENTS = [
  { name: 'Lime', color: '#C9F48A' },
  { name: 'Ocean', color: '#38BDF8' },
  { name: 'Coral', color: '#FB7185' },
  { name: 'Lavender', color: '#C084FC' },
];

export const KeyboardShortcutsModal: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [accent, setAccent] = useState(() => localStorage.getItem('tempo-accent') || '#C9F48A');

  useEffect(() => {
    document.documentElement.style.setProperty('--tempo-accent', accent);
    localStorage.setItem('tempo-accent', accent);
  }, [accent]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTyping =
        target &&
        (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable);
      if (e.key === '?' && !isTyping) {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      } else if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="relative w-full max-w-md rounded-2xl bg-[#1F293D] border border-white/10 p-5 shadow-2xl space-y-5"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-base font-extrabold text-white flex items-center gap-2">
                <Keyboard className="w-5 h-5 text-[#C9F48A]" />
                Shortcuts & Accent Theme
              </h3>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2">
              {SHORTCUTS.map((s) => (
                <div
                  key={s.keys}
                  className="flex items-center justify-between py-2 px-3 rounded-xl bg-black/20 border border-white/5"
                >
                  <span className="text-xs text-slate-300">{s.desc}</span>
                  <kbd className="px-2 py-0.5 text-[11px] font-bold text-[#C9F48A] bg-white/10 rounded border border-white/10">
                    {s.keys}
                  </kbd>
                </div>
              ))}
            </div>

            <div className="pt-2 border-t border-white/10 space-y-2.5">
              <span className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
                <Palette className="w-4 h-4 text-[#C9F48A]" />
                Accent Color Preference
              </span>
              <div className="flex items-center gap-2.5">
                {ACCENTS.map((a) => (
                  <button
                    key={a.name}
                    type="button"
                    onClick={() => setAccent(a.color)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition ${
                      accent === a.color
                        ? 'border-white text-white bg-white/10'
                        : 'border-white/10 text-slate-300 hover:bg-white/5'
                    }`}
                  >
                    <span
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: a.color }}
                    />
                    {a.name}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
