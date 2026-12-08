import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, Timer } from 'lucide-react';
import { usePomodoroStore } from '../../store/usePomodoroStore';
import { useAppStore } from '../../store/useAppStore';

export const FloatingPomodoroPill: React.FC = () => {
  const { activeTab, setActiveTab } = useAppStore();
  const { isRunning, timeLeft, mode, startTimer, pauseTimer } = usePomodoroStore();

  // Show only when timer is running and user is on another tab
  const shouldShow = isRunning && activeTab !== 'pomodoro';

  const mins = Math.floor(timeLeft / 60);
  const secs = timeLeft % 60;
  const formatted = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;

  return (
    <AnimatePresence>
      {shouldShow && (
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.9 }}
          className="fixed bottom-20 lg:bottom-6 right-4 lg:right-6 z-40 flex items-center gap-2.5 px-3.5 py-2 rounded-full bg-[#1F293D]/95 backdrop-blur-xl border border-[#C9F48A]/40 shadow-2xl"
        >
          <button
            type="button"
            onClick={() => setActiveTab('pomodoro')}
            className="flex items-center gap-2 text-left"
            title="Open Pomodoro"
          >
            <Timer className="w-4 h-4 text-[#C9F48A] animate-pulse" />
            <span className="text-xs font-extrabold text-white tabular-nums">{formatted}</span>
            <span className="text-[10px] font-semibold text-[#A8B3C7] uppercase">
              {mode === 'work' ? 'Focus' : 'Break'}
            </span>
          </button>
          <button
            type="button"
            onClick={isRunning ? pauseTimer : startTimer}
            className="w-7 h-7 rounded-full bg-[#C9F48A] text-[#1B2435] flex items-center justify-center hover:brightness-105 transition"
            title={isRunning ? 'Pause' : 'Resume'}
          >
            {isRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 ml-0.5" />}
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
