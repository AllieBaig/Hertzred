
import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import { get, set } from 'idb-keyval';
import { LayerId, LayerState, SessionState } from './types';
import { INITIAL_LAYER_STATE, LAYER_DEFINITIONS } from './constants';

interface AudioContextType {
  state: SessionState;
  updateLayer: (id: LayerId, updates: Partial<LayerState>) => void;
  toggleLayer: (id: LayerId) => void;
  setMasterVolume: (volume: number) => void;
  setActiveTab: (tab: SessionState['activeTab']) => void;
  isPlaying: boolean;
  toggleGlobalPlayback: () => void;
}

const AudioContext = createContext<AudioContextType | undefined>(undefined);

export const AudioProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<SessionState>({
    layers: INITIAL_LAYER_STATE,
    masterVolume: 0.8,
    activeTab: 'player'
  });
  const [isPlaying, setIsPlaying] = useState(false);
  
  // Refs for audio elements to avoid re-renders
  const audioRefs = useRef<Record<LayerId, HTMLAudioElement>>({} as any);

  // Initialize Audio Elements
  useEffect(() => {
    LAYER_DEFINITIONS.forEach((def) => {
      const audio = new Audio(def.url);
      audio.loop = true;
      audio.preload = 'auto';
      audio.volume = state.layers[def.id].volume * state.masterVolume;
      audio.playbackRate = state.layers[def.id].pitch;
      
      // Silence Recovery & Error Handling
      audio.addEventListener('stalled', () => {
        if (state.layers[def.id].enabled && isPlaying) {
          audio.load();
          audio.play().catch(console.error);
        }
      });
      
      audioRefs.current[def.id] = audio;
    });

    // Session Restore
    get('zenhertz_session').then((saved) => {
      if (saved) {
        setState((prev) => ({ ...prev, ...saved }));
      }
    });

    return () => {
      Object.values(audioRefs.current).forEach((a: HTMLAudioElement) => {
        a.pause();
        a.src = '';
      });
    };
  }, []);

  // Sync Audio Elements with State
  useEffect(() => {
    LAYER_DEFINITIONS.forEach((def) => {
      const audio = audioRefs.current[def.id];
      const layer = state.layers[def.id];
      
      if (!audio) return;

      // Update volume with master curve
      audio.volume = layer.volume * state.masterVolume;
      audio.playbackRate = layer.pitch;

      if (layer.enabled && isPlaying) {
        if (audio.paused) {
          audio.play().catch((err) => {
            console.warn(`Audio play blocked for ${def.id}:`, err);
            // Auto-recovery: if blocked, we might need a user gesture
          });
        }
      } else {
        if (!audio.paused) audio.pause();
      }
    });

    // Save session
    set('zenhertz_session', state);
    
    // Update Media Session
    if ('mediaSession' in navigator) {
      navigator.mediaSession.playbackState = isPlaying ? 'playing' : 'paused';
    }
  }, [state, isPlaying]);

  const updateLayer = (id: LayerId, updates: Partial<LayerState>) => {
    setState((prev) => ({
      ...prev,
      layers: {
        ...prev.layers,
        [id]: { ...prev.layers[id], ...updates }
      }
    }));
  };

  const toggleLayer = (id: LayerId) => {
    setState((prev) => ({
      ...prev,
      layers: {
        ...prev.layers,
        [id]: { ...prev.layers[id], enabled: !prev.layers[id].enabled }
      }
    }));
  };

  const setMasterVolume = (volume: number) => {
    setState(prev => ({ ...prev, masterVolume: volume }));
  };

  const setActiveTab = (tab: SessionState['activeTab']) => {
    setState(prev => ({ ...prev, activeTab: tab }));
  };

  const toggleGlobalPlayback = () => {
    setIsPlaying(prev => !prev);
  };

  return (
    <AudioContext.Provider value={{ 
      state, 
      updateLayer, 
      toggleLayer, 
      setMasterVolume, 
      setActiveTab, 
      isPlaying,
      toggleGlobalPlayback
    }}>
      {children}
    </AudioContext.Provider>
  );
};

export const useAudio = () => {
  const context = useContext(AudioContext);
  if (!context) throw new Error('useAudio must be used within AudioProvider');
  return context;
};
