import React, { useState } from 'react';
import { PawPrint, Instagram, Facebook, MapPin, Phone, Mail, Clock, Send, Sparkles } from 'lucide-react';
import { soundEngine } from '../utils/audio';

interface FooterProps {
  onOpenBooking: () => void;
  onReplayIntro: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenBooking, onReplayIntro }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      soundEngine.playChime();
      setEmail('');
    }
  };

  return (
    <footer className="bg-white border-t border-gray-200/80 pt-16 pb-12 text-gray-600 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-gray-100">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#5AB8FF] via-[#63D8B4] to-[#FF9E80] p-[2px] shadow-sm">
                <div className="w-full h-full bg-white rounded-[14px] flex items-center justify-center">
                  <PawPrint className="w-5 h-5 text-[#5AB8FF]" />
                </div>
              </div>
              <span className="text-xl font-extrabold tracking-tight text-[#2C2C2C]">
                Paw<span className="text-transparent bg-clip-text bg-gradient-to-r from-[#5AB8FF] to-[#63D8B4]">Luxe</span>
              </span>
            </div>

            <p className="text-gray-500 leading-relaxed max-w-sm">
              The premier destination for luxury pet grooming, organic spa treatments, and compassionate 1-on-1 pampering.
            </p>

            <div className="pt-2 flex items-center gap-3">
              <button
                onClick={onReplayIntro}
                className="px-4 py-2 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold transition-all flex items-center gap-1.5 cursor-pointer"
              >
                <Sparkles size={14} className="text-[#63D8B4]" />
                <span>Replay Opening Cinematic</span>
              </button>
            </div>
          </div>

          {/* Business Hours */}
          <div className="space-y-3">
            <h4 className="font-extrabold uppercase tracking-wider text-gray-900 text-xs">
              Salon Hours
            </h4>
            <ul className="space-y-2 text-gray-600">
              <li className="flex items-center gap-2">
                <Clock size={14} className="text-[#5AB8FF]" />
                <span>Mon - Sat: 8:00 AM - 7:00 PM</span>
              </li>
              <li className="flex items-center gap-2">
                <Clock size={14} className="text-[#63D8B4]" />
                <span>Sunday: 9:00 AM - 5:00 PM</span>
              </li>
              <li className="pt-2 text-[11px] text-[#FF9E80] font-semibold">
                &bull; VIP Emergency Grooming Available
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="font-extrabold uppercase tracking-wider text-gray-900 text-xs">
              Navigation
            </h4>
            <ul className="space-y-2">
              <li><a href="#services" className="hover:text-[#5AB8FF]">All Services</a></li>
              <li><a href="#why-us" className="hover:text-[#5AB8FF]">Why PawLuxe</a></li>
              <li><a href="#transformations" className="hover:text-[#5AB8FF]">Before & After Gallery</a></li>
              <li><a href="#groomers" className="hover:text-[#5AB8FF]">Our Groomers</a></li>
              <li><a href="#memberships" className="hover:text-[#5AB8FF]">VIP Memberships</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="space-y-3">
            <h4 className="font-extrabold uppercase tracking-wider text-gray-900 text-xs">
              The Pampered Pet Club
            </h4>
            <p className="text-gray-500">
              Subscribe for grooming tips, seasonal spa specials, and 10% off your first visit.
            </p>

            {subscribed ? (
              <div className="p-3 rounded-2xl bg-mint-50 border border-[#63D8B4] text-[#63D8B4] font-bold text-center">
                ✨ Thank you for subscribing!
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-2">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-[#5AB8FF]"
                />
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#5AB8FF] to-[#63D8B4] text-white font-bold cursor-pointer hover:shadow-md"
                >
                  Join Newsletter
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-gray-400">
          <p>&copy; {new Date().getFullYear()} PawLuxe Pet Spa & Grooming. All rights reserved.</p>

          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-gray-700 flex items-center gap-1">
              <Instagram size={15} />
              <span>Instagram</span>
            </a>
            <a href="#" className="hover:text-gray-700 flex items-center gap-1">
              <Facebook size={15} />
              <span>Facebook</span>
            </a>
            <a href="#" className="hover:text-gray-700">Privacy Policy</a>
            <a href="#" className="hover:text-gray-700">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
