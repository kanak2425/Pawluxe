import React from 'react';
import { motion } from 'framer-motion';
import { Award, Leaf, Shield, Sparkles } from 'lucide-react';

export const WhyChooseUs: React.FC = () => {
  const features = [
    {
      icon: <Award className="w-8 h-8 text-[#5AB8FF]" />,
      title: 'Certified Master Groomers',
      description: 'Our stylists hold AKC & Fear-Free certifications with over a decade of compassionate animal handling experience.',
      stat: '10+ Yrs Exp',
      color: 'from-sky-50 to-blue-100/50'
    },
    {
      icon: <Leaf className="w-8 h-8 text-[#63D8B4]" />,
      title: '100% Organic Products',
      description: 'Zero harsh chemicals, parabens, or synthetic perfumes. Only gentle oat, botanical, and tea tree oils.',
      stat: '100% Pure',
      color: 'from-emerald-50 to-mint-100/50'
    },
    {
      icon: <Shield className="w-8 h-8 text-[#FF9E80]" />,
      title: 'Stress-Free Care',
      description: 'Dedicated sound-dampened suites with feline pheromone diffusers and zero cage drying.',
      stat: 'Fear-Free',
      color: 'from-amber-50 to-orange-100/50'
    },
    {
      icon: <Sparkles className="w-8 h-8 text-[#5AB8FF]" />,
      title: 'Clean & Safe Environment',
      description: 'Hospital-grade air filters and UV sanitization between every single pet appointment.',
      stat: 'Sterile Spa',
      color: 'from-indigo-50 to-sky-100/50'
    }
  ];

  return (
    <section id="why-us" className="py-20 bg-[#FAFAF8] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="px-4 py-1.5 rounded-full bg-mint-100 text-[#63D8B4] text-xs font-bold uppercase tracking-wider">
            Uncompromised Standards
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#2C2C2C] mt-3">
            Why Pet Owners Trust PawLuxe
          </h2>
          <p className="text-gray-600 mt-2 text-base">
            We combine high-end aesthetic care with medical-grade hygiene and unconditional love.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -6 }}
              className="relative p-7 rounded-[26px] bg-white/80 border border-white backdrop-blur-xl shadow-xl shadow-gray-200/40 hover:shadow-2xl transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-tr ${item.color} flex items-center justify-center shadow-inner`}>
                    {item.icon}
                  </div>
                  <span className="px-3 py-1 rounded-full bg-gray-100 text-[11px] font-bold text-gray-700">
                    {item.stat}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-[#2C2C2C]">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 mt-3 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
