
import React from 'react';
import { useAudio } from '../AudioContext';
import { LayerId } from '../types';
import { Music, Sliders } from 'lucide-react';
import { motion } from 'motion/react';

interface LayerControlProps {
  id: LayerId;
  label: string;
}

export const LayerControl: React.FC<LayerControlProps> = ({ id, label }) => {
  const { state, toggleLayer, updateLayer } = useAudio();
  const layer = state.layers[id];

  return (
    <div className="group relative">
      <div className={`p-4 rounded-[var(--radius-zen)] transition-all duration-500 border ${
        layer.enabled 
          ? "bg-white/40 dark:bg-white/5 border-white/30 dark:border-white/10 shadow-sm" 
          : "bg-transparent border-transparent opacity-60"
      }`}>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            <button
              onClick={() => toggleLayer(id)}
              className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-500 ${
                layer.enabled 
                  ? "bg-[var(--color-zen-ink-light)] text-white dark:bg-[var(--color-zen-ink-dark)] dark:text-black shadow-lg scale-105" 
                  : "bg-neutral-200 dark:bg-neutral-800 text-[var(--color-zen-accent)]"
              }`}
            >
              <Music size={16} />
            </button>
            <div>
              <h3 className="text-sm font-medium tracking-tight leading-none mb-1">{label}</h3>
              <span className="text-[10px] text-[var(--color-zen-accent)] uppercase tracking-wider">
                {layer.enabled ? `${Math.round(layer.volume * 100)}% VOL` : 'OFF'}
              </span>
            </div>
          </div>
          
          {layer.enabled && (
             <div className="flex gap-2">
                <div className="h-1 w-8 bg-neutral-200 dark:bg-neutral-800 rounded-full overflow-hidden">
                   <motion.div 
                    initial={false}
                    animate={{ width: `${layer.volume * 100}%` }}
                    className="h-full bg-current"
                   />
                </div>
             </div>
          )}
        </div>

        {layer.enabled && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            style={{ overflow: 'hidden' }}
            onAnimationComplete={(definition) => {
              // @ts-ignore
              if (definition?.height === 'auto') {
                const el = document.getElementById(`layer-content-${id}`);
                if (el) el.style.overflow = 'visible';
              }
            }}
            className="pt-2 border-t border-white/10"
          >
            <div id={`layer-content-${id}`} className="space-y-4">
              {/* Volume Slider */}
              <div className="space-y-1">
                <div className="flex justify-between text-[9px] uppercase tracking-tighter opacity-50 font-bold">
                  <span>Intensity</span>
                  <span>{Math.round(layer.volume * 100)}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.01"
                  value={layer.volume}
                  onChange={(e) => updateLayer(id, { volume: parseFloat(e.target.value) })}
                  className="w-full h-[2px] bg-neutral-200 dark:bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-neutral-900 dark:accent-neutral-100"
                />
              </div>

              {/* Pitch/Hz Slider */}
              <div className="space-y-1">
                <div className="flex justify-between text-[9px] uppercase tracking-tighter opacity-50 font-bold">
                  <span>Frequency / Pitch</span>
                  <span>{(id === 'pure_hz' || id === 'binaural') ? `${layer.hz}Hz` : `${layer.pitch.toFixed(1)}x`}</span>
                </div>
                <input
                  type="range"
                  min={id === 'pure_hz' ? 20 : 0.5}
                  max={id === 'pure_hz' ? 1000 : 2.0}
                  step={id === 'pure_hz' ? 1 : 0.1}
                  value={id === 'pure_hz' ? layer.hz : layer.pitch}
                  onChange={(e) => updateLayer(id, id === 'pure_hz' ? { hz: parseFloat(e.target.value) } : { pitch: parseFloat(e.target.value) })}
                  className="w-full h-[2px] bg-neutral-200 dark:bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-neutral-900 dark:accent-neutral-100"
                />
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};
