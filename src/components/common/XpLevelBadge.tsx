import React, { useMemo } from 'react';
import { Trophy } from 'lucide-react';
import { useTaskStore } from '../../store/useTaskStore';
import { useRoutineStore } from '../../store/useRoutineStore';
import { usePomodoroStore } from '../../store/usePomodoroStore';

export const XpLevelBadge: React.FC = () => {
  const { tasks } = useTaskStore();
  const { routines } = useRoutineStore();
  const { completedPomodoros } = usePomodoroStore();

  const { level, xp, progressPct, nextLevelXp } = useMemo(() => {
    const taskXp = tasks.filter((t) => t.status === 'completed').length * 20;
    const routineXp = routines.reduce((sum, r) => sum + r.completedDates.length * 15, 0);
    const pomoXp = completedPomodoros * 30;
    const totalXp = taskXp + routineXp + pomoXp;
    const lvl = Math.floor(totalXp / 200) + 1;
    const currentLvlXp = totalXp % 200;
    return {
      level: lvl,
      xp: totalXp,
      progressPct: Math.round((currentLvlXp / 200) * 100),
      nextLevelXp: lvl * 200,
    };
  }, [tasks, routines, completedPomodoros]);

  return (
    <div className="p-3.5 rounded-2xl bg-[#232D42] border border-white/10 space-y-2">
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#C9F48A]">
          <Trophy className="w-4 h-4" />
          Level {level}
        </span>
        <span className="text-[11px] font-semibold text-[#A8B3C7]">
          {xp} / {nextLevelXp} XP
        </span>
      </div>
      <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
        <div
          className="h-full bg-[#C9F48A] transition-all duration-300"
          style={{ width: `${progressPct}%` }}
        />
      </div>
    </div>
  );
};
