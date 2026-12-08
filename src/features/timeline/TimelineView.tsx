import React, { useState } from 'react';
import { CalendarClock, Plus, Trash2 } from 'lucide-react';
import { useTaskStore } from '../../store/useTaskStore';

const HOURS = Array.from({ length: 17 }, (_, i) => i + 6); // 6:00 to 22:00

export const TimelineView: React.FC = () => {
  const { tasks, addTask, deleteTask, toggleTaskComplete } = useTaskStore();
  const [selectedHour, setSelectedHour] = useState(9);
  const [blockTitle, setBlockTitle] = useState('');
  const todayStr = new Date().toISOString().split('T')[0];

  const handleAddBlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (!blockTitle.trim()) return;
    const hourStr = `${String(selectedHour).padStart(2, '0')}:00`;
    addTask({
      title: blockTitle.trim(),
      dueDate: todayStr,
      dueTime: hourStr,
      reminder: false,
    });
    setBlockTitle('');
  };

  const todayTasks = tasks.filter((t) => !t.dueDate || t.dueDate === todayStr);

  return (
    <div className="pb-28 space-y-6">
      <div>
        <h2 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-2.5">
          <CalendarClock className="w-6 h-6 text-[#C9F48A]" />
          Daily Time Blocking
        </h2>
        <p className="text-xs text-[#A8B3C7] mt-1">
          Allocate tasks into hourly focus blocks for today ({todayStr})
        </p>
      </div>

      {/* Quick Time Block Form */}
      <form onSubmit={handleAddBlock} className="p-4 rounded-2xl bg-[#232D42] border border-white/10 flex flex-col sm:flex-row gap-3">
        <select
          value={selectedHour}
          onChange={(e) => setSelectedHour(Number(e.target.value))}
          className="bg-black/20 border border-white/10 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-[#C9F48A]/50"
        >
          {HOURS.map((h) => (
            <option key={h} value={h} className="bg-[#1B2435]">
              {String(h).padStart(2, '0')}:00
            </option>
          ))}
        </select>
        <input
          type="text"
          value={blockTitle}
          onChange={(e) => setBlockTitle(e.target.value)}
          placeholder="Schedule a focus block..."
          className="flex-1 bg-black/20 border border-white/10 rounded-xl px-3 py-2 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-[#C9F48A]/50"
        />
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-[#C9F48A] text-[#1B2435] text-xs font-extrabold hover:brightness-105 transition shrink-0"
        >
          <Plus className="w-4 h-4" /> Block Time
        </button>
      </form>

      {/* Hourly Timeline */}
      <div className="space-y-2">
        {HOURS.map((h) => {
          const prefix = `${String(h).padStart(2, '0')}:`;
          const slotTasks = todayTasks.filter((t) => t.dueTime?.startsWith(prefix));
          return (
            <div
              key={h}
              className="flex items-start gap-3 p-3 rounded-2xl bg-[#232D42]/70 border border-white/5"
            >
              <div className="w-14 shrink-0 text-xs font-bold text-[#A8B3C7] pt-1">
                {String(h).padStart(2, '0')}:00
              </div>
              <div className="flex-1 space-y-1.5 min-h-[28px]">
                {slotTasks.length === 0 ? (
                  <div className="text-[11px] text-slate-500 italic pt-1">Open slot</div>
                ) : (
                  slotTasks.map((task) => (
                    <div
                      key={task.id}
                      className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-[#1B2435] border border-white/10"
                    >
                      <button
                        type="button"
                        onClick={() => toggleTaskComplete(task.id)}
                        className={`text-xs font-semibold text-left truncate ${
                          task.status === 'completed' ? 'line-through text-slate-400' : 'text-white'
                        }`}
                      >
                        {task.title}
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteTask(task.id)}
                        className="text-slate-400 hover:text-rose-400 transition shrink-0"
                        title="Remove block"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
