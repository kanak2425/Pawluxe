import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Scissors,
  ShowerHead,
  Sparkles,
  Heart,
  Cat,
  Sparkle,
  Smile,
  ShieldCheck,
  Wind,
  Clock,
  ArrowRight
} from 'lucide-react';
import { SERVICES_DATA } from '../data/mockData';
import { ServiceItem } from '../types';

interface ServicesSectionProps {
  onSelectServiceForBooking: (serviceId: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectServiceForBooking }) => {
  const [activeCategory, setActiveCategory] = useState<'all' | 'grooming' | 'bath' | 'spa' | 'care'>('all');

  const filteredServices = activeCategory === 'all'
    ? SERVICES_DATA
    : SERVICES_DATA.filter(s => s.category === activeCategory);

  const getServiceIcon = (iconName: string) => {
    switch (iconName) {
      case 'Scissors': return <Scissors className="w-7 h-7 text-[#5AB8FF]" />;
      case 'ShowerHead': return <ShowerHead className="w-7 h-7 text-[#63D8B4]" />;
      case 'Sparkles': return <Sparkles className="w-7 h-7 text-[#FF9E80]" />;
      case 'Heart': return <Heart className="w-7 h-7 text-[#FF9E80]" />;
      case 'Cat': return <Cat className="w-7 h-7 text-[#5AB8FF]" />;
      case 'Sparkle': return <Sparkle className="w-7 h-7 text-[#63D8B4]" />;
      case 'Smile': return <Smile className="w-7 h-7 text-[#5AB8FF]" />;
      case 'ShieldCheck': return <ShieldCheck className="w-7 h-7 text-[#63D8B4]" />;
      case 'Wind': return <Wind className="w-7 h-7 text-[#FF9E80]" />;
      default: return <Sparkles className="w-7 h-7 text-[#5AB8FF]" />;
    }
  };

  return (
    <section id="services" className="py-24 bg-[#FAFAF8] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="px-4 py-1.5 rounded-full bg-sky-100/80 text-[#5AB8FF] text-xs font-bold uppercase tracking-wider">
            Tailored Pet Pampering
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#2C2C2C] mt-3 tracking-tight">
            Our Luxury Grooming Services
          </h2>
          <p className="text-gray-600 mt-3 text-base sm:text-lg">
            Every session is customized to your pet's breed, coat texture, and temperament for an enjoyable, stress-free spa day.
          </p>

          {/* Category Filters */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-8">
            {[
              { id: 'all', label: 'All Services' },
              { id: 'grooming', label: 'Full Grooming' },
              { id: 'bath', label: 'Luxury Baths' },
              { id: 'spa', label: 'Spa Treatments' },
              { id: 'care', label: 'Nails & Dental' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveCategory(tab.id as typeof activeCategory)}
                className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all cursor-pointer ${
                  activeCategory === tab.id
                    ? 'bg-gradient-to-r from-[#5AB8FF] to-[#63D8B4] text-white shadow-md shadow-sky-500/20'
                    : 'bg-white border border-gray-200 text-gray-700 hover:border-sky-300'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Services Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredServices.map((service, idx) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              whileHover={{ y: -8, transition: { duration: 0.25 } }}
              className="group relative rounded-[28px] p-7 bg-white/80 border border-white backdrop-blur-xl shadow-xl shadow-gray-200/50 hover:shadow-2xl hover:shadow-sky-500/10 transition-all flex flex-col justify-between"
            >
              <div>
                {/* Header row: Floating 3D Icon & Popular Badge */}
                <div className="flex items-start justify-between mb-5">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-sky-50 via-mint-50 to-amber-50 border border-gray-100 flex items-center justify-center shadow-md group-hover:rotate-6 transition-transform">
                    {getServiceIcon(service.iconName)}
                  </div>

                  {service.popular && (
                    <span className="px-3 py-1 rounded-full bg-gradient-to-r from-[#FF9E80] to-[#ffb7a1] text-white text-[11px] font-extrabold uppercase tracking-wider shadow-sm">
                      Popular Choice
                    </span>
                  )}
                </div>

                {/* Title & Description */}
                <h3 className="text-xl font-bold text-[#2C2C2C] group-hover:text-[#5AB8FF] transition-colors">
                  {service.title}
                </h3>
                <p className="text-sm text-gray-600 mt-2.5 leading-relaxed">
                  {service.description}
                </p>

                {/* Duration & Price */}
                <div className="flex items-center gap-4 my-5 pt-4 border-t border-gray-100 text-sm font-medium text-gray-700">
                  <div className="flex items-center gap-1.5">
                    <Clock size={16} className="text-[#5AB8FF]" />
                    <span>{service.durationMinutes} mins</span>
                  </div>
                  <div className="text-lg font-extrabold text-[#2C2C2C]">
                    ${service.price}
                  </div>
                </div>

                {/* Features List */}
                <ul className="space-y-2 mb-6">
                  {service.features.map((feat, fIdx) => (
                    <li key={fIdx} className="flex items-center gap-2 text-xs font-semibold text-gray-600">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#63D8B4]" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Book Action Button */}
              <button
                onClick={() => onSelectServiceForBooking(service.id)}
                className="w-full py-3.5 rounded-2xl bg-gray-50 border border-gray-200/80 hover:bg-gradient-to-r hover:from-[#5AB8FF] hover:to-[#63D8B4] hover:text-white hover:border-transparent text-gray-800 text-sm font-bold transition-all flex items-center justify-center gap-2 group-hover:shadow-md cursor-pointer"
              >
                <span>Book This Service</span>
                <ArrowRight size={15} />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
