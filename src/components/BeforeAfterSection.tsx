import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ChevronLeft, ChevronRight } from 'lucide-react';
import { BEFORE_AFTER_DATA } from '../data/mockData';

export const BeforeAfterSection: React.FC = () => {
  const [activePetIndex, setActivePetIndex] = useState(0);
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);

  const currentPet = BEFORE_AFTER_DATA[activePetIndex];

  const handleSliderMove = (e: React.MouseEvent<HTMLDivElement> | React.TouchEvent<HTMLDivElement>) => {
    if (!isDragging && e.type !== 'click') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const percent = (x / rect.width) * 100;
    setSliderPosition(percent);
  };

  return (
    <section id="transformations" className="py-24 bg-[#FAFAF8] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="px-4 py-1.5 rounded-full bg-coral-100 text-[#FF9E80] text-xs font-bold uppercase tracking-wider">
            Real Transformations
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#2C2C2C] mt-3">
            Before & After Spa Gallery
          </h2>
          <p className="text-gray-600 mt-3 text-base">
            Drag the slider across to witness the dramatic fluff, shine, and style transformations created by our master groomers.
          </p>

          {/* Pet Selector Tabs */}
          <div className="flex items-center justify-center gap-3 mt-8">
            {BEFORE_AFTER_DATA.map((pet, idx) => (
              <button
                key={pet.id}
                onClick={() => {
                  setActivePetIndex(idx);
                  setSliderPosition(50);
                }}
                className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  activePetIndex === idx
                    ? 'bg-gradient-to-r from-[#5AB8FF] to-[#63D8B4] text-white shadow-lg'
                    : 'bg-white border border-gray-200 text-gray-700 hover:border-sky-300'
                }`}
              >
                {pet.petName} ({pet.breed})
              </button>
            ))}
          </div>
        </div>

        {/* Main Interactive Comparison View */}
        <div className="max-w-4xl mx-auto">
          <div className="rounded-[32px] p-4 bg-white/90 border border-white backdrop-blur-2xl shadow-2xl shadow-sky-900/10">
            <div
              onMouseDown={() => setIsDragging(true)}
              onMouseUp={() => setIsDragging(false)}
              onMouseLeave={() => setIsDragging(false)}
              onMouseMove={handleSliderMove}
              onTouchStart={() => setIsDragging(true)}
              onTouchEnd={() => setIsDragging(false)}
              onTouchMove={handleSliderMove}
              onClick={handleSliderMove}
              className="relative w-full h-[380px] sm:h-[500px] rounded-[24px] overflow-hidden select-none cursor-ew-resize"
            >
              {/* After Image (Background) */}
              <img
                src={currentPet.afterImage}
                alt={`${currentPet.petName} After Grooming`}
                className="absolute inset-0 w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-4 right-4 px-4 py-1.5 rounded-full bg-[#63D8B4] text-white text-xs font-black shadow-lg flex items-center gap-1.5 z-10">
                <Sparkles size={14} />
                <span>AFTER (PAWLUXE)</span>
              </div>

              {/* Before Image (Masked Overlay) */}
              <div
                className="absolute inset-y-0 left-0 overflow-hidden"
                style={{ width: `${sliderPosition}%` }}
              >
                <img
                  src={currentPet.beforeImage}
                  alt={`${currentPet.petName} Before Grooming`}
                  className="absolute inset-0 w-full h-full object-cover max-w-none"
                  style={{ width: '100%', height: '100%' }}
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4 px-4 py-1.5 rounded-full bg-gray-800/80 text-white text-xs font-black backdrop-blur-md shadow-lg z-10">
                  <span>BEFORE</span>
                </div>
              </div>

              {/* Slider Divider Bar & Handle */}
              <div
                className="absolute inset-y-0 z-20 w-1 bg-white shadow-2xl"
                style={{ left: `${sliderPosition}%` }}
              >
                <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-11 h-11 rounded-full bg-white text-[#2C2C2C] shadow-2xl border-2 border-[#5AB8FF] flex items-center justify-center cursor-ew-resize">
                  <div className="flex items-center gap-0.5">
                    <ChevronLeft size={16} className="text-[#5AB8FF]" />
                    <ChevronRight size={16} className="text-[#63D8B4]" />
                  </div>
                </div>
              </div>
            </div>

            {/* Case Details Card Footer */}
            <div className="p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-t border-gray-100 mt-2">
              <div>
                <h3 className="text-xl font-extrabold text-[#2C2C2C]">
                  {currentPet.petName} &bull; <span className="text-[#5AB8FF]">{currentPet.breed}</span>
                </h3>
                <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mt-0.5">
                  Service: {currentPet.service}
                </p>
                <p className="text-xs text-gray-600 mt-2 max-w-xl">
                  {currentPet.notes}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setActivePetIndex((activePetIndex - 1 + BEFORE_AFTER_DATA.length) % BEFORE_AFTER_DATA.length)}
                  className="p-3 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-700 transition-colors"
                >
                  <ChevronLeft size={20} />
                </button>
                <button
                  onClick={() => setActivePetIndex((activePetIndex + 1) % BEFORE_AFTER_DATA.length)}
                  className="p-3 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-700 transition-colors"
                >
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
