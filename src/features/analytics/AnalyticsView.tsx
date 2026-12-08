import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { BarChart3, CheckCircle2, Flame, Timer, TrendingUp } from 'lucide-react';
import { useTaskStore } from '../../store/useTaskStore';
import { useRoutineStore } from '../../store/useRoutineStore';
import { usePomodoroStore } from '../../store/usePomodoroStore';
import { XpLevelBadge } from '../../components/common/XpLevelBadge';
import { WaterTrackerCard } from '../../components/common/WaterTrackerCard';

export const AnalyticsView: React.FC = () => {
  const { tasks } = useTaskStore();
  const { routines, streakData } = useRoutineStore();
  const { history, completedPomodoros } = usePomodoroStore();

  const stats = useMemo(() => {
    const completedTasks = tasks.filter((t) => t.status === 'completed').length;
    const totalTasks = tasks.length;
    const taskRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

    const totalFocusMinutes = history
      .filter((s) => s.mode === 'work')
      .reduce((acc, s) => acc + (s.durationMinutes || 0), 0);

    const focusHours = (totalFocusMinutes / 60).toFixed(1);

    // Last 7 days data
    const last7Days = Array.from({ length: 7 }, (_, i) => {
      const d = new Date();
      d.setDate(d.getDate() - (6 - i));
      const dateStr = d.toISOString().split('T')[0];
      const dayLabel = d.toLocaleDateString('en-US', { weekday: 'short' });

      const tasksDone = tasks.filter(
        (t) => t.status === 'completed' && t.completedAt?.startsWith(dateStr)
      ).length;

      const focusMins = history
        .filter((s) => s.mode === 'work' && s.completedAt?.startsWith(dateStr))
        .reduce((acc, s) => acc + (s.durationMinutes || 0), 0);

      const routinesDone = routines.filter((r) => r.completedDates.includes(dateStr)).length;

      return { dateStr, dayLabel, tasksDone, focusMins, routinesDone };
    });

    const maxTasks = Math.max(1, ...last7Days.map((d) => d.tasksDone));
    const maxFocus = Math.max(1, ...last7Days.map((d) => d.focusMins));

    // Last 28 days routine consistency heatmap
    const heatmapDays = Array.from({ length: 28 }, (_, i) => {
      const d = new Date();
      d.setDate(d.getDate() - (27 - i));
      const dateStr = d.toISOString().split('T')[0];
      const count = routines.filter((r) => r.completedDates.includes(dateStr)).length;
      const ratio = routines.length > 0 ? count / routines.length : 0;
      return { dateStr, count, ratio };
    });

    return {
      completedTasks,
      totalTasks,
      taskRate,
      totalFocusMinutes,
      focusHours,
      last7Days,
      maxTasks,
      maxFocus,
      heatmapDays,
    };
  }, [tasks, routines, history]);

  const getHeatColor = (ratio: number) => {
    if (ratio === 0) return 'bg-white/5 border-white/5';
    if (ratio < 0.4) return 'bg-[#C9F48A]/25 border-[#C9F48A]/20';
    if (ratio < 0.75) return 'bg-[#C9F48A]/55 border-[#C9F48A]/40';
    return 'bg-[#C9F48A] border-[#C9F48A]';
  };

  return (
    <div className="pb-28 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-2.5">
            <BarChart3 className="w-6 h-6 text-[#C9F48A]" />
            Weekly Insights
          </h2>
          <p className="text-xs text-[#A8B3C7] mt-1">
            Your productivity, focus time & routine consistency
          </p>
        </div>
      </div>

      {/* Gamification XP & Hydration */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
        <XpLevelBadge />
        <WaterTrackerCard />
      </div>

      {/* Summary KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-4 rounded-2xl bg-[#232D42] border border-white/10"
        >
          <div className="flex items-center justify-between text-[#A8B3C7] text-xs font-semibold">
            <span>Tasks Done</span>
            <CheckCircle2 className="w-4 h-4 text-[#C9F48A]" />
          </div>
          <div className="mt-2 text-2xl font-extrabold text-white">{stats.completedTasks}</div>
          <div className="text-[11px] text-[#A8B3C7] mt-0.5">
            {stats.taskRate}% completion rate
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="p-4 rounded-2xl bg-[#232D42] border border-white/10"
        >
          <div className="flex items-center justify-between text-[#A8B3C7] text-xs font-semibold">
            <span>Focus Time</span>
            <Timer className="w-4 h-4 text-sky-400" />
          </div>
          <div className="mt-2 text-2xl font-extrabold text-white">{stats.focusHours}h</div>
          <div className="text-[11px] text-[#A8B3C7] mt-0.5">
            {stats.totalFocusMinutes} mins total
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="p-4 rounded-2xl bg-[#232D42] border border-white/10"
        >
          <div className="flex items-center justify-between text-[#A8B3C7] text-xs font-semibold">
            <span>Routine Streak</span>
            <Flame className="w-4 h-4 text-amber-400" />
          </div>
          <div className="mt-2 text-2xl font-extrabold text-white">
            {streakData.currentStreak}d
          </div>
          <div className="text-[11px] text-[#A8B3C7] mt-0.5">
            Best: {streakData.longestStreak} days
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="p-4 rounded-2xl bg-[#232D42] border border-white/10"
        >
          <div className="flex items-center justify-between text-[#A8B3C7] text-xs font-semibold">
            <span>Pomodoros</span>
            <TrendingUp className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="mt-2 text-2xl font-extrabold text-white">{completedPomodoros}</div>
          <div className="text-[11px] text-[#A8B3C7] mt-0.5">
            {history.length} total sessions
          </div>
        </motion.div>
      </div>

      {/* 7-Day Activity Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Tasks Completed (7 Days) */}
        <div className="p-5 rounded-2xl bg-[#232D42] border border-white/10">
          <h3 className="text-sm font-bold text-white mb-4">Tasks Completed (Last 7 Days)</h3>
          <div className="flex items-end justify-between gap-2 h-36 pt-4">
            {stats.last7Days.map((day) => {
              const heightPct = Math.max(8, Math.round((day.tasksDone / stats.maxTasks) * 100));
              return (
                <div key={day.dateStr} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                  <span className="text-[10px] font-bold text-[#A8B3C7]">{day.tasksDone}</span>
                  <div className="w-full max-w-[32px] bg-white/5 rounded-t-lg h-full flex items-end overflow-hidden">
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: `${heightPct}%` }}
                      transition={{ duration: 0.4 }}
                      className="w-full bg-[#C9F48A] rounded-t-lg"
                    />
                  </div>
                  <span className="text-[11px] font-semibold text-[#A8B3C7]">{day.dayLabel}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Focus Minutes (7 Days) */}
        <div className="p-5 rounded-2xl bg-[#232D42] border border-white/10">
          <h3 className="text-sm font-bold text-white mb-4">Focus Minutes (Last 7 Days)</h3>
          <div className="flex items-end justify-between gap-2 h-36 pt-4">
            {stats.last7Days.map((day) => {
              const heightPct = Math.max(8, Math.round((day.focusMins / stats.maxFocus) * 100));
              return (
                <div key={day.dateStr} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                  <span className="text-[10px] font-bold text-[#A8B3C7]">{day.focusMins}m</span>
                  <div className="w-full max-w-[32px] bg-white/5 rounded-t-lg h-full flex items-end overflow-hidden">
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: `${heightPct}%` }}
                      transition={{ duration: 0.4 }}
                      className="w-full bg-sky-400 rounded-t-lg"
                    />
                  </div>
                  <span className="text-[11px] font-semibold text-[#A8B3C7]">{day.dayLabel}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* 28-Day Routine Consistency Heatmap */}
      <div className="p-5 rounded-2xl bg-[#232D42] border border-white/10">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-bold text-white">28-Day Routine Consistency</h3>
          <div className="flex items-center gap-1.5 text-[10px] text-[#A8B3C7]">
            <span>Less</span>
            <span className="w-3 h-3 rounded bg-white/5 border border-white/10" />
            <span className="w-3 h-3 rounded bg-[#C9F48A]/25" />
            <span className="w-3 h-3 rounded bg-[#C9F48A]/55" />
            <span className="w-3 h-3 rounded bg-[#C9F48A]" />
            <span>More</span>
          </div>
        </div>
        <div className="grid grid-cols-7 gap-2">
          {stats.heatmapDays.map((day) => (
            <div
              key={day.dateStr}
              title={`${day.dateStr}: ${day.count}/${routines.length} routines`}
              className={`h-8 rounded-lg border transition-colors ${getHeatColor(day.ratio)}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
