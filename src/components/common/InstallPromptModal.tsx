import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, X, Smartphone, Share } from 'lucide-react';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

export const InstallPromptModal: React.FC = () => {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isIos, setIsIos] = useState(false);

  useEffect(() => {
    // Register Service Worker for PWA installability
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js').catch(() => {});
    }

    // Check if already installed as standalone app
    const isStandalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      (window.navigator as unknown as { standalone?: boolean }).standalone === true;

    if (isStandalone || sessionStorage.getItem('tempo-install-dismissed')) {
      return;
    }

    // Detect iOS Safari
    const ua = window.navigator.userAgent.toLowerCase();
    const iosDevice = /iphone|ipad|ipod/.test(ua);
    if (iosDevice) {
      setIsIos(true);
      setIsVisible(true);
      return;
    }

    // Listen for Android/Desktop Chrome install prompt
    const handleBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
      setIsVisible(true);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstall);
    return () => window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
  }, []);

  const handleInstall = async () => {
    if (!deferredPrompt) return;
    await deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      setIsVisible(false);
    }
    setDeferredPrompt(null);
  };

  const handleDismiss = () => {
    sessionStorage.setItem('tempo-install-dismissed', '1');
    setIsVisible(false);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 pointer-events-none">
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.95 }}
            className="pointer-events-auto w-full max-w-sm rounded-3xl bg-[#1F293D] border border-[#C9F48A]/30 p-5 shadow-2xl space-y-4"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <img
                  src="/logo.jpg"
                  alt="Tempo"
                  className="w-12 h-12 rounded-2xl object-cover border border-white/15"
                />
                <div>
                  <h3 className="text-base font-extrabold text-white flex items-center gap-1.5">
                    <Smartphone className="w-4 h-4 text-[#C9F48A]" />
                    Install Tempo App
                  </h3>
                  <p className="text-xs text-[#A8B3C7] mt-0.5">
                    Add to your home screen for fast offline access
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleDismiss}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition"
                aria-label="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {isIos ? (
              <div className="p-3 rounded-2xl bg-black/20 border border-white/10 text-xs text-slate-200 flex items-center gap-2.5">
                <Share className="w-4 h-4 text-[#C9F48A] shrink-0" />
                <span>
                  Tap <strong>Share</strong> in Safari, then choose{' '}
                  <strong>Add to Home Screen</strong>.
                </span>
              </div>
            ) : (
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleDismiss}
                  className="flex-1 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-bold text-slate-300 transition"
                >
                  Later
                </button>
                <button
                  type="button"
                  onClick={handleInstall}
                  className="flex-1 py-2.5 rounded-xl bg-[#C9F48A] text-[#1B2435] text-xs font-extrabold flex items-center justify-center gap-1.5 hover:brightness-105 transition"
                >
                  <Download className="w-4 h-4" />
                  Install App
                </button>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
