
export type LayerId = 
  | 'main' | 'subliminal' | 'binaural' | 'nature' | 'noise' 
  | 'didgeridoo' | 'pure_hz' | 'isochronic' | 'solfeggio' 
  | 'schumann' | 'drumming' | 'mental_toughness' | 'dual_mode';

export interface AudioLayer {
  id: LayerId;
  label: string;
  category: 'Main Audio' | 'Frequency' | 'Soundscape' | 'Sync Lab';
  url: string; // Placeholder or frequency generation info
  isPremium?: boolean;
}

export interface LayerState {
  id: LayerId;
  enabled: boolean;
  volume: number; // 0 to 1
  pitch: number; // 0.5 to 2.0
  hz?: number; // For frequency layers
  panning?: number; // -1 to 1 for spatial
}

export interface SessionState {
  layers: Record<LayerId, LayerState>;
  masterVolume: number;
  activeTab: 'player' | 'profiles' | 'settings';
}
