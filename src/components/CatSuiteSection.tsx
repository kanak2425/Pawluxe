import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ShieldCheck, Heart, Calendar, ArrowRight, VolumeX, Flame, Volume2 } from 'lucide-react';
import { heroCatImg, ragdollCatImg } from '../data/mockData';
import { soundEngine } from '../utils/audio';

interface CatSuiteSectionProps {
  onBookCatSuite: () => void;
}

export const CatSuiteSection: React.FC<CatSuiteSectionProps> = ({ onBookCatSuite }) => {
  const [activePhoto, setActivePhoto] = useState<'persian' | 'ragdoll'>('persian');
  const [isPurring, setIsPurring] = useState(false);

  const handleCatPet = () => {
    setIsPurring(true);
    soundEngine.playChime();
    setTimeout(() => setIsPurring(false), 2000);
  };

  return (
    <section className="py-20 bg-gradient-to-b from-[#FAFAF8] via-sky-50/40 to-[#FAFAF8] relative overflow-hidden">
      {/* Subtle Background Glow */}
      <div className="absolute top-1/2 right-10 -translate-y-1/2 w-96 h-96 rounded-full bg-sky-200/30 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="bg-white/80 border border-white backdrop-blur-2xl rounded-[36px] p-8 sm:p-12 shadow-2xl shadow-sky-900/10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Visual Column - Cat Photos Showcase */}
          <div className="lg:col-span-6 relative flex flex-col items-center">
            <div
              onClick={handleCatPet}
              className="relative group cursor-pointer w-full max-w-md h-[360px] sm:h-[420px] rounded-[32px] overflow-hidden p-3 bg-white border border-gray-100 shadow-xl"
            >
              <div className="relative w-full h-full rounded-[24px] overflow-hidden bg-sky-50">
                <img
                  src={activePhoto === 'persian' ? heroCatImg : ragdollCatImg}
                  alt={activePhoto === 'persian' ? 'Fluffy White Persian Cat' : 'Ragdoll Cat with Blue Eyes'}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />

                {/* Floating Purr Status Tag */}
                <div className="absolute bottom-4 left-4 px-4 py-2 rounded-full bg-white/90 backdrop-blur-md text-xs font-bold text-gray-800 shadow-lg flex items-center gap-2">
                  <motion.span
                    animate={isPurring ? { scale: [1, 1.25, 1] } : {}}
                    transition={{ repeat: isPurring ? 3 : 0, duration: 0.4 }}
                  >
                    🐱
                  </motion.span>
                  <span>{isPurring ? 'Purring Softly... 🐾' : 'Click Cat to Pet!'}</span>
                </div>

                {/* Top Badge */}
                <div className="absolute top-4 right-4 px-3.5 py-1.5 rounded-full bg-[#5AB8FF] text-white text-xs font-extrabold shadow-md flex items-center gap-1.5">
                  <Sparkles size={13} />
                  <span>Feline Suite Client</span>
                </div>
              </div>
            </div>

            {/* Photo Selector Thumbnails */}
            <div className="flex items-center gap-4 mt-6">
              <button
                onClick={() => {
                  setActivePhoto('persian');
                  soundEngine.playBubblePop();
                }}
                className={`p-1.5 rounded-2xl border-2 transition-all flex items-center gap-2 cursor-pointer ${
                  activePhoto === 'persian'
                    ? 'border-[#5AB8FF] bg-sky-50 shadow-md scale-105'
                    : 'border-transparent bg-white hover:bg-gray-50 opacity-70'
                }`}
              >
                <img
                  src={heroCatImg}
                  alt="Persian Cat"
                  className="w-12 h-12 rounded-xl object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="text-left pr-2">
                  <p className="text-xs font-extrabold text-gray-800">Oliver</p>
                  <p className="text-[10px] text-gray-500 font-medium">Persian Spa</p>
                </div>
              </button>

              <button
                onClick={() => {
                  setActivePhoto('ragdoll');
                  soundEngine.playBubblePop();
                }}
                className={`p-1.5 rounded-2xl border-2 transition-all flex items-center gap-2 cursor-pointer ${
                  activePhoto === 'ragdoll'
                    ? 'border-[#5AB8FF] bg-sky-50 shadow-md scale-105'
                    : 'border-transparent bg-white hover:bg-gray-50 opacity-70'
                }`}
              >
                <img
                  src={ragdollCatImg}
                  alt="Ragdoll Cat"
                  className="w-12 h-12 rounded-xl object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="text-left pr-2">
                  <p className="text-xs font-extrabold text-gray-800">Cleo</p>
                  <p className="text-[10px] text-gray-500 font-medium">Ragdoll Lion Cut</p>
                </div>
              </button>
            </div>
          </div>

          {/* Right Text Column */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-100 text-[#5AB8FF] text-xs font-bold uppercase tracking-wider">
              <VolumeX size={14} />
              <span>Dedicated Soundproof Feline Sanctuary</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#2C2C2C] leading-tight">
              A Serene Spa Experience Designed Just for <span className="text-[#5AB8FF]">Cats</span>
            </h2>

            <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
              Cats require specialized care free from canine barking and high-velocity noise. Our isolated feline suite is equipped with pheromone diffusers, low-moisture hydro-baths, and CFMG certified master handlers.
            </p>

            {/* Feature Bullet Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-2xl bg-gray-50/80 border border-gray-100 flex items-start gap-3">
                <div className="p-2 rounded-xl bg-sky-100 text-[#5AB8FF] shrink-0">
                  <VolumeX size={18} />
                </div>
                <div>
                  <h4 className="font-bold text-xs text-gray-800">Acoustic Isolation</h4>
                  <p className="text-[11px] text-gray-500 mt-0.5">Zero barking or high-pitch dryer disturbance.</p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-gray-50/80 border border-gray-100 flex items-start gap-3">
                <div className="p-2 rounded-xl bg-mint-100 text-[#63D8B4] shrink-0">
                  <ShieldCheck size={18} />
                </div>
                <div>
                  <h4 className="font-bold text-xs text-gray-800">Feliway Diffusers</h4>
                  <p className="text-[11px] text-gray-500 mt-0.5">Calming facial pheromones signal total safety.</p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-gray-50/80 border border-gray-100 flex items-start gap-3">
                <div className="p-2 rounded-xl bg-orange-100 text-[#FF9E80] shrink-0">
                  <Heart size={18} />
                </div>
                <div>
                  <h4 className="font-bold text-xs text-gray-800">CFMG Master Handler</h4>
                  <p className="text-[11px] text-gray-500 mt-0.5">Marcus Vance brings 9+ years of cat whisperer care.</p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-gray-50/80 border border-gray-100 flex items-start gap-3">
                <div className="p-2 rounded-xl bg-sky-100 text-[#5AB8FF] shrink-0">
                  <Sparkles size={18} />
                </div>
                <div>
                  <h4 className="font-bold text-xs text-gray-800">Gentle De-Matting</h4>
                  <p className="text-[11px] text-gray-500 mt-0.5">Organic silk oil combs preserve coat fluffiness.</p>
                </div>
              </div>
            </div>

            {/* CTA Button */}
            <div className="pt-4">
              <button
                onClick={onBookCatSuite}
                className="px-8 py-4 rounded-full bg-gradient-to-r from-[#5AB8FF] to-[#63D8B4] text-white font-bold text-sm shadow-xl shadow-sky-500/20 hover:shadow-sky-500/35 hover:-translate-y-0.5 transition-all flex items-center gap-3 cursor-pointer"
              >
                <Calendar size={18} />
                <span>Reserve Feline Suite Experience</span>
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
