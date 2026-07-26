import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

const tracks = [
  {
    id: 'deep-space',
    name: '深空静默',
    icon: '🌌',
    desc: '低频太空环境音',
    freq: 110,
    type: 'sine',
    gain: 0.03,
  },
  {
    id: 'stellar-wind',
    name: '星际风',
    icon: '💨',
    desc: '模拟太阳风粒子声',
    freq: 200,
    type: 'sawtooth',
    gain: 0.015,
    modFreq: 0.5,
  },
  {
    id: 'orbital',
    name: '轨道共振',
    icon: '🛰️',
    desc: '空间站轨道环境',
    freq: 150,
    type: 'triangle',
    gain: 0.02,
    modFreq: 0.1,
  },
  {
    id: 'cosmic',
    name: '宇宙微波',
    icon: '✨',
    desc: '类宇宙微波背景',
    freq: 80,
    type: 'sine',
    gain: 0.025,
  },
];

export default function AmbientAudio() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTrack, setCurrentTrack] = useState('deep-space');
  const [volume, setVolume] = useState(0.3);
  const audioCtxRef = useRef(null);
  const nodesRef = useRef({});
  const masterGainRef = useRef(null);

  useEffect(() => {
    return () => {
      if (audioCtxRef.current) {
        audioCtxRef.current.close();
      }
    };
  }, []);

  const startAudio = () => {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    audioCtxRef.current = ctx;

    const masterGain = ctx.createGain();
    masterGain.gain.value = volume;
    masterGain.connect(ctx.destination);
    masterGainRef.current = masterGain;

    tracks.forEach((track) => {
      const osc = ctx.createOscillator();
      osc.type = track.type;
      osc.frequency.value = track.freq;

      const gainNode = ctx.createGain();
      gainNode.gain.value = track.id === currentTrack ? track.gain : 0;

      if (track.modFreq) {
        const modOsc = ctx.createOscillator();
        modOsc.type = 'sine';
        modOsc.frequency.value = track.modFreq;
        const modGain = ctx.createGain();
        modGain.gain.value = track.freq * 0.3;
        modOsc.connect(modGain);
        modGain.connect(osc.frequency);
        modOsc.start();
      }

      osc.connect(gainNode);
      gainNode.connect(masterGain);
      osc.start();

      nodesRef.current[track.id] = { osc, gain: gainNode };
    });

    setIsPlaying(true);
  };

  const switchTrack = (trackId) => {
    setCurrentTrack(trackId);
    if (!nodesRef.current) return;

    tracks.forEach((track) => {
      const node = nodesRef.current[track.id];
      if (node?.gain) {
        const targetValue = track.id === trackId ? track.gain : 0;
        node.gain.gain.linearRampToValueAtTime(
          targetValue,
          audioCtxRef.current.currentTime + 0.5
        );
      }
    });
  };

  const handleVolume = (val) => {
    setVolume(val);
    const ctx = audioCtxRef.current;
    const masterGain = masterGainRef.current;
    if (ctx && masterGain) {
      // Ramp rather than assign: a step change on an audio param clicks.
      masterGain.gain.linearRampToValueAtTime(val, ctx.currentTime + 0.05);
    }
  };

  const playClickSound = () => {
    const ctx = audioCtxRef.current;
    if (!ctx) return;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.value = 800;
    gain.gain.setValueAtTime(0.1, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.15);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + 0.15);
  };

  return (
    <>
      {/* Floating Audio Button */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => {
          if (!isPlaying) {
            startAudio();
          } else {
            playClickSound();
          }
        }}
        className="fixed bottom-6 right-20 z-50 w-12 h-12 bg-gradient-to-br from-purple-500/60 to-blue-500/60 backdrop-blur-xl border border-white/20 rounded-full shadow-lg shadow-purple-500/20 flex items-center justify-center cursor-pointer"
      >
        <span className="text-xl">{isPlaying ? '🔊' : '🔇'}</span>
        {isPlaying && (
          <span className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-deep-space" />
        )}
      </motion.button>

      {/* Audio Panel */}
      {isPlaying && (
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          className="fixed bottom-24 right-20 z-50 w-72 bg-gradient-to-b from-cosmic-blue/95 to-deep-space/95 backdrop-blur-xl border border-white/10 rounded-2xl p-4 shadow-2xl"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <span className="text-xl">🎵</span>
              <span className="font-orbitron text-sm text-white">太空音效</span>
            </div>
            <button
              onClick={() => {
                if (audioCtxRef.current) {
                  audioCtxRef.current.close();
                  audioCtxRef.current = null;
                  nodesRef.current = {};
                  setIsPlaying(false);
                }
              }}
              className="w-6 h-6 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:text-white cursor-pointer bg-transparent text-xs"
            >
              ✕
            </button>
          </div>

          {/* Volume Slider */}
          <div className="flex items-center gap-2 mb-3">
            <span className="text-white/40">🔉</span>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={volume}
              onChange={(e) => handleVolume(parseFloat(e.target.value))}
              className="flex-1 h-1 bg-white/10 rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-stellar-gold"
            />
            <span className="text-white/40">🔊</span>
          </div>

          {/* Track List */}
          <div className="space-y-1">
            {tracks.map((track) => (
              <motion.button
                key={track.id}
                whileHover={{ x: 3 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => switchTrack(track.id)}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-all cursor-pointer bg-transparent border-none ${
                  currentTrack === track.id
                    ? 'bg-stellar-gold/10 text-stellar-gold'
                    : 'hover:bg-white/5 text-white/60'
                }`}
              >
                <span>{track.icon}</span>
                <div className="text-left">
                  <div className="font-mono text-xs">{track.name}</div>
                  <div className="text-white/30 text-[10px]">{track.desc}</div>
                </div>
                {currentTrack === track.id && (
                  <div className="ml-auto w-2 h-2 rounded-full bg-stellar-gold animate-pulse" />
                )}
              </motion.button>
            ))}
          </div>
        </motion.div>
      )}
    </>
  );
}
