import React, { useState, useEffect, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Plus,
  Home,
  CheckSquare,
  Repeat,
  Timer,
  Play,
  Pause,
  RotateCcw,
  Settings,
  CheckCircle2,
  Circle,
  Command,
  BarChart3,
  StickyNote,
  Target,
  CalendarClock,
  Mic,
  MicOff,
} from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import { useTaskStore } from '../../store/useTaskStore';
import { useRoutineStore } from '../../store/useRoutineStore';
import { usePomodoroStore } from '../../store/usePomodoroStore';

interface CommandAction {
  id: string;
  label: string;
  category: 'Quick Add' | 'Navigation' | 'Pomodoro' | 'Tasks' | 'Routines' | 'App';
  icon: React.ReactNode;
  shortcut?: string;
  onSelect: () => void;
}

export const CommandPalette: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isListening, setIsListening] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const startVoiceCapture = () => {
    const SpeechRec =
      (window as unknown as { SpeechRecognition?: any; webkitSpeechRecognition?: any }).SpeechRecognition ||
      (window as unknown as { webkitSpeechRecognition?: any }).webkitSpeechRecognition;
    if (!SpeechRec) return;

    const recognition = new SpeechRec();
    recognition.lang = 'en-US';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    setIsListening(true);
    recognition.onresult = (event: any) => {
      const transcript = event.results?.[0]?.[0]?.transcript || '';
      if (transcript) {
        setQuery(transcript);
      }
      setIsListening(false);
    };
    recognition.onerror = () => setIsListening(false);
    recognition.onend = () => setIsListening(false);
    recognition.start();
  };

  const { setActiveTab, toggleSettings, toggleQuickAdd } = useAppStore();
  const { tasks, addTask, toggleTaskComplete } = useTaskStore();
  const { routines, toggleRoutineCompletion } = useRoutineStore();
  const { isRunning, startTimer, pauseTimer, resetTimer } = usePomodoroStore();

  const todayStr = new Date().toISOString().split('T')[0];

  // Global Ctrl+K / Cmd+K listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      } else if (e.key === 'Escape' && isOpen) {
        e.preventDefault();
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  // Focus input when opened
  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [isOpen]);

  const actions = useMemo<CommandAction[]>(() => {
    const list: CommandAction[] = [];
    const trimmed = query.trim();

    if (trimmed.length > 0) {
      list.push({
        id: 'quick-add-task',
        label: `Add task: "${trimmed}"`,
        category: 'Quick Add',
        icon: <Plus className="w-4 h-4 text-[#C9F48A]" />,
        shortcut: 'Enter',
        onSelect: () => {
          addTask({
            title: trimmed,
            dueDate: todayStr,
            reminder: false,
          });
          setIsOpen(false);
        },
      });
    }

    // Navigation
    list.push(
      {
        id: 'nav-home',
        label: 'Go to Home',
        category: 'Navigation',
        icon: <Home className="w-4 h-4 text-slate-300" />,
        onSelect: () => {
          setActiveTab('home');
          setIsOpen(false);
        },
      },
      {
        id: 'nav-tasks',
        label: 'Go to Tasks',
        category: 'Navigation',
        icon: <CheckSquare className="w-4 h-4 text-slate-300" />,
        onSelect: () => {
          setActiveTab('tasks');
          setIsOpen(false);
        },
      },
      {
        id: 'nav-routines',
        label: 'Go to Routines',
        category: 'Navigation',
        icon: <Repeat className="w-4 h-4 text-slate-300" />,
        onSelect: () => {
          setActiveTab('routines');
          setIsOpen(false);
        },
      },
      {
        id: 'nav-pomodoro',
        label: 'Go to Pomodoro',
        category: 'Navigation',
        icon: <Timer className="w-4 h-4 text-slate-300" />,
        onSelect: () => {
          setActiveTab('pomodoro');
          setIsOpen(false);
        },
      },
      {
        id: 'nav-analytics',
        label: 'Go to Analytics',
        category: 'Navigation',
        icon: <BarChart3 className="w-4 h-4 text-[#C9F48A]" />,
        onSelect: () => {
          setActiveTab('analytics');
          setIsOpen(false);
        },
      },
      {
        id: 'nav-timeline',
        label: 'Go to Time Blocking',
        category: 'Navigation',
        icon: <CalendarClock className="w-4 h-4 text-slate-300" />,
        onSelect: () => {
          setActiveTab('timeline');
          setIsOpen(false);
        },
      },
      {
        id: 'nav-goals',
        label: 'Go to Goals & Milestones',
        category: 'Navigation',
        icon: <Target className="w-4 h-4 text-slate-300" />,
        onSelect: () => {
          setActiveTab('goals');
          setIsOpen(false);
        },
      },
      {
        id: 'nav-notes',
        label: 'Go to Brain Dump & Notes',
        category: 'Navigation',
        icon: <StickyNote className="w-4 h-4 text-slate-300" />,
        onSelect: () => {
          setActiveTab('notes');
          setIsOpen(false);
        },
      }
    );

    // Pomodoro controls
    list.push(
      {
        id: 'pomo-toggle',
        label: isRunning ? 'Pause Pomodoro Timer' : 'Start Pomodoro Timer',
        category: 'Pomodoro',
        icon: isRunning ? (
          <Pause className="w-4 h-4 text-amber-400" />
        ) : (
          <Play className="w-4 h-4 text-[#C9F48A]" />
        ),
        onSelect: () => {
          if (isRunning) pauseTimer();
          else startTimer();
          setIsOpen(false);
        },
      },
      {
        id: 'pomo-reset',
        label: 'Reset Pomodoro Timer',
        category: 'Pomodoro',
        icon: <RotateCcw className="w-4 h-4 text-slate-300" />,
        onSelect: () => {
          resetTimer();
          setIsOpen(false);
        },
      }
    );

    // Pending tasks (up to 5)
    const pendingTasks = tasks.filter((t) => t.status === 'pending').slice(0, 5);
    pendingTasks.forEach((task) => {
      list.push({
        id: `task-${task.id}`,
        label: `Complete: ${task.title}`,
        category: 'Tasks',
        icon: <Circle className="w-4 h-4 text-slate-400" />,
        onSelect: () => {
          toggleTaskComplete(task.id);
          setIsOpen(false);
        },
      });
    });

    // Today's routines (up to 5)
    routines.slice(0, 5).forEach((routine) => {
      const doneToday = routine.completedDates.includes(todayStr);
      list.push({
        id: `routine-${routine.id}`,
        label: `${doneToday ? 'Uncheck' : 'Check'} routine: ${routine.title}`,
        category: 'Routines',
        icon: doneToday ? (
          <CheckCircle2 className="w-4 h-4 text-[#C9F48A]" />
        ) : (
          <Circle className="w-4 h-4 text-slate-400" />
        ),
        onSelect: () => {
          toggleRoutineCompletion(routine.id, todayStr);
          setIsOpen(false);
        },
      });
    });

    // App actions
    list.push(
      {
        id: 'app-quick-add-modal',
        label: 'Open Full Quick Add Modal',
        category: 'App',
        icon: <Plus className="w-4 h-4 text-slate-300" />,
        onSelect: () => {
          setIsOpen(false);
          toggleQuickAdd(true);
        },
      },
      {
        id: 'app-settings',
        label: 'Open Settings',
        category: 'App',
        icon: <Settings className="w-4 h-4 text-slate-300" />,
        onSelect: () => {
          setIsOpen(false);
          toggleSettings(true);
        },
      }
    );

    if (!trimmed) return list;
    const lower = trimmed.toLowerCase();
    return list.filter(
      (item) =>
        item.id === 'quick-add-task' ||
        item.label.toLowerCase().includes(lower) ||
        item.category.toLowerCase().includes(lower)
    );
  }, [
    query,
    tasks,
    routines,
    isRunning,
    todayStr,
    addTask,
    setActiveTab,
    startTimer,
    pauseTimer,
    resetTimer,
    toggleTaskComplete,
    toggleRoutineCompletion,
    toggleQuickAdd,
    toggleSettings,
  ]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (actions.length > 0 ? (prev + 1) % actions.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) =>
        actions.length > 0 ? (prev - 1 + actions.length) % actions.length : 0
      );
    } else if (e.key === 'Enter' && actions[selectedIndex]) {
      e.preventDefault();
      actions[selectedIndex].onSelect();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-[14vh] px-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
          />

          {/* Palette Dialog */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -10 }}
            transition={{ duration: 0.15 }}
            className="relative w-full max-w-lg rounded-2xl bg-[#1F293D] border border-white/10 shadow-2xl overflow-hidden"
          >
            {/* Search Input */}
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/10">
              <Search className="w-5 h-5 text-slate-400 shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleInputKeyDown}
                placeholder="Type a command or new task..."
                className="w-full bg-transparent text-white placeholder-slate-400 text-sm focus:outline-none"
              />
              <button
                type="button"
                onClick={startVoiceCapture}
                className={`p-1.5 rounded-lg transition ${
                  isListening
                    ? 'bg-rose-500/20 text-rose-400 animate-pulse'
                    : 'text-slate-400 hover:text-[#C9F48A] hover:bg-white/5'
                }`}
                title="Voice to Task"
              >
                {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
              </button>
              <kbd className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 text-[11px] font-medium text-slate-400 bg-white/5 rounded border border-white/10">
                ESC
              </kbd>
            </div>

            {/* Results */}
            <div className="max-h-80 overflow-y-auto py-2">
              {actions.length === 0 ? (
                <div className="px-4 py-8 text-center text-sm text-slate-400">
                  No matching commands found.
                </div>
              ) : (
                actions.map((action, idx) => {
                  const isSelected = idx === selectedIndex;
                  return (
                    <button
                      key={action.id}
                      type="button"
                      onClick={action.onSelect}
                      onMouseEnter={() => setSelectedIndex(idx)}
                      className={`w-full flex items-center justify-between px-4 py-2.5 text-left text-sm transition-colors ${
                        isSelected ? 'bg-white/10 text-white' : 'text-slate-300 hover:bg-white/5'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="shrink-0">{action.icon}</span>
                        <span className="truncate">{action.label}</span>
                      </div>
                      <span className="text-[11px] text-slate-400 shrink-0 ml-3">
                        {action.shortcut || action.category}
                      </span>
                    </button>
                  );
                })
              )}
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between px-4 py-2 bg-black/20 border-t border-white/10 text-[11px] text-slate-400">
              <div className="flex items-center gap-1.5">
                <Command className="w-3.5 h-3.5" />
                <span>Ctrl+K to toggle</span>
              </div>
              <span>↑↓ navigate · ↵ select</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
