import React, { useState } from 'react';
import { Target, Plus, Trash2, CheckCircle2, Circle } from 'lucide-react';
import { useGoalStore } from '../../store/useGoalStore';

export const GoalsView: React.FC = () => {
  const { goals, addGoal, deleteGoal, addMilestone, toggleMilestone } = useGoalStore();
  const [goalTitle, setGoalTitle] = useState('');
  const [targetDate, setTargetDate] = useState('');
  const [milestoneInputs, setMilestoneInputs] = useState<Record<string, string>>({});

  const handleAddGoal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!goalTitle.trim()) return;
    addGoal(goalTitle, targetDate || undefined);
    setGoalTitle('');
    setTargetDate('');
  };

  const handleAddMilestone = (goalId: string) => {
    const text = milestoneInputs[goalId]?.trim();
    if (!text) return;
    addMilestone(goalId, text);
    setMilestoneInputs((prev) => ({ ...prev, [goalId]: '' }));
  };

  return (
    <div className="pb-28 space-y-6">
      <div>
        <h2 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-2.5">
          <Target className="w-6 h-6 text-[#C9F48A]" />
          Goals & Milestones
        </h2>
        <p className="text-xs text-[#A8B3C7] mt-1">
          Break big ambitions into trackable milestones
        </p>
      </div>

      {/* Add Goal Form */}
      <form onSubmit={handleAddGoal} className="p-4 rounded-2xl bg-[#232D42] border border-white/10 flex flex-col sm:flex-row gap-3">
        <input
          type="text"
          value={goalTitle}
          onChange={(e) => setGoalTitle(e.target.value)}
          placeholder="New goal (e.g., Launch Portfolio, Run 5K)..."
          className="flex-1 bg-black/20 border border-white/10 rounded-xl px-3 py-2 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-[#C9F48A]/50"
        />
        <input
          type="date"
          value={targetDate}
          onChange={(e) => setTargetDate(e.target.value)}
          className="bg-black/20 border border-white/10 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-[#C9F48A]/50"
        />
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-[#C9F48A] text-[#1B2435] text-xs font-extrabold hover:brightness-105 transition shrink-0"
        >
          <Plus className="w-4 h-4" /> Add Goal
        </button>
      </form>

      {/* Goals List */}
      {goals.length === 0 ? (
        <div className="text-center py-10 text-sm text-[#A8B3C7]">
          No goals yet. Set your first goal above!
        </div>
      ) : (
        <div className="space-y-4">
          {goals.map((goal) => {
            const total = goal.milestones.length;
            const done = goal.milestones.filter((m) => m.completed).length;
            const pct = total > 0 ? Math.round((done / total) * 100) : 0;

            return (
              <div key={goal.id} className="p-5 rounded-2xl bg-[#232D42] border border-white/10 space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-base font-bold text-white">{goal.title}</h3>
                    <p className="text-[11px] text-[#A8B3C7] mt-0.5">
                      {done}/{total} milestones completed ({pct}%)
                      {goal.targetDate ? ` · Target: ${goal.targetDate}` : ''}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => deleteGoal(goal.id)}
                    className="p-1.5 rounded-lg text-[#A8B3C7] hover:text-rose-400 transition"
                    title="Delete goal"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                {/* Progress Bar */}
                <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
                  <div
                    className="h-full bg-[#C9F48A] transition-all duration-300"
                    style={{ width: `${pct}%` }}
                  />
                </div>

                {/* Milestones */}
                <div className="space-y-2">
                  {goal.milestones.map((ms) => (
                    <button
                      key={ms.id}
                      type="button"
                      onClick={() => toggleMilestone(goal.id, ms.id)}
                      className="w-full flex items-center gap-2.5 text-left text-sm py-1.5 px-2 rounded-xl hover:bg-white/5 transition"
                    >
                      {ms.completed ? (
                        <CheckCircle2 className="w-4 h-4 text-[#C9F48A] shrink-0" />
                      ) : (
                        <Circle className="w-4 h-4 text-slate-400 shrink-0" />
                      )}
                      <span className={ms.completed ? 'line-through text-slate-400' : 'text-slate-200'}>
                        {ms.title}
                      </span>
                    </button>
                  ))}
                </div>

                {/* Add Milestone */}
                <div className="flex gap-2 pt-1">
                  <input
                    type="text"
                    value={milestoneInputs[goal.id] || ''}
                    onChange={(e) =>
                      setMilestoneInputs((prev) => ({ ...prev, [goal.id]: e.target.value }))
                    }
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        handleAddMilestone(goal.id);
                      }
                    }}
                    placeholder="Add milestone..."
                    className="flex-1 bg-black/20 border border-white/10 rounded-xl px-3 py-1.5 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-[#C9F48A]/50"
                  />
                  <button
                    type="button"
                    onClick={() => handleAddMilestone(goal.id)}
                    className="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-bold text-white transition"
                  >
                    Add
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
