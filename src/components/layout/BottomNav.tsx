import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Home, CheckSquare, Clock, Timer, Plus, Settings, LayoutGrid, BarChart3, CalendarClock, Target, StickyNote } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';

export const BottomNav: React.FC = () => {
  const { activeTab, setActiveTab, toggleQuickAdd, toggleSettings } = useAppStore();
  const [isMoreOpen, setIsMoreOpen] = useState(false);

  const moreItems: { id: 'analytics' | 'timeline' | 'goals' | 'notes'; label: string; icon: React.ReactNode }[] = [
    { id: 'analytics', label: 'Analytics & XP', icon: <BarChart3 className="w-4 h-4 text-[#C9F48A]" /> },
    { id: 'timeline', label: 'Time Blocking', icon: <CalendarClock className="w-4 h-4 text-sky-400" /> },
    { id: 'goals', label: 'Goals', icon: <Target className="w-4 h-4 text-amber-400" /> },
    { id: 'notes', label: 'Brain Dump', icon: <StickyNote className="w-4 h-4 text-emerald-400" /> },
  ];

  const isMoreActive = ['analytics', 'timeline', 'goals', 'notes'].includes(activeTab);

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-[#1B2435]/90 backdrop-blur-2xl border-t border-white/10 px-1 sm:px-4 py-2 flex items-center justify-around shadow-2xl">
      {/* Home Tab */}
      <button
        onClick={() => setActiveTab('home')}
        className={`relative flex flex-col items-center gap-1 text-[10px] font-bold py-1.5 px-1.5 sm:px-3 rounded-2xl transition-all ${
          activeTab === 'home' ? 'text-[#C9F48A]' : 'text-[#A8B3C7] hover:text-white'
        }`}
      >
        {activeTab === 'home' && (
          <motion.div
            layoutId="activeBottomTab"
            className="absolute inset-0 bg-white/10 rounded-2xl"
            transition={{ type: 'spring', stiffness: 400, damping: 30 }}
          />
        )}
        <Home className="relative z-10 w-5 h-5" />
        <span className="relative z-10">Home</span>
      </button>

      {/* Tasks Tab */}
      <button
        onClick={() => setActiveTab('tasks')}
        className={`relative flex flex-col items-center gap-1 text-[10px] font-bold py-1.5 px-1.5 sm:px-3 rounded-2xl transition-all ${
          activeTab === 'tasks' ? 'text-[#C9F48A]' : 'text-[#A8B3C7] hover:text-white'
        }`}
      >
        {activeTab === 'tasks' && (
          <motion.div
            layoutId="activeBottomTab"
            className="absolute inset-0 bg-white/10 rounded-2xl"
            transition={{ type: 'spring', stiffness: 400, damping: 30 }}
          />
        )}
        <CheckSquare className="relative z-10 w-5 h-5" />
        <span className="relative z-10">Tasks</span>
      </button>

      {/* Center Quick Add Floating Button */}
      <motion.button
        whileTap={{ scale: 0.9 }}
        onClick={() => toggleQuickAdd(true)}
        className="-mt-7 w-12 h-12 sm:w-13 sm:h-13 rounded-full bg-[#C9F48A] text-[#1B2435] shadow-glow-accent flex items-center justify-center font-extrabold shrink-0 border-4 border-[#1B2435]"
        title="Quick Add Task / Routine"
      >
        <Plus className="w-6 h-6 stroke-[2.5]" />
      </motion.button>

      {/* Routine Tab */}
      <button
        onClick={() => setActiveTab('routines')}
        className={`relative flex flex-col items-center gap-1 text-[10px] font-bold py-1.5 px-1.5 sm:px-3 rounded-2xl transition-all ${
          activeTab === 'routines' ? 'text-[#C9F48A]' : 'text-[#A8B3C7] hover:text-white'
        }`}
      >
        {activeTab === 'routines' && (
          <motion.div
            layoutId="activeBottomTab"
            className="absolute inset-0 bg-white/10 rounded-2xl"
            transition={{ type: 'spring', stiffness: 400, damping: 30 }}
          />
        )}
        <Clock className="relative z-10 w-5 h-5" />
        <span className="relative z-10">Routine</span>
      </button>

      {/* Pomodoro Tab */}
      <button
        onClick={() => setActiveTab('pomodoro')}
        className={`relative flex flex-col items-center gap-1 text-[10px] font-bold py-1.5 px-1.5 sm:px-3 rounded-2xl transition-all ${
          activeTab === 'pomodoro' ? 'text-[#C9F48A]' : 'text-[#A8B3C7] hover:text-white'
        }`}
      >
        {activeTab === 'pomodoro' && (
          <motion.div
            layoutId="activeBottomTab"
            className="absolute inset-0 bg-white/10 rounded-2xl"
            transition={{ type: 'spring', stiffness: 400, damping: 30 }}
          />
        )}
        <Timer className="relative z-10 w-5 h-5" />
        <span className="relative z-10">Focus</span>
      </button>

      {/* More Menu Tab */}
      <div className="relative">
        <AnimatePresence>
          {isMoreOpen && (
            <>
              <div
                className="fixed inset-0 z-30"
                onClick={() => setIsMoreOpen(false)}
              />
              <motion.div
                initial={{ opacity: 0, y: 12, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 12, scale: 0.95 }}
                className="absolute bottom-14 right-0 z-40 w-48 p-2 rounded-2xl bg-[#1F293D] border border-white/10 shadow-2xl space-y-1"
              >
                {moreItems.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setActiveTab(item.id);
                      setIsMoreOpen(false);
                    }}
                    className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-bold transition ${
                      activeTab === item.id
                        ? 'bg-white/10 text-[#C9F48A]'
                        : 'text-slate-200 hover:bg-white/5'
                    }`}
                  >
                    {item.icon}
                    <span>{item.label}</span>
                  </button>
                ))}
                <div className="border-t border-white/10 my-1" />
                <button
                  type="button"
                  onClick={() => {
                    setIsMoreOpen(false);
                    toggleSettings(true);
                  }}
                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-bold text-slate-300 hover:bg-white/5 transition"
                >
                  <Settings className="w-4 h-4" />
                  <span>Settings</span>
                </button>
              </motion.div>
            </>
          )}
        </AnimatePresence>

        <button
          onClick={() => setIsMoreOpen((prev) => !prev)}
          className={`relative flex flex-col items-center gap-1 text-[10px] font-bold py-1.5 px-1.5 sm:px-3 rounded-2xl transition-all ${
            isMoreActive || isMoreOpen ? 'text-[#C9F48A]' : 'text-[#A8B3C7] hover:text-white'
          }`}
          title="More"
        >
          <LayoutGrid className="relative z-10 w-5 h-5" />
          <span className="relative z-10">More</span>
        </button>
      </div>
    </div>
  );
};

