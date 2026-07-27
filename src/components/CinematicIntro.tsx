import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Volume2, VolumeX, FastForward, PawPrint } from 'lucide-react';
import { soundEngine } from '../utils/audio';

interface CinematicIntroProps {
  onComplete: () => void;
}

export const CinematicIntro: React.FC<CinematicIntroProps> = ({ onComplete }) => {
  const [step, setStep] = useState<'walking' | 'logo' | 'floating' | 'dissolve' | 'done'>('walking');
  const [activePawIndex, setActivePawIndex] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Paw walk trail coordinates
  const pawSteps = [
    { x: '15%', y: '65%', rot: -20 },
    { x: '28%', y: '58%', rot: 15 },
    { x: '40%', y: '52%', rot: -10 },
    { x: '50%', y: '50%', rot: 0 } // Center landing
  ];

  useEffect(() => {
    // 1. Paw walking steps sequence
    const pawTimer = setInterval(() => {
      setActivePawIndex(prev => {
        soundEngine.playBubblePop();
        if (prev < pawSteps.length - 1) {
          return prev + 1;
        } else {
          clearInterval(pawTimer);
          // Trigger transformation to logo
          setTimeout(() => {
            setStep('logo');
            soundEngine.playChime();
          }, 600);
          return prev;
        }
      });
    }, 550);

    return () => clearInterval(pawTimer);
  }, []);

  useEffect(() => {
    if (step === 'logo') {
      const floatTimer = setTimeout(() => {
        setStep('floating');
      }, 900);
      return () => clearTimeout(floatTimer);
    }
    if (step === 'floating') {
      const dissolveTimer = setTimeout(() => {
        setStep('dissolve');
      }, 1600);
      return () => clearTimeout(dissolveTimer);
    }
    if (step === 'dissolve') {
      const doneTimer = setTimeout(() => {
        setStep('done');
        onComplete();
      }, 1100);
      return () => clearTimeout(doneTimer);
    }
  }, [step, onComplete]);

  // Sparkles canvas effect for dissolve phase
  useEffect(() => {
    if (step !== 'dissolve') return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const particles = Array.from({ length: 150 }, () => ({
      x: width / 2 + (Math.random() - 0.5) * 200,
      y: height / 2 + (Math.random() - 0.5) * 200,
      vx: (Math.random() - 0.5) * 6,
      vy: (Math.random() - 0.5) * 6 - 2,
      size: 2 + Math.random() * 5,
      alpha: 1,
      color: ['#5AB8FF', '#63D8B4', '#FF9E80', '#FFD700'][Math.floor(Math.random() * 4)]
    }));

    let animId: number;
    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= 0.015;
        if (p.alpha > 0) {
          ctx.save();
          ctx.globalAlpha = Math.max(0, p.alpha);
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      });
      animId = requestAnimationFrame(draw);
    };
    draw();

    return () => cancelAnimationFrame(animId);
  }, [step]);

  const toggleSound = () => {
    const muted = soundEngine.toggleMute();
    setIsMuted(muted);
  };

  const handleSkip = () => {
    setStep('done');
    onComplete();
  };

  if (step === 'done') return null;

  return (
    <AnimatePresence>
      <motion.div
        key="cinematic-overlay"
        initial={{ opacity: 1 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0, transition: { duration: 1.2, ease: 'easeInOut' } }}
        className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#FAFAF8] overflow-hidden select-none"
      >
        {/* Top Controls: Sound & Skip */}
        <div className="absolute top-6 right-6 z-50 flex items-center gap-3">
          <button
            onClick={toggleSound}
            className="p-3 rounded-full bg-white/80 border border-gray-200 shadow-sm hover:bg-white text-gray-700 transition-all cursor-pointer flex items-center gap-2 text-xs font-medium"
          >
            {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} className="text-[#5AB8FF]" />}
            <span>{isMuted ? 'Muted' : 'Sound On'}</span>
          </button>

          <button
            onClick={handleSkip}
            className="px-4 py-2.5 rounded-full bg-white/80 border border-gray-200 shadow-sm hover:bg-white text-gray-700 transition-all cursor-pointer flex items-center gap-2 text-xs font-semibold"
          >
            <span>Skip Intro</span>
            <FastForward size={14} className="text-[#63D8B4]" />
          </button>
        </div>

        {/* Floating background ambient soap bubbles */}
        <div className="absolute inset-0 pointer-events-none opacity-40">
          {[...Array(12)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full border border-sky-300/60 bg-gradient-to-tr from-sky-200/30 to-mint-200/30 backdrop-blur-[1px]"
              style={{
                width: 20 + (i % 4) * 15,
                height: 20 + (i % 4) * 15,
                left: `${(i * 8.5) % 90 + 5}%`,
                bottom: '-40px'
              }}
              animate={{
                y: ['0vh', '-110vh'],
                x: [0, (i % 2 === 0 ? 30 : -30)]
              }}
              transition={{
                duration: 6 + (i % 3) * 2,
                repeat: Infinity,
                ease: 'linear',
                delay: i * 0.3
              }}
            />
          ))}
        </div>

        {/* Phase 1: Paw Steps Walking Trail */}
        {step === 'walking' && (
          <div className="relative w-full h-full">
            {pawSteps.map((p, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.3 }}
                animate={{
                  opacity: idx <= activePawIndex ? 0.9 : 0,
                  scale: idx <= activePawIndex ? (idx === 3 ? 1.4 : 1) : 0.3
                }}
                transition={{ duration: 0.4, ease: 'backOut' }}
                style={{ left: p.x, top: p.y }}
                className="absolute -translate-x-1/2 -translate-y-1/2 text-amber-400 drop-shadow-[0_0_15px_rgba(251,191,36,0.6)]"
              >
                <div style={{ transform: `rotate(${p.rot}deg)` }}>
                  <PawPrint size={idx === 3 ? 64 : 44} className="fill-amber-400/90 text-amber-500" />
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* Phase 2 & 3: Polished 3D Logo & Floating 3D Accessories */}
        {(step === 'logo' || step === 'floating' || step === 'dissolve') && (
          <div className="relative flex flex-col items-center justify-center">
            {/* Sparkling Canvas for Dissolve */}
            <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none z-30" />

            {/* Central Polished Logo */}
            <motion.div
              initial={{ scale: 0.2, opacity: 0, rotateY: -180 }}
              animate={
                step === 'dissolve'
                  ? { scale: 1.8, opacity: 0, filter: 'blur(10px)' }
                  : { scale: 1, opacity: 1, rotateY: 0 }
              }
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-20 flex flex-col items-center justify-center"
            >
              <div className="relative p-6 rounded-3xl bg-white/80 border border-white backdrop-blur-xl shadow-2xl shadow-sky-500/20 flex items-center justify-center">
                {/* 3D Gold Paw Emblem */}
                <div className="relative w-24 h-24 rounded-2xl bg-gradient-to-tr from-[#5AB8FF] via-[#63D8B4] to-[#FF9E80] p-[3px] shadow-lg shadow-sky-400/30">
                  <div className="w-full h-full bg-white rounded-[13px] flex items-center justify-center">
                    <PawPrint size={52} className="text-[#5AB8FF] fill-[#5AB8FF]/20" />
                  </div>
                </div>
              </div>

              {/* Brand Name */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="mt-6 text-center"
              >
                <h1 className="text-4xl font-extrabold tracking-tight text-[#2C2C2C]">
                  Paw<span className="text-transparent bg-clip-text bg-gradient-to-r from-[#5AB8FF] to-[#63D8B4]">Luxe</span>
                </h1>
                <p className="text-sm font-medium tracking-widest text-gray-500 uppercase mt-1">
                  Luxury Pet Spa & Grooming
                </p>
              </motion.div>
            </motion.div>

            {/* Floating 3D Accessories in Orbit */}
            {(step === 'floating' || step === 'dissolve') && (
              <div className="absolute inset-0 w-[500px] h-[500px] -translate-x-1/2 -translate-y-1/2 left-1/2 top-1/2 pointer-events-none">
                {[
                  { label: '✂️ Scissors', pos: 'top-0 left-10', rot: -15 },
                  { label: '🧴 Shampoo', pos: 'top-10 right-8', rot: 20 },
                  { label: '🪮 Comb', pos: 'bottom-16 left-6', rot: -25 },
                  { label: '🦴 Bone', pos: 'bottom-12 right-12', rot: 15 },
                  { label: '🎀 Ribbon', pos: 'top-1/2 -left-12', rot: -10 },
                  { label: '🧸 Paw Toy', pos: 'top-1/2 -right-12', rot: 10 }
                ].map((item, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, scale: 0.2, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: [0, -12, 0] }}
                    transition={{
                      duration: 0.6 + idx * 0.1,
                      y: { repeat: Infinity, duration: 2.5 + idx * 0.3, ease: 'easeInOut' }
                    }}
                    className={`absolute ${item.pos} px-3.5 py-2 rounded-2xl bg-white/90 border border-gray-100 shadow-lg text-sm font-semibold text-gray-800 flex items-center gap-2`}
                    style={{ transform: `rotate(${item.rot}deg)` }}
                  >
                    <span>{item.label}</span>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Ambient tagline footer during cinematic */}
        <div className="absolute bottom-10 text-xs font-medium text-gray-400 tracking-wide uppercase">
          Crafting Unrivaled Pampering Experiences
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
