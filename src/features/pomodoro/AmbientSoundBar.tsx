import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, CloudRain, Waves, Radio } from 'lucide-react';
import { ambientAudio, AmbientSoundType } from '../../utils/ambientAudio';

const SOUNDS: { id: AmbientSoundType; label: string; icon: React.ReactNode }[] = [
  { id: 'none', label: 'Off', icon: <VolumeX className="w-3.5 h-3.5" /> },
  { id: 'rain', label: 'Rain', icon: <CloudRain className="w-3.5 h-3.5" /> },
  { id: 'brown', label: 'Deep Focus', icon: <Waves className="w-3.5 h-3.5" /> },
  { id: 'white', label: 'White Noise', icon: <Radio className="w-3.5 h-3.5" /> },
];

export const AmbientSoundBar: React.FC = () => {
  const [activeSound, setActiveSound] = useState<AmbientSoundType>('none');
  const [volume, setVolume] = useState(0.35);

  useEffect(() => {
    return () => {
      ambientAudio.stop();
    };
  }, []);

  const handleSelect = (type: AmbientSoundType) => {
    setActiveSound(type);
    if (type === 'none') {
      ambientAudio.stop();
    } else {
      ambientAudio.start(type, volume);
    }
  };

  const handleVolumeChange = (val: number) => {
    setVolume(val);
    ambientAudio.setVolume(val);
  };

  return (
    <div className="w-full max-w-md mx-auto p-3.5 rounded-2xl bg-[#232D42] border border-white/10 space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold text-[#A8B3C7] flex items-center gap-1.5">
          <Volume2 className="w-3.5 h-3.5 text-[#C9F48A]" />
          Ambient Focus Sounds
        </span>
        {activeSound !== 'none' && (
          <input
            type="range"
            min={0.05}
            max={0.8}
            step={0.05}
            value={volume}
            onChange={(e) => handleVolumeChange(parseFloat(e.target.value))}
            className="w-24 accent-[#C9F48A] cursor-pointer"
            aria-label="Ambient sound volume"
          />
        )}
      </div>
      <div className="grid grid-cols-4 gap-2">
        {SOUNDS.map((s) => {
          const isActive = activeSound === s.id;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => handleSelect(s.id)}
              className={`flex items-center justify-center gap-1.5 py-2 px-2 rounded-xl text-[11px] font-bold transition-all ${
                isActive
                  ? 'bg-[#C9F48A] text-[#1B2435]'
                  : 'bg-white/5 text-[#A8B3C7] hover:bg-white/10 hover:text-white'
              }`}
            >
              {s.icon}
              <span className="truncate">{s.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
