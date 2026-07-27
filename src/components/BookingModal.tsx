import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  PawPrint,
  CheckCircle2,
  Calendar as CalendarIcon,
  Clock,
  Sparkles,
  CreditCard,
  User,
  Scissors,
  Download,
  ArrowRight,
  ArrowLeft,
  Check
} from 'lucide-react';
import { SERVICES_DATA, GROOMERS_DATA } from '../data/mockData';
import { BookingFormData } from '../types';
import { soundEngine } from '../utils/audio';
import confetti from 'canvas-confetti';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedServiceId?: string;
  preselectedGroomerId?: string;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  onClose,
  preselectedServiceId,
  preselectedGroomerId
}) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<BookingFormData>({
    petType: 'dog',
    petBreed: 'Golden Retriever',
    petName: 'Buddy',
    petWeight: '45 lbs',
    petAge: '3 yrs',
    selectedServiceId: preselectedServiceId || 'full-grooming',
    selectedAddons: ['Blueberry Facial'],
    selectedGroomerId: preselectedGroomerId || 'any',
    date: '2026-07-25',
    timeSlot: '10:00 AM',
    ownerName: 'Alex Mercer',
    ownerEmail: 'alex.mercer@example.com',
    ownerPhone: '(555) 234-5678',
    notes: 'Please handle ears gently.',
    paymentMethod: 'card',
    promoCode: '',
    discountAmount: 0
  });

  if (!isOpen) return null;

  const totalSteps = 6;

  // Add-ons catalog
  const ADDONS = [
    { name: 'Blueberry Facial', price: 15 },
    { name: 'Organic Paw Balm Soak', price: 12 },
    { name: 'Teeth Enzymatic Polish', price: 18 },
    { name: 'Silk Coat Shine Spray', price: 10 }
  ];

  const selectedService = SERVICES_DATA.find(s => s.id === formData.selectedServiceId) || SERVICES_DATA[0];
  const addonsTotal = formData.selectedAddons.reduce((sum, name) => {
    const item = ADDONS.find(a => a.name === name);
    return sum + (item ? item.price : 0);
  }, 0);

  const subtotal = selectedService.price + addonsTotal;
  const grandTotal = Math.max(0, subtotal - formData.discountAmount);

  const handleNextStep = () => {
    soundEngine.playBubblePop();
    if (currentStep === 5) {
      // Trigger confetti on booking completion
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 }
      });
      soundEngine.playChime();
    }
    setCurrentStep(prev => Math.min(prev + 1, totalSteps));
  };

  const handlePrevStep = () => {
    soundEngine.playBubblePop();
    setCurrentStep(prev => Math.max(prev - 1, 1));
  };

  const toggleAddon = (addonName: string) => {
    setFormData(prev => ({
      ...prev,
      selectedAddons: prev.selectedAddons.includes(addonName)
        ? prev.selectedAddons.filter(a => a !== addonName)
        : [...prev.selectedAddons, addonName]
    }));
  };

  const applyPromo = () => {
    if (formData.promoCode.trim().toUpperCase() === 'PAWFIRST10') {
      setFormData(prev => ({ ...prev, discountAmount: 10 }));
      soundEngine.playChime();
    } else {
      alert('Invalid Promo Code. Try "PAWFIRST10" for $10 off!');
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-3xl rounded-[32px] bg-[#FAFAF8] border border-white shadow-2xl shadow-sky-950/20 overflow-hidden my-8"
        >
          {/* Header Bar */}
          <div className="px-8 py-6 bg-white border-b border-gray-100 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#5AB8FF] to-[#63D8B4] p-[2px] shadow-md">
                <div className="w-full h-full bg-white rounded-[14px] flex items-center justify-center">
                  <PawPrint size={20} className="text-[#5AB8FF]" />
                </div>
              </div>
              <div>
                <h2 className="text-xl font-bold text-[#2C2C2C]">
                  Book Pampering Session
                </h2>
                <p className="text-xs text-gray-500 font-medium">
                  Step {currentStep} of {totalSteps}
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2.5 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600 transition-colors cursor-pointer"
            >
              <X size={18} />
            </button>
          </div>

          {/* Paw Print Progress Bar */}
          <div className="px-8 py-4 bg-gray-50/80 border-b border-gray-100 flex items-center justify-between">
            {[1, 2, 3, 4, 5, 6].map(stepNum => (
              <div key={stepNum} className="flex items-center gap-2">
                <div
                  className={`w-9 h-9 rounded-full flex items-center justify-center transition-all ${
                    currentStep >= stepNum
                      ? 'bg-gradient-to-r from-[#5AB8FF] to-[#63D8B4] text-white shadow-md'
                      : 'bg-white border border-gray-200 text-gray-400'
                  }`}
                >
                  <PawPrint size={16} className={currentStep >= stepNum ? 'fill-white' : ''} />
                </div>
                {stepNum < totalSteps && (
                  <div
                    className={`hidden sm:block h-1 w-8 sm:w-12 rounded-full transition-colors ${
                      currentStep > stepNum ? 'bg-[#63D8B4]' : 'bg-gray-200'
                    }`}
                  />
                )}
              </div>
            ))}
          </div>

          {/* Step Content Area */}
          <div className="p-8 max-h-[60vh] overflow-y-auto">
            {/* Step 1: Choose Pet */}
            {currentStep === 1 && (
              <div className="space-y-6">
                <h3 className="text-lg font-bold text-[#2C2C2C]">Tell us about your pet</h3>

                <div className="grid grid-cols-3 gap-4">
                  {[
                    { id: 'dog', label: 'Dog 🐶' },
                    { id: 'cat', label: 'Cat 🐱' },
                    { id: 'other', label: 'Other 🐰' }
                  ].map(type => (
                    <button
                      key={type.id}
                      onClick={() => setFormData({ ...formData, petType: type.id as typeof formData.petType })}
                      className={`p-4 rounded-2xl border text-sm font-bold transition-all cursor-pointer ${
                        formData.petType === type.id
                          ? 'border-[#5AB8FF] bg-sky-50/60 text-[#5AB8FF] shadow-sm'
                          : 'border-gray-200 bg-white text-gray-700'
                      }`}
                    >
                      {type.label}
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">Pet Name</label>
                    <input
                      type="text"
                      value={formData.petName}
                      onChange={e => setFormData({ ...formData, petName: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:border-[#5AB8FF]"
                      placeholder="e.g. Buddy"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">Breed</label>
                    <input
                      type="text"
                      value={formData.petBreed}
                      onChange={e => setFormData({ ...formData, petBreed: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:border-[#5AB8FF]"
                      placeholder="e.g. Golden Retriever"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">Weight</label>
                    <input
                      type="text"
                      value={formData.petWeight}
                      onChange={e => setFormData({ ...formData, petWeight: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:border-[#5AB8FF]"
                      placeholder="e.g. 45 lbs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">Age</label>
                    <input
                      type="text"
                      value={formData.petAge}
                      onChange={e => setFormData({ ...formData, petAge: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:border-[#5AB8FF]"
                      placeholder="e.g. 3 years"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: Service & Add-ons */}
            {currentStep === 2 && (
              <div className="space-y-6">
                <h3 className="text-lg font-bold text-[#2C2C2C]">Select Service & Spa Add-ons</h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-56 overflow-y-auto pr-1">
                  {SERVICES_DATA.map(s => (
                    <button
                      key={s.id}
                      onClick={() => setFormData({ ...formData, selectedServiceId: s.id })}
                      className={`p-4 rounded-2xl border text-left transition-all cursor-pointer flex items-center justify-between ${
                        formData.selectedServiceId === s.id
                          ? 'border-[#5AB8FF] bg-sky-50/60 text-gray-900 shadow-sm'
                          : 'border-gray-200 bg-white text-gray-700'
                      }`}
                    >
                      <div>
                        <p className="font-bold text-sm">{s.title}</p>
                        <p className="text-xs text-gray-500">{s.durationMinutes} mins</p>
                      </div>
                      <span className="font-extrabold text-sm text-[#5AB8FF]">${s.price}</span>
                    </button>
                  ))}
                </div>

                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">
                    Popular Spa Add-Ons
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {ADDONS.map(addon => {
                      const isSelected = formData.selectedAddons.includes(addon.name);
                      return (
                        <button
                          key={addon.name}
                          onClick={() => toggleAddon(addon.name)}
                          className={`p-3 rounded-xl border text-xs font-bold flex items-center justify-between cursor-pointer ${
                            isSelected
                              ? 'border-[#63D8B4] bg-mint-50/60 text-gray-900'
                              : 'border-gray-200 bg-white text-gray-600'
                          }`}
                        >
                          <span className="flex items-center gap-2">
                            <Check size={14} className={isSelected ? 'text-[#63D8B4]' : 'text-gray-300'} />
                            <span>{addon.name}</span>
                          </span>
                          <span>+${addon.price}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Choose Groomer */}
            {currentStep === 3 && (
              <div className="space-y-6">
                <h3 className="text-lg font-bold text-[#2C2C2C]">Select Preferred Groomer</h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <button
                    onClick={() => setFormData({ ...formData, selectedGroomerId: 'any' })}
                    className={`p-4 rounded-2xl border text-left transition-all flex items-center gap-4 cursor-pointer ${
                      formData.selectedGroomerId === 'any'
                        ? 'border-[#5AB8FF] bg-sky-50/60 shadow-sm'
                        : 'border-gray-200 bg-white'
                    }`}
                  >
                    <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-[#5AB8FF] to-[#63D8B4] text-white flex items-center justify-center font-bold text-lg">
                      ✨
                    </div>
                    <div>
                      <p className="font-bold text-sm text-gray-900">First Available Specialist</p>
                      <p className="text-xs text-gray-500">Earliest available slot</p>
                    </div>
                  </button>

                  {GROOMERS_DATA.map(g => (
                    <button
                      key={g.id}
                      onClick={() => setFormData({ ...formData, selectedGroomerId: g.id })}
                      className={`p-4 rounded-2xl border text-left transition-all flex items-center gap-4 cursor-pointer ${
                        formData.selectedGroomerId === g.id
                          ? 'border-[#5AB8FF] bg-sky-50/60 shadow-sm'
                          : 'border-gray-200 bg-white'
                      }`}
                    >
                      <img
                        src={g.image}
                        alt={g.name}
                        className="w-12 h-12 rounded-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                      <div>
                        <p className="font-bold text-sm text-gray-900">{g.name}</p>
                        <p className="text-xs text-gray-500">{g.role}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Step 4: Pick Date & Time */}
            {currentStep === 4 && (
              <div className="space-y-6">
                <h3 className="text-lg font-bold text-[#2C2C2C]">Pick Date & Time Slot</h3>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-2">Select Date</label>
                  <input
                    type="date"
                    value={formData.date}
                    onChange={e => setFormData({ ...formData, date: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:border-[#5AB8FF]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-2">Available Time Slots</label>
                  <div className="grid grid-cols-3 sm:grid-cols-4 gap-2.5">
                    {['09:00 AM', '10:00 AM', '11:30 AM', '01:00 PM', '02:30 PM', '04:00 PM', '05:30 PM'].map(slot => (
                      <button
                        key={slot}
                        onClick={() => setFormData({ ...formData, timeSlot: slot })}
                        className={`py-2.5 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                          formData.timeSlot === slot
                            ? 'border-[#5AB8FF] bg-sky-50/60 text-[#5AB8FF]'
                            : 'border-gray-200 bg-white text-gray-700'
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-100 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">Your Name</label>
                    <input
                      type="text"
                      value={formData.ownerName}
                      onChange={e => setFormData({ ...formData, ownerName: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-white text-xs focus:outline-none focus:border-[#5AB8FF]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">Phone Number</label>
                    <input
                      type="text"
                      value={formData.ownerPhone}
                      onChange={e => setFormData({ ...formData, ownerPhone: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-white text-xs focus:outline-none focus:border-[#5AB8FF]"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Step 5: Online Payment Simulation */}
            {currentStep === 5 && (
              <div className="space-y-6">
                <h3 className="text-lg font-bold text-[#2C2C2C]">Review & Payment</h3>

                {/* Summary Box */}
                <div className="p-4 rounded-2xl bg-gray-50 border border-gray-200 space-y-2 text-xs">
                  <div className="flex justify-between font-bold text-sm text-gray-900 border-b border-gray-200 pb-2">
                    <span>{selectedService.title} ({formData.petName})</span>
                    <span>${selectedService.price}</span>
                  </div>
                  {formData.selectedAddons.map(a => (
                    <div key={a} className="flex justify-between text-gray-600">
                      <span>+ {a}</span>
                      <span>+${ADDONS.find(item => item.name === a)?.price}</span>
                    </div>
                  ))}
                  {formData.discountAmount > 0 && (
                    <div className="flex justify-between text-[#63D8B4] font-bold">
                      <span>Promo Discount</span>
                      <span>-${formData.discountAmount}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-base font-extrabold text-gray-900 pt-2 border-t border-gray-200">
                    <span>Grand Total</span>
                    <span className="text-[#5AB8FF]">${grandTotal}</span>
                  </div>
                </div>

                {/* Promo Code Input */}
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={formData.promoCode}
                    onChange={e => setFormData({ ...formData, promoCode: e.target.value })}
                    placeholder="Enter Promo Code (e.g. PAWFIRST10)"
                    className="flex-1 px-4 py-2.5 rounded-xl border border-gray-200 bg-white text-xs uppercase"
                  />
                  <button
                    onClick={applyPromo}
                    className="px-4 py-2.5 rounded-xl bg-gray-800 text-white text-xs font-bold cursor-pointer"
                  >
                    Apply
                  </button>
                </div>

                {/* Payment Option Buttons */}
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-2">Payment Option</label>
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { id: 'card', label: 'Credit Card 💳' },
                      { id: 'applepay', label: 'Apple Pay ' },
                      { id: 'salon', label: 'Pay at Salon 🏪' }
                    ].map(method => (
                      <button
                        key={method.id}
                        onClick={() => setFormData({ ...formData, paymentMethod: method.id as typeof formData.paymentMethod })}
                        className={`p-3 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                          formData.paymentMethod === method.id
                            ? 'border-[#5AB8FF] bg-sky-50 text-[#5AB8FF]'
                            : 'border-gray-200 bg-white text-gray-700'
                        }`}
                      >
                        {method.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Step 6: Confirmation */}
            {currentStep === 6 && (
              <div className="text-center py-6 space-y-6">
                <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-tr from-[#63D8B4] to-[#5AB8FF] text-white flex items-center justify-center shadow-xl shadow-mint-400/30 animate-bounce">
                  <CheckCircle2 size={44} />
                </div>

                <div>
                  <h3 className="text-2xl font-extrabold text-[#2C2C2C]">
                    Appointment Confirmed! 🎉
                  </h3>
                  <p className="text-sm text-gray-600 mt-2">
                    We can't wait to pamper <span className="font-bold text-[#5AB8FF]">{formData.petName}</span> on{' '}
                    <span className="font-bold">{formData.date}</span> at <span className="font-bold">{formData.timeSlot}</span>.
                  </p>
                </div>

                {/* Digital VIP Pass */}
                <div className="p-6 rounded-3xl bg-gradient-to-br from-sky-50 via-mint-50/50 to-amber-50 border border-white shadow-xl text-left max-w-md mx-auto relative overflow-hidden">
                  <div className="flex items-center justify-between pb-3 border-b border-gray-200/80">
                    <span className="text-xs font-extrabold tracking-widest text-[#5AB8FF] uppercase">
                      VIP PawLuxe Grooming Pass
                    </span>
                    <span className="text-xs font-bold text-gray-500">#PL-89241</span>
                  </div>

                  <div className="py-4 space-y-1.5 text-xs text-gray-700">
                    <p><span className="font-bold">Pet:</span> {formData.petName} ({formData.petBreed})</p>
                    <p><span className="font-bold">Service:</span> {selectedService.title}</p>
                    <p><span className="font-bold">Date & Time:</span> {formData.date} @ {formData.timeSlot}</p>
                    <p><span className="font-bold">Location:</span> 142 Luxe Boulevard, Suite 100</p>
                  </div>

                  <div className="pt-3 border-t border-gray-200/80 flex items-center justify-between text-xs font-bold text-gray-800">
                    <span>Total Paid</span>
                    <span className="text-base text-[#63D8B4]">${grandTotal}</span>
                  </div>
                </div>

                <div className="flex items-center justify-center gap-3">
                  <button
                    onClick={() => alert('VIP Pass saved to your device Downloads!')}
                    className="px-5 py-2.5 rounded-full bg-white border border-gray-200 text-xs font-bold text-gray-700 hover:border-sky-300 transition-all flex items-center gap-1.5 cursor-pointer shadow-sm"
                  >
                    <Download size={14} />
                    <span>Download Pass</span>
                  </button>

                  <button
                    onClick={onClose}
                    className="px-6 py-2.5 rounded-full bg-gradient-to-r from-[#5AB8FF] to-[#63D8B4] text-white text-xs font-bold shadow-md cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Modal Footer Bar Navigation */}
          {currentStep < 6 && (
            <div className="px-8 py-5 bg-white border-t border-gray-100 flex items-center justify-between">
              <button
                onClick={handlePrevStep}
                disabled={currentStep === 1}
                className={`px-5 py-2.5 rounded-full text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                  currentStep === 1
                    ? 'opacity-40 cursor-not-allowed text-gray-400'
                    : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
                }`}
              >
                <ArrowLeft size={14} />
                <span>Back</span>
              </button>

              <button
                onClick={handleNextStep}
                className="px-7 py-3 rounded-full bg-gradient-to-r from-[#5AB8FF] to-[#63D8B4] hover:from-[#49a8f0] hover:to-[#52c9a3] text-white text-xs font-extrabold shadow-md hover:shadow-lg transition-all flex items-center gap-2 cursor-pointer"
              >
                <span>{currentStep === 5 ? 'Confirm & Pay' : 'Next Step'}</span>
                <ArrowRight size={14} />
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
