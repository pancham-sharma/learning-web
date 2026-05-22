import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, Volume2, CloudRain, Wind, Flame, Droplets, VolumeX, Sparkles, X } from 'lucide-react';

interface SoundPreset {
  id: string;
  name: string;
  icon: React.ComponentType<any>;
  description: string;
}

const PRESETS: SoundPreset[] = [
  { id: 'rain', name: 'Forest Rain', icon: CloudRain, description: 'Soothing rain falling on mossy leaves' },
  { id: 'wind', name: 'Whispering Wind', icon: Wind, description: 'Gentle breeze sweeping through forest pines' },
  { id: 'fire', name: 'Campfire Crackle', icon: Flame, description: 'Warm embers popping in a quiet clearing' },
  { id: 'brook', name: 'Summer Brook', icon: Droplets, description: 'Water bubbling softly over smooth stones' }
];

export const SanctuarySounds: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeSound, setActiveSound] = useState<string>('rain');
  const [volume, setVolume] = useState<number>(0.5);
  const [isMuted, setIsMuted] = useState(false);

  // Audio nodes and context refs
  const audioCtxRef = useRef<AudioContext | null>(null);
  const mainGainRef = useRef<GainNode | null>(null);
  const activeNodesRef = useRef<{
    source?: AudioBufferSourceNode;
    filter?: BiquadFilterNode;
    lfo?: OscillatorNode;
    lfoGain?: GainNode;
    intervalId?: number;
  }>({});

  // Canvas visualizer ref
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animationFrameId = useRef<number | null>(null);

  // Toggle drawer open state
  const toggleDrawer = () => setIsOpen(!isOpen);

  // Initialize Audio Context on demand
  const initAudio = () => {
    if (!audioCtxRef.current) {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      const ctx = new AudioCtx();
      const mainGain = ctx.createGain();
      mainGain.gain.setValueAtTime(isMuted ? 0 : volume, ctx.currentTime);
      mainGain.connect(ctx.destination);

      audioCtxRef.current = ctx;
      mainGainRef.current = mainGain;
    }
    if (audioCtxRef.current.state === 'suspended') {
      audioCtxRef.current.resume();
    }
  };

  // Generate pink noise buffer
  const createPinkNoiseBuffer = (ctx: AudioContext): AudioBuffer => {
    const bufferSize = 2 * ctx.sampleRate;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const output = buffer.getChannelData(0);
    
    // Voss-McCartney algorithm for high-quality pink noise
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      b3 = 0.86650 * b3 + white * 0.3104856;
      b4 = 0.55000 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.0168980;
      const pink = b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362;
      b6 = white * 0.115926;
      output[i] = pink * 0.12; // normalise
    }
    return buffer;
  };

  // Generate white noise buffer
  const createWhiteNoiseBuffer = (ctx: AudioContext): AudioBuffer => {
    const bufferSize = 2 * ctx.sampleRate;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const output = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      output[i] = (Math.random() * 2 - 1) * 0.25;
    }
    return buffer;
  };

  // Stop active synthesizer nodes
  const stopSynthesis = () => {
    const nodes = activeNodesRef.current;
    if (nodes.source) {
      try { nodes.source.stop(); } catch (e) {}
      nodes.source.disconnect();
    }
    if (nodes.filter) nodes.filter.disconnect();
    if (nodes.lfo) {
      try { nodes.lfo.stop(); } catch (e) {}
      nodes.lfo.disconnect();
    }
    if (nodes.lfoGain) nodes.lfoGain.disconnect();
    if (nodes.intervalId) {
      window.clearInterval(nodes.intervalId);
    }
    activeNodesRef.current = {};
  };

  // Synthesize selected sound preset
  const startSynthesis = (soundId: string) => {
    stopSynthesis();
    if (!audioCtxRef.current || !mainGainRef.current) return;

    const ctx = audioCtxRef.current;
    const mainGain = mainGainRef.current;

    if (soundId === 'rain') {
      // 1. Loop Pink Noise
      const buffer = createPinkNoiseBuffer(ctx);
      const source = ctx.createBufferSource();
      source.buffer = buffer;
      source.loop = true;

      // 2. Bandpass filter for base rumble and splash
      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.Q.setValueAtTime(1.0, ctx.currentTime);
      filter.frequency.setValueAtTime(750, ctx.currentTime);

      source.connect(filter);
      filter.connect(mainGain);
      source.start();

      // 3. Synthesize individual rain drop crackles (random impulses)
      const intervalId = window.setInterval(() => {
        if (!isPlaying || activeSound !== 'rain') return;
        
        // Random chance of drip
        if (Math.random() > 0.4) {
          const dripGain = ctx.createGain();
          dripGain.gain.setValueAtTime(0.001, ctx.currentTime);
          
          const dripFilter = ctx.createBiquadFilter();
          dripFilter.type = 'highpass';
          dripFilter.frequency.setValueAtTime(2500 + Math.random() * 1500, ctx.currentTime);
          
          const dripSource = ctx.createBufferSource();
          dripSource.buffer = buffer;
          
          dripSource.connect(dripFilter);
          dripFilter.connect(dripGain);
          dripGain.connect(mainGain);
          
          // Fast fade trigger
          const now = ctx.currentTime;
          const dripVol = 0.08 + Math.random() * 0.15;
          dripGain.gain.setValueAtTime(0, now);
          dripGain.gain.linearRampToValueAtTime(dripVol, now + 0.002);
          dripGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.04 + Math.random() * 0.05);
          
          dripSource.start(now);
          dripSource.stop(now + 0.15);
          
          // Cleanup after node ends
          setTimeout(() => {
            dripSource.disconnect();
            dripFilter.disconnect();
            dripGain.disconnect();
          }, 200);
        }
      }, 40);

      activeNodesRef.current = { source, filter, intervalId };

    } else if (soundId === 'wind') {
      // 1. Loop White Noise
      const buffer = createWhiteNoiseBuffer(ctx);
      const source = ctx.createBufferSource();
      source.buffer = buffer;
      source.loop = true;

      // 2. Lowpass filter for the deep hollow gust sound
      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.Q.setValueAtTime(1.5, ctx.currentTime);
      filter.frequency.setValueAtTime(400, ctx.currentTime);

      // 3. LFO to sweep the filter frequency slowly (gust modulation)
      const lfo = ctx.createOscillator();
      lfo.frequency.setValueAtTime(0.06, ctx.currentTime); // very slow sweep: ~16 seconds per cycle
      
      const lfoGain = ctx.createGain();
      lfoGain.gain.setValueAtTime(250, ctx.currentTime); // modulation depth (+/- 250Hz)

      lfo.connect(lfoGain);
      lfoGain.connect(filter.frequency);

      source.connect(filter);
      filter.connect(mainGain);

      lfo.start();
      source.start();

      activeNodesRef.current = { source, filter, lfo, lfoGain };

    } else if (soundId === 'fire') {
      // 1. Low frequency crackle/rumble base
      const buffer = createWhiteNoiseBuffer(ctx);
      const rumbleSource = ctx.createBufferSource();
      rumbleSource.buffer = buffer;
      rumbleSource.loop = true;
      
      const rumbleFilter = ctx.createBiquadFilter();
      rumbleFilter.type = 'lowpass';
      rumbleFilter.frequency.setValueAtTime(90, ctx.currentTime);

      const rumbleGain = ctx.createGain();
      rumbleGain.gain.setValueAtTime(0.7, ctx.currentTime);

      rumbleSource.connect(rumbleFilter);
      rumbleFilter.connect(rumbleGain);
      rumbleGain.connect(mainGain);
      rumbleSource.start();

      // 2. Schedule randomized popping fire ember crackles
      const intervalId = window.setInterval(() => {
        if (!isPlaying || activeSound !== 'fire') return;

        // Micro-pop schedule
        if (Math.random() > 0.65) {
          const popGain = ctx.createGain();
          const popFilter = ctx.createBiquadFilter();
          popFilter.type = 'bandpass';
          popFilter.frequency.setValueAtTime(1500 + Math.random() * 2000, ctx.currentTime);
          popFilter.Q.setValueAtTime(3.0, ctx.currentTime);

          const popSource = ctx.createBufferSource();
          popSource.buffer = buffer;

          popSource.connect(popFilter);
          popFilter.connect(popGain);
          popGain.connect(mainGain);

          const now = ctx.currentTime;
          const popVol = 0.15 + Math.random() * 0.35;
          popGain.gain.setValueAtTime(0, now);
          popGain.gain.linearRampToValueAtTime(popVol, now + 0.001);
          popGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.01 + Math.random() * 0.015);

          popSource.start(now);
          popSource.stop(now + 0.05);

          setTimeout(() => {
            popSource.disconnect();
            popFilter.disconnect();
            popGain.disconnect();
          }, 100);
        }
      }, 50);

      activeNodesRef.current = { source: rumbleSource, filter: rumbleFilter, intervalId };

    } else if (soundId === 'brook') {
      // 1. Loop Pink Noise
      const buffer = createPinkNoiseBuffer(ctx);
      const source = ctx.createBufferSource();
      source.buffer = buffer;
      source.loop = true;

      // 2. Bandpass filter centered around watery frequencies
      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.Q.setValueAtTime(3.0, ctx.currentTime);
      filter.frequency.setValueAtTime(800, ctx.currentTime);

      // 3. Fast random LFO to simulate splashing bubbles
      const lfo = ctx.createOscillator();
      lfo.frequency.setValueAtTime(1.5, ctx.currentTime); // 1.5Hz bubble rate

      const lfoGain = ctx.createGain();
      lfoGain.gain.setValueAtTime(350, ctx.currentTime); // modulate up/down by 350Hz

      lfo.connect(lfoGain);
      lfoGain.connect(filter.frequency);

      source.connect(filter);
      filter.connect(mainGain);

      lfo.start();
      source.start();

      activeNodesRef.current = { source, filter, lfo, lfoGain };
    }
  };

  // Sync state changes with synthesizer
  useEffect(() => {
    if (isPlaying) {
      initAudio();
      startSynthesis(activeSound);
    } else {
      stopSynthesis();
    }
    return () => stopSynthesis();
  }, [isPlaying, activeSound]);

  // Handle volume changes
  useEffect(() => {
    if (mainGainRef.current && audioCtxRef.current) {
      const now = audioCtxRef.current.currentTime;
      mainGainRef.current.gain.linearRampToValueAtTime(isMuted ? 0 : volume, now + 0.05);
    }
  }, [volume, isMuted]);

  // Visualizer Animation loop (Canvas-based)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = canvas.width = canvas.offsetWidth;
    let height = canvas.height = canvas.offsetHeight;

    // Resize handler
    const handleResize = () => {
      if (canvas) {
        width = canvas.width = canvas.offsetWidth;
        height = canvas.height = canvas.offsetHeight;
      }
    };
    window.addEventListener('resize', handleResize);

    const waves = [
      { speed: 0.03, amplitude: 8, wavelength: 40, offset: 0, color: 'rgba(40, 56, 39, 0.15)' },
      { speed: -0.02, amplitude: 12, wavelength: 60, offset: 0, color: 'rgba(151, 71, 35, 0.1)' },
      { speed: 0.04, amplitude: 5, wavelength: 25, offset: 0, color: 'rgba(173, 192, 168, 0.2)' }
    ];

    // Animation frame callback
    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      if (isPlaying) {
        // Draw liquid wave structures
        waves.forEach(wave => {
          ctx.beginPath();
          ctx.moveTo(0, height / 2);
          for (let x = 0; x < width; x++) {
            const y = height / 2 + Math.sin(x / wave.wavelength + wave.offset) * wave.amplitude;
            ctx.lineTo(x, y);
          }
          ctx.lineTo(width, height);
          ctx.lineTo(0, height);
          ctx.fillStyle = wave.color;
          ctx.fill();
          
          wave.offset += wave.speed;
        });
      } else {
        // Static flat line when paused
        ctx.beginPath();
        ctx.moveTo(0, height / 2);
        ctx.lineTo(width, height / 2);
        ctx.strokeStyle = 'rgba(74, 88, 71, 0.15)';
        ctx.lineWidth = 2;
        ctx.stroke();
      }

      animationFrameId.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', handleResize);
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }
    };
  }, [isPlaying]);

  return (
    <div className="relative">
      {/* Floating Toggle Button (Leaf/Sparkles theme) */}
      <button
        onClick={toggleDrawer}
        className={`fixed bottom-20 md:bottom-6 right-6 z-[100] btn-icon w-12 h-12 shadow-xl border border-glass backdrop-blur-md transition-all duration-300 ${
          isPlaying 
            ? 'bg-violet-600 text-white border-violet-500 hover:bg-violet-700 hover:border-violet-600' 
            : 'bg-glass text-slate-700 dark:text-slate-200 hover:border-violet-500/40'
        }`}
        aria-label="Sanctuary Focus Sounds"
        title="Mindful Focus Ambient Sounds"
      >
        <Sparkles className={`w-5 h-5 ${isPlaying ? 'animate-spin-slow' : ''}`} />
      </button>

      {/* Glassmorphic Sound Drawer Panel */}
      {isOpen && (
        <div className="fixed bottom-36 md:bottom-20 right-6 z-[100] w-80 p-5 rounded-3xl glass-card animate-scale-in">
          {/* Header */}
          <div className="flex justify-between items-center mb-4 border-b border-glass/40 pb-2.5">
            <div className="flex items-center space-x-1.5">
              <Sparkles className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
              <h3 className="font-display font-semibold text-sm text-slate-900 dark:text-slate-100">
                Focus Sanctuary
              </h3>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 hover:bg-slate-500/10 rounded-full transition-colors text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <p className="text-[11px] text-slate-600 dark:text-slate-400 mb-3.5 leading-relaxed">
            Drown out external noise and settle into deep concentration with high-fidelity, procedurally generated ambient environments.
          </p>

          {/* Sound Presets Grid */}
          <div className="grid grid-cols-2 gap-2.5 mb-4">
            {PRESETS.map(preset => {
              const Icon = preset.icon;
              const isPresetSelected = activeSound === preset.id;
              return (
                <button
                  key={preset.id}
                  onClick={() => {
                    initAudio();
                    setActiveSound(preset.id);
                    setIsPlaying(true);
                  }}
                  className={`flex flex-col items-center justify-center p-3 rounded-2xl border text-center transition-all ${
                    isPresetSelected && isPlaying
                      ? 'bg-violet-500/10 border-violet-500/50 text-violet-700 dark:text-violet-300 shadow-sm shadow-violet-500/5'
                      : 'bg-slate-200/20 dark:bg-slate-900/30 border-glass hover:bg-slate-200/40 dark:hover:bg-slate-900/50 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  <Icon className={`w-5 h-5 mb-1.5 ${isPresetSelected && isPlaying ? 'scale-110' : ''}`} />
                  <span className="text-[11px] font-bold block">{preset.name}</span>
                </button>
              );
            })}
          </div>

          {/* Canvas Wave Visualizer */}
          <div className="w-full h-10 rounded-xl overflow-hidden bg-slate-950/5 dark:bg-slate-950/20 border border-glass/40 relative mb-4">
            <canvas ref={canvasRef} className="w-full h-full" />
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <span className="text-[10px] uppercase tracking-widest font-mono text-slate-600 dark:text-slate-500">
                {isPlaying ? `${activeSound} synthesizer active` : 'synthesizer idle'}
              </span>
            </div>
          </div>

          {/* Control Bar: Play / Volume */}
          <div className="flex items-center justify-between gap-3">
            <button
              onClick={() => {
                initAudio();
                setIsPlaying(!isPlaying);
              }}
              className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                isPlaying
                  ? 'bg-indigo-600 hover:bg-indigo-700 text-white'
                  : 'bg-violet-600 hover:bg-violet-700 text-white'
              }`}
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-white ml-0.5" />}
            </button>

            {/* Volume Control */}
            <div className="flex-1 flex items-center space-x-2 bg-slate-500/5 dark:bg-slate-500/10 border border-glass/40 rounded-full px-3 py-1.5">
              <button
                onClick={() => setIsMuted(!isMuted)}
                className="text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
              >
                {isMuted || volume === 0 ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              </button>
              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={isMuted ? 0 : volume}
                onChange={e => {
                  setVolume(parseFloat(e.target.value));
                  if (isMuted) setIsMuted(false);
                }}
                className="flex-1 h-1.5 bg-slate-300 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-violet-600"
                style={{ padding: 0, boxShadow: 'none' }}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SanctuarySounds;
