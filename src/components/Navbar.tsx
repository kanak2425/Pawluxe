import React, { useState } from 'react';
import { PawPrint, Volume2, VolumeX, Sparkles, Menu, X, Calendar } from 'lucide-react';
import { soundEngine } from '../utils/audio';

interface NavbarProps {
  onOpenBooking: () => void;
  onReplayIntro: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenBooking, onReplayIntro }) => {
  const [isMuted, setIsMuted] = useState(soundEngine.getMuted());
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMute = () => {
    const muted = soundEngine.toggleMute();
    setIsMuted(muted);
  };

  const navLinks = [
    { name: 'Services', href: '#services' },
    { name: 'Why Us', href: '#why-us' },
    { name: 'Before & After', href: '#transformations' },
    { name: 'Groomers', href: '#groomers' },
    { name: 'Memberships', href: '#memberships' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Blog', href: '#blog' }
  ];

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-[#FAFAF8]/80 border-b border-gray-100 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <a href="#" className="flex items-center gap-3 group">
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-[#5AB8FF] via-[#63D8B4] to-[#FF9E80] p-[2px] shadow-md shadow-sky-500/20 group-hover:scale-105 transition-transform">
            <div className="w-full h-full bg-white rounded-[14px] flex items-center justify-center">
              <PawPrint className="w-6 h-6 text-[#5AB8FF] fill-[#5AB8FF]/20 group-hover:rotate-12 transition-transform" />
            </div>
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-bold tracking-tight text-[#2C2C2C]">
              Paw<span className="text-transparent bg-clip-text bg-gradient-to-r from-[#5AB8FF] to-[#63D8B4]">Luxe</span>
            </span>
            <span className="text-[10px] font-semibold text-gray-500 tracking-wider uppercase -mt-0.5">
              Luxury Pet Spa
            </span>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-7">
          {navLinks.map(link => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-gray-600 hover:text-[#5AB8FF] transition-colors"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Action Controls */}
        <div className="hidden sm:flex items-center gap-3">
          {/* Audio toggle */}
          <button
            onClick={toggleMute}
            className="p-2.5 rounded-full bg-white border border-gray-200 text-gray-600 hover:text-[#5AB8FF] hover:border-sky-300 shadow-sm transition-all cursor-pointer"
            title={isMuted ? 'Unmute Spa Audio' : 'Mute Spa Audio'}
          >
            {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} className="text-[#5AB8FF]" />}
          </button>

          {/* Replay Intro */}
          <button
            onClick={onReplayIntro}
            className="px-3.5 py-2 rounded-full bg-white border border-gray-200 text-xs font-semibold text-gray-700 hover:text-[#5AB8FF] hover:border-sky-300 shadow-sm transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <Sparkles size={14} className="text-[#63D8B4]" />
            <span>Replay Intro</span>
          </button>

          {/* Book CTA Button */}
          <button
            onClick={onOpenBooking}
            className="px-5 py-2.5 rounded-full bg-gradient-to-r from-[#5AB8FF] to-[#63D8B4] hover:from-[#49a8f0] hover:to-[#52c9a3] text-white text-sm font-bold shadow-lg shadow-sky-500/25 hover:shadow-sky-500/40 hover:-translate-y-0.5 transition-all cursor-pointer flex items-center gap-2"
          >
            <Calendar size={16} />
            <span>Book Appointment</span>
          </button>
        </div>

        {/* Mobile Hamburger Toggle */}
        <div className="flex lg:hidden items-center gap-2">
          <button
            onClick={onOpenBooking}
            className="px-3.5 py-2 rounded-full bg-gradient-to-r from-[#5AB8FF] to-[#63D8B4] text-white text-xs font-bold shadow-md cursor-pointer"
          >
            Book
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-xl bg-white border border-gray-200 text-gray-700"
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white/95 backdrop-blur-xl border-b border-gray-200 px-6 py-6 flex flex-col gap-4 shadow-xl">
          {navLinks.map(link => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="text-base font-semibold text-gray-800 hover:text-[#5AB8FF]"
            >
              {link.name}
            </a>
          ))}
          <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
            <button
              onClick={onReplayIntro}
              className="px-4 py-2 rounded-full bg-gray-100 text-xs font-medium text-gray-700 flex items-center gap-1.5"
            >
              <Sparkles size={14} className="text-[#63D8B4]" />
              <span>Replay Intro</span>
            </button>

            <button
              onClick={toggleMute}
              className="p-2 rounded-full bg-gray-100 text-gray-700 flex items-center gap-2 text-xs font-medium"
            >
              {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} className="text-[#5AB8FF]" />}
              <span>{isMuted ? 'Muted' : 'Sound On'}</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
