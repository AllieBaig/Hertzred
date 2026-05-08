
import { AudioLayer, LayerId, LayerState } from './types';

export const LAYER_DEFINITIONS: AudioLayer[] = [
  { id: 'main', label: 'Main Audio', category: 'Main Audio', url: 'https://cdn.pixabay.com/download/audio/2022/03/10/audio_c3527454c2.mp3?filename=lofi-study-112191.mp3' },
  { id: 'subliminal', label: 'Subliminal', category: 'Main Audio', url: 'https://cdn.pixabay.com/download/audio/2021/08/04/audio_333887c2fb.mp3' },
  { id: 'binaural', label: 'Binaural', category: 'Frequency', url: 'https://cdn.pixabay.com/download/audio/2022/01/18/audio_d0d66ca8c4.mp3' },
  { id: 'pure_hz', label: 'Pure Hz', category: 'Frequency', url: 'https://cdn.pixabay.com/download/audio/2022/01/18/audio_d0d66ca8c4.mp3' },
  { id: 'isochronic', label: 'Isochronic', category: 'Frequency', url: 'https://cdn.pixabay.com/download/audio/2022/01/18/audio_d0d66ca8c4.mp3' },
  { id: 'solfeggio', label: 'Solfeggio', category: 'Frequency', url: 'https://cdn.pixabay.com/download/audio/2022/01/18/audio_d0d66ca8c4.mp3' },
  { id: 'schumann', label: 'Schumann', category: 'Frequency', url: 'https://cdn.pixabay.com/download/audio/2022/01/18/audio_d0d66ca8c4.mp3' },
  { id: 'nature', label: 'Nature (Hz)', category: 'Soundscape', url: 'https://cdn.pixabay.com/download/audio/2022/03/10/audio_556f8f8ed2.mp3' },
  { id: 'noise', label: 'Noise (Hz)', category: 'Soundscape', url: 'https://cdn.pixabay.com/download/audio/2022/01/18/audio_510dfc9489.mp3' },
  { id: 'didgeridoo', label: 'Didgeridoo', category: 'Soundscape', url: 'https://cdn.pixabay.com/download/audio/2021/08/04/audio_c488347895.mp3' },
  { id: 'drumming', label: 'Drumming', category: 'Soundscape', url: 'https://cdn.pixabay.com/download/audio/2022/01/18/audio_73138b7e9a.mp3' },
  { id: 'mental_toughness', label: 'Mental Toughness', category: 'Sync Lab', url: 'https://cdn.pixabay.com/download/audio/2022/03/10/audio_c3527454c2.mp3' },
  { id: 'dual_mode', label: 'Dual Mode', category: 'Sync Lab', url: 'https://cdn.pixabay.com/download/audio/2022/01/18/audio_d0d66ca8c4.mp3' },
];

export const INITIAL_LAYER_STATE: Record<LayerId, LayerState> = LAYER_DEFINITIONS.reduce((acc, layer) => {
  acc[layer.id] = {
    id: layer.id,
    enabled: false,
    volume: 0.5,
    pitch: 1.0,
    hz: 432,
    panning: 0
  };
  return acc;
}, {} as Record<LayerId, LayerState>);
