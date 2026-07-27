import React, { useState } from 'react';
import { CinematicIntro } from './components/CinematicIntro';
import { BubblesCanvas } from './components/BubblesCanvas';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { CatSuiteSection } from './components/CatSuiteSection';
import { WhyChooseUs } from './components/WhyChooseUs';
import { BeforeAfterSection } from './components/BeforeAfterSection';
import { GroomersSection } from './components/GroomersSection';
import { BookingModal } from './components/BookingModal';
import { MembershipSection } from './components/MembershipSection';
import { ReviewsSection } from './components/ReviewsSection';
import { BlogSection } from './components/BlogSection';
import { PetConciergeChat } from './components/PetConciergeChat';
import { Footer } from './components/Footer';

export default function App() {
  const [showCinematic, setShowCinematic] = useState(true);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedServiceId, setSelectedServiceId] = useState<string | undefined>(undefined);
  const [selectedGroomerId, setSelectedGroomerId] = useState<string | undefined>(undefined);

  const handleOpenBookingWithService = (serviceId: string) => {
    setSelectedServiceId(serviceId);
    setIsBookingOpen(true);
  };

  const handleOpenBookingWithGroomer = (groomerId: string) => {
    setSelectedGroomerId(groomerId);
    setIsBookingOpen(true);
  };

  const handleSelectPlan = (planName: string) => {
    setIsBookingOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#FAFAF8] text-[#2C2C2C] selection:bg-[#5AB8FF]/20 relative font-sans antialiased">
      {/* 1. Opening Cinematic Animation Overlay */}
      {showCinematic && (
        <CinematicIntro onComplete={() => setShowCinematic(false)} />
      )}

      {/* 2. Floating Soap Bubbles Layer (Continuous, subtle) */}
      <BubblesCanvas density={20} />

      {/* 3. Header Navigation */}
      <Navbar
        onOpenBooking={() => setIsBookingOpen(true)}
        onReplayIntro={() => setShowCinematic(true)}
      />

      {/* Main Content Flow */}
      <main className="relative z-20">
        {/* 4. Hero Section with Interactive 3D Grooming Objects & Golden Retriever */}
        <HeroSection onOpenBooking={() => setIsBookingOpen(true)} />

        {/* 5. Services Section */}
        <ServicesSection onSelectServiceForBooking={handleOpenBookingWithService} />

        {/* 5b. Feline Suite Spotlight */}
        <CatSuiteSection onBookCatSuite={() => handleOpenBookingWithService('cat-grooming')} />

        {/* 6. Why Choose Us */}
        <WhyChooseUs />

        {/* 7. Before & After Transformations */}
        <BeforeAfterSection />

        {/* 8. Meet Our Groomers */}
        <GroomersSection onBookWithGroomer={handleOpenBookingWithGroomer} />

        {/* 9. Membership Plans */}
        <MembershipSection onSelectPlan={handleSelectPlan} />

        {/* 10. Customer Tag Reviews */}
        <ReviewsSection />

        {/* 11. Pet Care Blog */}
        <BlogSection />
      </main>

      {/* 12. Interactive Booking Modal */}
      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => {
          setIsBookingOpen(false);
          setSelectedServiceId(undefined);
          setSelectedGroomerId(undefined);
        }}
        preselectedServiceId={selectedServiceId}
        preselectedGroomerId={selectedGroomerId}
      />

      {/* 13. Pet Concierge AI Assistant Chat Widget */}
      <PetConciergeChat />

      {/* 14. Footer */}
      <Footer
        onOpenBooking={() => setIsBookingOpen(true)}
        onReplayIntro={() => setShowCinematic(true)}
      />
    </div>
  );
}
