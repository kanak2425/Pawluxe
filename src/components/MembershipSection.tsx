import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Sparkles, Star, Zap } from 'lucide-react';
import { MEMBERSHIP_PLANS } from '../data/mockData';

interface MembershipSectionProps {
  onSelectPlan: (planName: string) => void;
}

export const MembershipSection: React.FC<MembershipSectionProps> = ({ onSelectPlan }) => {
  const [isAnnual, setIsAnnual] = useState(false);

  return (
    <section id="memberships" className="py-24 bg-[#FAFAF8] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="px-4 py-1.5 rounded-full bg-mint-100 text-[#63D8B4] text-xs font-bold uppercase tracking-wider">
            VIP Pampering Clubs
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#2C2C2C] mt-3">
            Membership Plans for Every Pet
          </h2>
          <p className="text-gray-600 mt-3 text-base">
            Keep your pet looking and feeling immaculate year-round with priority booking, complimentary spa perks, and exclusive discounts.
          </p>

          {/* Billing Cycle Toggle */}
          <div className="inline-flex items-center gap-3 p-1.5 rounded-full bg-white border border-gray-200 mt-8 shadow-sm">
            <button
              onClick={() => setIsAnnual(false)}
              className={`px-5 py-2 rounded-full text-xs font-extrabold transition-all cursor-pointer ${
                !isAnnual
                  ? 'bg-gradient-to-r from-[#5AB8FF] to-[#63D8B4] text-white shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Monthly Billing
            </button>
            <button
              onClick={() => setIsAnnual(true)}
              className={`px-5 py-2 rounded-full text-xs font-extrabold transition-all cursor-pointer flex items-center gap-1.5 ${
                isAnnual
                  ? 'bg-gradient-to-r from-[#5AB8FF] to-[#63D8B4] text-white shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <span>Annual Billing</span>
              <span className="px-2 py-0.5 rounded-full bg-[#FF9E80] text-white text-[10px] font-black uppercase">
                Save 20%
              </span>
            </button>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {MEMBERSHIP_PLANS.map((plan, idx) => {
            const price = isAnnual ? plan.annualPriceMonthly : plan.monthlyPrice;

            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -8 }}
                className={`relative rounded-[32px] p-8 backdrop-blur-2xl transition-all flex flex-col justify-between ${
                  plan.popular
                    ? 'bg-white border-2 border-[#5AB8FF] shadow-2xl shadow-sky-500/20'
                    : 'bg-white/80 border border-white shadow-xl shadow-gray-200/50'
                }`}
              >
                {/* Popular Badge */}
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-[#5AB8FF] to-[#63D8B4] text-white text-xs font-black uppercase tracking-wider shadow-md flex items-center gap-1">
                    <Sparkles size={13} />
                    <span>{plan.badge}</span>
                  </div>
                )}

                <div>
                  <h3 className="text-2xl font-extrabold text-[#2C2C2C]">
                    {plan.name}
                  </h3>
                  <p className="text-xs text-gray-500 mt-1 min-h-[36px]">
                    {plan.description}
                  </p>

                  {/* Price */}
                  <div className="my-6 flex items-baseline gap-1">
                    <span className="text-4xl sm:text-5xl font-black text-[#2C2C2C]">
                      ${price}
                    </span>
                    <span className="text-xs font-bold text-gray-500">
                      / month
                    </span>
                  </div>

                  {/* Feature Checklist */}
                  <ul className="space-y-3 my-6 pt-6 border-t border-gray-100">
                    {plan.features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-3 text-xs font-semibold text-gray-700">
                        <div className="w-5 h-5 rounded-full bg-mint-100 text-[#63D8B4] flex items-center justify-center shrink-0 mt-0.5">
                          <Check size={12} strokeWidth={3} />
                        </div>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Plan CTA Button */}
                <button
                  onClick={() => onSelectPlan(plan.name)}
                  className={`w-full py-4 rounded-2xl text-xs font-extrabold tracking-wide uppercase transition-all shadow-md hover:shadow-lg cursor-pointer ${
                    plan.popular
                      ? 'bg-gradient-to-r from-[#5AB8FF] to-[#63D8B4] hover:from-[#49a8f0] hover:to-[#52c9a3] text-white shadow-sky-500/25'
                      : 'bg-gray-100 hover:bg-gray-200 text-gray-800'
                  }`}
                >
                  Join {plan.name}
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
