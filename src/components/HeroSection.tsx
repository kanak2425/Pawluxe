import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Calendar, ShieldCheck, Heart, Star, ArrowRight, PawPrint, Cat, Dog } from 'lucide-react';
import { GroomingObjects3D } from './GroomingObjects3D';
import { soundEngine } from '../utils/audio';
import { heroDogImg, heroCatImg } from '../data/mockData';

interface HeroSectionProps {
  onOpenBooking: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenBooking }) => {
  const [activePet, setActivePet] = useState<'dog' | 'cat'>('dog');
  const [isWagging, setIsWagging] = useState(false);
  const [isPurring, setIsPurring] = useState(false);
  const [earWiggle, setEarWiggle] = useState(false);
  const [pawTrail, setPawTrail] = useState<{ id: number; x: number; y: number }[]>([]);

  // Automatic periodic tail wagging and ear movement
  useEffect(() => {
    const wagInterval = setInterval(() => {
      if (activePet === 'dog') {
        setIsWagging(true);
        setTimeout(() => setIsWagging(false), 2000);
      } else {
        setIsPurring(true);
        setTimeout(() => setIsPurring(false), 2000);
      }
    }, 4500);

    const earInterval = setInterval(() => {
      setEarWiggle(true);
      setTimeout(() => setEarWiggle(false), 800);
    }, 7000);

    return () => {
      clearInterval(wagInterval);
      clearInterval(earInterval);
    };
  }, [activePet]);

  // Mouse move paw trail
  const handleHeroMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (Math.random() > 0.85) {
      const rect = e.currentTarget.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const newPaw = { id: Date.now() + Math.random(), x, y };

      setPawTrail(prev => [...prev.slice(-6), newPaw]);
    }
  };

  const handlePetInteraction = () => {
    setEarWiggle(true);
    soundEngine.playChime();
    if (activePet === 'dog') {
      setIsWagging(true);
      setTimeout(() => setIsWagging(false), 2500);
    } else {
      setIsPurring(true);
      setTimeout(() => setIsPurring(false), 2500);
    }
  };

  return (
    <section
      onMouseMove={handleHeroMouseMove}
      className="relative min-h-[90vh] flex items-center justify-center pt-8 pb-16 overflow-hidden bg-[#FAFAF8]"
    >
      {/* Subtle Warm Highlight Gradient in background */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-gradient-to-br from-sky-200/40 via-mint-100/30 to-amber-100/20 blur-3xl pointer-events-none" />

      {/* Interactive Paw Print Trail Elements */}
      <div className="absolute inset-0 pointer-events-none z-10">
        {pawTrail.map(p => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0.7, scale: 0.6 }}
            animate={{ opacity: 0, scale: 1.1 }}
            transition={{ duration: 1.8, ease: 'easeOut' }}
            style={{ left: p.x, top: p.y }}
            className="absolute -translate-x-1/2 -translate-y-1/2 text-[#5AB8FF]/30"
          >
            <PawPrint size={24} className="fill-[#5AB8FF]/20" />
          </motion.div>
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Text Column */}
          <div className="lg:col-span-6 flex flex-col items-start space-y-6">
            {/* Top Pill Tag */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/90 border border-gray-200/80 shadow-sm backdrop-blur-md"
            >
              <div className="flex items-center text-amber-400 gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} className="fill-amber-400" />
                ))}
              </div>
              <span className="text-xs font-semibold text-gray-800">
                4.98 Rating &bull; 1,200+ Dogs & Cats Pampered
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#2C2C2C] leading-[1.12]"
            >
              Luxury Grooming for{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#5AB8FF] via-[#63D8B4] to-[#FF9E80]">
                Dogs & Cats
              </span>
            </motion.h1>

            {/* Subheading */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-lg sm:text-xl text-gray-600 max-w-xl font-normal leading-relaxed"
            >
              Gentle canine styling and specialized fear-free feline suites. Organic baths, custom cuts, and stress-free care for your beloved pets.
            </motion.p>

            {/* Pet Switcher Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="p-1.5 rounded-full bg-gray-200/70 border border-gray-200/80 flex items-center gap-1"
            >
              <button
                onClick={() => {
                  setActivePet('dog');
                  soundEngine.playBubblePop();
                }}
                className={`px-5 py-2 rounded-full text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
                  activePet === 'dog'
                    ? 'bg-white text-gray-900 shadow-md scale-105'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <span>🐕 Canine Grooming</span>
              </button>

              <button
                onClick={() => {
                  setActivePet('cat');
                  soundEngine.playBubblePop();
                }}
                className={`px-5 py-2 rounded-full text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
                  activePet === 'cat'
                    ? 'bg-white text-[#5AB8FF] shadow-md scale-105'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <span>🐱 Feline Spa Suite</span>
              </button>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="flex flex-wrap items-center gap-4 pt-2 w-full sm:w-auto"
            >
              {/* Primary Book Appointment */}
              <button
                onClick={onOpenBooking}
                className="group relative px-8 py-4 rounded-full bg-gradient-to-r from-[#5AB8FF] via-[#52b1fa] to-[#63D8B4] text-white text-base font-bold shadow-xl shadow-sky-500/25 hover:shadow-sky-500/40 hover:-translate-y-1 transition-all cursor-pointer flex items-center justify-center gap-3 w-full sm:w-auto overflow-hidden"
              >
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                <Calendar size={18} className="relative z-10" />
                <span className="relative z-10">
                  {activePet === 'cat' ? 'Book Cat Suite' : 'Book Appointment'}
                </span>
                <ArrowRight size={18} className="relative z-10 group-hover:translate-x-1 transition-transform" />
              </button>

              {/* Secondary Explore Services */}
              <a
                href="#services"
                className="px-7 py-4 rounded-full bg-white/90 border border-gray-200 hover:border-sky-300 text-gray-800 text-base font-semibold shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2 w-full sm:w-auto"
              >
                <span>Explore Services</span>
              </a>
            </motion.div>

            {/* Micro Trust Highlights */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="pt-6 border-t border-gray-200/60 grid grid-cols-3 gap-4 w-full"
            >
              <div className="flex items-center gap-2 text-xs font-semibold text-gray-700">
                <ShieldCheck size={16} className="text-[#63D8B4] shrink-0" />
                <span>Fear-Free & CFMG Certified</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-semibold text-gray-700">
                <Sparkles size={16} className="text-[#5AB8FF] shrink-0" />
                <span>100% Organic Products</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-semibold text-gray-700">
                <Heart size={16} className="text-[#FF9E80] shrink-0" />
                <span>Quiet Feline Suites</span>
              </div>
            </motion.div>
          </div>

          {/* Right Centerpiece Column: Interactive Dog / Cat Photo Card + 3D Grooming Objects */}
          <div className="lg:col-span-6 relative flex items-center justify-center min-h-[460px] sm:min-h-[540px]">
            {/* 3D Floating Grooming Objects Canvas Layer */}
            <div className="absolute inset-0 z-10 pointer-events-auto">
              <GroomingObjects3D />
            </div>

            {/* Central Realistic Groomed Pet Photo Card */}
            <motion.div
              initial={{ scale: 0.88, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              onClick={handlePetInteraction}
              className="relative z-20 group cursor-pointer"
            >
              {/* Outer Glow Ring */}
              <div className="absolute -inset-4 rounded-[40px] bg-gradient-to-tr from-[#5AB8FF]/20 via-[#63D8B4]/20 to-[#FF9E80]/20 blur-xl opacity-75 group-hover:opacity-100 transition-opacity" />

              {/* Main Photo Card */}
              <div className="relative w-[300px] sm:w-[380px] h-[380px] sm:h-[460px] rounded-[32px] p-3 bg-white/80 border border-white backdrop-blur-2xl shadow-2xl shadow-sky-900/10 overflow-hidden flex flex-col items-center">
                <div className="relative w-full h-full rounded-[24px] overflow-hidden bg-gradient-to-b from-sky-50 to-amber-50/50">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={activePet}
                      initial={{ opacity: 0, scale: 1.05 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.4 }}
                      src={activePet === 'dog' ? heroDogImg : heroCatImg}
                      alt={activePet === 'dog' ? 'Golden Retriever Groomed at PawLuxe' : 'Persian Cat Groomed at PawLuxe'}
                      className={`w-full h-full object-cover transition-transform duration-700 ${
                        earWiggle ? 'scale-105 rotate-1' : 'group-hover:scale-105'
                      }`}
                      referrerPolicy="no-referrer"
                    />
                  </AnimatePresence>

                  {/* Animated Pet Status Badge */}
                  <div className="absolute bottom-4 right-4 px-3.5 py-1.5 rounded-full bg-white/90 backdrop-blur-md border border-white shadow-lg flex items-center gap-2 text-xs font-bold text-gray-800">
                    {activePet === 'dog' ? (
                      <>
                        <motion.span
                          animate={isWagging ? { rotate: [0, 20, -20, 20, 0] } : {}}
                          transition={{ duration: 0.5, repeat: isWagging ? 3 : 0 }}
                          className="inline-block"
                        >
                          🐕
                        </motion.span>
                        <span>{isWagging ? 'Tail Wagging!' : 'Pet Max!'}</span>
                      </>
                    ) : (
                      <>
                        <motion.span
                          animate={isPurring ? { scale: [1, 1.2, 1] } : {}}
                          transition={{ duration: 0.5, repeat: isPurring ? 3 : 0 }}
                          className="inline-block"
                        >
                          🐱
                        </motion.span>
                        <span>{isPurring ? 'Purring softly! 🐾' : 'Pet Oliver!'}</span>
                      </>
                    )}
                  </div>

                  {/* Top Freshly Groomed Badge */}
                  <div className="absolute top-4 left-4 px-3.5 py-1.5 rounded-full bg-[#63D8B4] text-white text-xs font-extrabold shadow-md flex items-center gap-1.5">
                    <Sparkles size={13} />
                    <span>{activePet === 'dog' ? 'Freshly Pampered Dog' : 'Fluffy Feline Suite'}</span>
                  </div>
                </div>
              </div>

              {/* Side Floating Badge for Secondary Pet */}
              <motion.div
                whileHover={{ scale: 1.08 }}
                onClick={(e) => {
                  e.stopPropagation();
                  setActivePet(activePet === 'dog' ? 'cat' : 'dog');
                  soundEngine.playChime();
                }}
                className="absolute -top-3 -right-3 z-30 p-2 rounded-2xl bg-white/90 border border-white backdrop-blur-md shadow-xl flex items-center gap-2.5 cursor-pointer hover:bg-white"
              >
                <img
                  src={activePet === 'dog' ? heroCatImg : heroDogImg}
                  alt="Pet preview"
                  className="w-10 h-10 rounded-xl object-cover border border-gray-100"
                  referrerPolicy="no-referrer"
                />
                <div className="pr-2 text-left">
                  <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Switch to</p>
                  <p className="text-xs font-extrabold text-[#5AB8FF]">
                    {activePet === 'dog' ? 'Oliver (Cat)' : 'Max (Dog)'}
                  </p>
                </div>
              </motion.div>

              {/* Interactive Tooltip Callout */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -bottom-6 left-1/2 -translate-x-1/2 z-30 px-5 py-2.5 rounded-2xl bg-white border border-gray-100 shadow-xl flex items-center gap-3 text-xs font-semibold text-gray-800 whitespace-nowrap"
              >
                <div className="w-2.5 h-2.5 rounded-full bg-[#63D8B4] animate-ping" />
                <span>
                  {activePet === 'dog' ? 'Click Max to pet!' : 'Click Oliver for gentle purr!'}
                </span>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
