import React, { useMemo } from 'react';
import { useAudio } from './AudioContext';
import { BottomNav } from './components/BottomNav';
import { CategoryGroup } from './components/CategoryGroup';
import { LayerControl } from './components/LayerControl';
import { LAYER_DEFINITIONS } from './constants';
import { motion } from 'motion/react';
import { Play, Pause, Download, Upload, Info, RefreshCw } from 'lucide-react';

export default function App() {
  const { state, isPlaying, toggleGlobalPlayback, setMasterVolume } = useAudio();

  const groupedLayers = useMemo(() => {
    const groups: Record<string, typeof LAYER_DEFINITIONS> = {};
    LAYER_DEFINITIONS.forEach(layer => {
      if (!groups[layer.category]) groups[layer.category] = [];
      groups[layer.category].push(layer);
    });
    return groups;
  }, []);

  const activeLayerCount = Object.values(state.layers).filter(l => (l as any).enabled).length;

  const renderContent = () => {
    switch (state.activeTab) {
      case 'player':
        return (
          <div className="pt-12 pb-32">
            <header className="px-6 mb-12">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex justify-between items-end"
              >
                <div>
                  <span className="text-[10px] font-bold tracking-[0.3em] uppercase opacity-40">Frequency Engine</span>
                  <h1 className="text-4xl font-light tracking-tight mt-1">ZenHertz</h1>
                </div>
                <div className="text-right">
                  <span className="text-[10px] font-bold tracking-[0.3em] uppercase opacity-40">Active Nodes</span>
                  <p className="text-2xl font-light leading-none">{activeLayerCount}</p>
                </div>
              </motion.div>
            </header>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
            {(Object.entries(groupedLayers) as [string, any[]][]).map(([category, layers], idx) => (
                <CategoryGroup key={category} title={category} defaultOpen={idx === 0}>
                  {layers.map((layer) => (
                    <LayerControl key={layer.id} id={layer.id} label={layer.label} />
                  ))}
                </CategoryGroup>
              ))}
            </motion.div>
          </div>
        );
      
      case 'profiles':
        return (
          <div className="p-8 flex flex-col items-center justify-center min-h-[60vh] text-center">
            <Activity className="text-[var(--color-zen-accent)] mb-4" size={48} />
            <h2 className="text-xl font-light mb-2">Sync Lab</h2>
            <p className="text-sm text-[var(--color-zen-accent)] max-w-xs mb-8">Save your current frequency configuration for future sessions.</p>
            
            <div className="grid grid-cols-2 gap-4 w-full max-w-sm">
               <button className="flex items-center justify-center gap-2 p-4 glass rounded-2xl text-xs font-bold uppercase tracking-widest">
                 <Download size={16} /> Import
               </button>
               <button className="flex items-center justify-center gap-2 p-4 glass rounded-2xl text-xs font-bold uppercase tracking-widest">
                 <Upload size={16} /> Export
               </button>
            </div>
            
            <div className="mt-12 w-full max-w-sm space-y-2">
               <div className="p-4 glass rounded-2xl text-left border-l-4 border-neutral-900 dark:border-neutral-100">
                  <p className="font-bold text-xs uppercase tracking-widest">Focus Deep</p>
                  <p className="text-[10px] opacity-50">4 Nodes • Binaural 7Hz • Pure 432Hz</p>
               </div>
               <div className="p-4 glass rounded-2xl text-left opacity-40">
                  <p className="font-bold text-xs uppercase tracking-widest">Astral Projection</p>
                  <p className="text-[10px] opacity-50">Inactive</p>
               </div>
            </div>
          </div>
        );

      case 'settings':
        return (
          <div className="p-8 pb-32">
            <h2 className="text-2xl font-light mb-8">System</h2>
            
            <div className="space-y-6">
              <section>
                <h3 className="text-[10px] font-bold uppercase tracking-widest opacity-40 mb-4">Master Engine</h3>
                 <div className="glass rounded-[var(--radius-zen)] p-6 space-y-6">
                    <div className="space-y-2">
                      <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-widest">
                         <span>Global Gain</span>
                         <span>{Math.round(state.masterVolume * 100)}%</span>
                      </div>
                      <input
                        type="range"
                        min="0"
                        max="1"
                        step="0.01"
                        value={state.masterVolume}
                        onChange={(e) => setMasterVolume(parseFloat(e.target.value))}
                        className="w-full h-[2px] bg-neutral-200 dark:bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-neutral-900 dark:accent-neutral-100"
                      />
                    </div>
                    <div className="flex justify-between items-center py-2 border-t border-white/10">
                       <span className="text-xs">Silence Recovery</span>
                       <div className="w-8 h-4 bg-neutral-900 dark:bg-neutral-100 rounded-full flex items-center px-0.5">
                         <div className="w-3 h-3 bg-white dark:bg-black rounded-full shadow-sm ml-auto" />
                       </div>
                    </div>
                 </div>
              </section>

              <section>
                <h3 className="text-[10px] font-bold uppercase tracking-widest opacity-40 mb-4">PWA & Stability</h3>
                <div className="glass rounded-[var(--radius-zen)] p-6 space-y-4">
                   <div className="flex justify-between items-center text-xs">
                      <span>Offline Mode</span>
                      <span className="text-green-500 font-bold uppercase text-[9px] tracking-widest">Standard Active</span>
                   </div>
                   <div className="flex justify-between items-center text-xs">
                      <span>Service Worker</span>
                      <span className="opacity-50">v1.2.0 (Stable)</span>
                   </div>
                   <button className="flex items-center gap-2 text-xs opacity-50 hover:opacity-100 transition-opacity pt-2">
                      <RefreshCw size={12} /> Force Re-sync Cache
                   </button>
                </div>
              </section>

              <div className="text-center pt-12 opacity-30">
                 <p className="text-[10px] font-bold uppercase tracking-widest">ZenHertz 2026 Core v1.4</p>
                 <p className="text-[9px] mt-1">iPhone 8 / iOS 16 Safe Implementation</p>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-[100dvh] paper-texture overflow-y-auto no-scrollbar pt-safe">
      <main className="max-w-md mx-auto relative safe-pb-nav">
        {renderContent()}
        
        {/* Floating Master Control */}
        <div className="fixed bottom-24 left-0 right-0 pointer-events-none z-40 px-6">
           <div className="max-w-md mx-auto flex justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={toggleGlobalPlayback}
                id="master-play-button"
                className="pointer-events-auto h-20 w-20 rounded-full glass shadow-2xl flex items-center justify-center text-[var(--color-zen-ink-light)] dark:text-[var(--color-zen-ink-dark)] border-2 border-white/20 dark:border-white/10"
              >
                {isPlaying ? <Pause size={32} fill="currentColor" /> : <Play size={32} fill="currentColor" className="ml-1" />}
              </motion.button>
           </div>
        </div>

        {/* Version History (Only in Settings) */}
        {state.activeTab === 'settings' && (
          <div className="px-8 pb-12 mt-4">
            <h3 className="text-[10px] font-bold uppercase tracking-widest opacity-40 mb-4">Version History</h3>
            <div className="space-y-3">
              <div className="p-4 glass rounded-xl border-l-2 border-green-500">
                <p className="text-[10px] font-bold uppercase">v1.4.2 — Current</p>
                <p className="text-[11px] opacity-70 mt-1">• iOS 16 Interactive Stability Fixes</p>
                <p className="text-[11px] opacity-70">• PWA Safe-Area Refinement</p>
              </div>
              <div className="p-4 glass rounded-xl opacity-40">
                <p className="text-[10px] font-bold uppercase">v1.4.0</p>
                <p className="text-[11px] mt-1">• Core Engine Expansion</p>
                <p className="text-[11px]">• Sync Lab Integration</p>
              </div>
            </div>
          </div>
        )}
      </main>

      <BottomNav />
    </div>
  );
}

// Support Components
const Activity = (props: any) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
);
