import React, { useState, useEffect } from 'react';
import { Droplets, Plus, Minus } from 'lucide-react';

export const WaterTrackerCard: React.FC = () => {
  const todayStr = new Date().toISOString().split('T')[0];
  const storageKey = `tempo-water-${todayStr}`;
  const goal = 8;

  const [glasses, setGlasses] = useState<number>(() => {
    const saved = localStorage.getItem(storageKey);
    return saved ? parseInt(saved, 10) || 0 : 0;
  });

  useEffect(() => {
    localStorage.setItem(storageKey, String(glasses));
  }, [glasses, storageKey]);

  const pct = Math.min(100, Math.round((glasses / goal) * 100));

  return (
    <div className="p-4 rounded-2xl bg-[#232D42] border border-white/10 space-y-2.5">
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-sky-400">
          <Droplets className="w-4 h-4" />
          Hydration ({glasses}/{goal} glasses)
        </span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setGlasses((g) => Math.max(0, g - 1))}
            className="w-6 h-6 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 flex items-center justify-center transition"
            title="Remove glass"
          >
            <Minus className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setGlasses((g) => g + 1)}
            className="w-6 h-6 rounded-lg bg-sky-400/20 hover:bg-sky-400/30 text-sky-300 flex items-center justify-center transition"
            title="Add glass"
          >
            <Plus className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
      <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
        <div
          className="h-full bg-sky-400 transition-all duration-300"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
};
