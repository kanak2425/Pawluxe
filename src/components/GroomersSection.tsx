import React from 'react';
import { motion } from 'framer-motion';
import { Star, Award, Heart, PawPrint, Calendar } from 'lucide-react';
import { GROOMERS_DATA } from '../data/mockData';

interface GroomersSectionProps {
  onBookWithGroomer: (groomerId: string) => void;
}

export const GroomersSection: React.FC<GroomersSectionProps> = ({ onBookWithGroomer }) => {
  return (
    <section id="groomers" className="py-24 bg-[#FAFAF8] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="px-4 py-1.5 rounded-full bg-sky-100 text-[#5AB8FF] text-xs font-bold uppercase tracking-wider">
            Our Master Stylists
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#2C2C2C] mt-3">
            Meet the Gentle Hands Behind PawLuxe
          </h2>
          <p className="text-gray-600 mt-3 text-base">
            Every member of our team is AKC certified, trained in gentle behavioral handling, and devoted to giving your pet unconditional love.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {GROOMERS_DATA.map((groomer, idx) => (
            <motion.div
              key={groomer.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -8 }}
              className="group relative rounded-[28px] p-5 bg-white/80 border border-white backdrop-blur-xl shadow-xl shadow-gray-200/50 hover:shadow-2xl hover:shadow-sky-500/15 transition-all flex flex-col justify-between"
            >
              {/* Floating Paw Prints on Hover Effect */}
              <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="absolute top-2 left-4 text-amber-300 animate-bounce">
                  <PawPrint size={18} />
                </div>
                <div className="absolute bottom-12 right-4 text-sky-300 animate-pulse">
                  <PawPrint size={18} />
                </div>
              </div>

              <div>
                {/* Image Avatar */}
                <div className="relative w-full h-64 rounded-[22px] overflow-hidden mb-5">
                  <img
                    src={groomer.image}
                    alt={groomer.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-3 right-3 px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-xs font-extrabold text-gray-800 shadow-md flex items-center gap-1">
                    <Star size={13} className="text-amber-400 fill-amber-400" />
                    <span>{groomer.rating}</span>
                  </div>
                </div>

                {/* Name & Role */}
                <h3 className="text-xl font-bold text-[#2C2C2C] group-hover:text-[#5AB8FF] transition-colors">
                  {groomer.name}
                </h3>
                <p className="text-xs font-extrabold text-[#63D8B4] tracking-wider uppercase mt-0.5">
                  {groomer.role} &bull; {groomer.experienceYears} Yrs Exp
                </p>

                <p className="text-xs text-gray-600 mt-2.5 leading-relaxed">
                  {groomer.bio}
                </p>

                {/* Specialties */}
                <div className="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5">
                  {groomer.specialties.map((spec, sIdx) => (
                    <span
                      key={sIdx}
                      className="px-2.5 py-1 rounded-lg bg-gray-100 text-[11px] font-semibold text-gray-700"
                    >
                      {spec}
                    </span>
                  ))}
                </div>

                {/* Favorite Breed & Certs */}
                <div className="mt-3 flex items-center justify-between text-xs text-gray-500 font-medium">
                  <span className="flex items-center gap-1">
                    <Heart size={13} className="text-[#FF9E80]" />
                    <span>Fav: {groomer.favoriteBreed}</span>
                  </span>
                  <span className="flex items-center gap-1">
                    <Award size={13} className="text-[#5AB8FF]" />
                    <span>Certified</span>
                  </span>
                </div>
              </div>

              {/* Book Button */}
              <button
                onClick={() => onBookWithGroomer(groomer.id)}
                className="mt-6 w-full py-3 rounded-2xl bg-gradient-to-r from-[#5AB8FF] to-[#63D8B4] hover:from-[#49a8f0] hover:to-[#52c9a3] text-white text-xs font-bold shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Calendar size={14} />
                <span>Book with {groomer.name.split(' ')[0]}</span>
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
