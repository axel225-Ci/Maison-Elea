import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { BookingBar } from './components/BookingBar';
import { IntroductionSection } from './components/IntroductionSection';
import { RoomsSection } from './components/RoomsSection';
import { RoomDetailModal } from './components/RoomDetailModal';
import { ExperiencesSection } from './components/ExperiencesSection';
import { RestaurantSection } from './components/RestaurantSection';
import { MenuModal } from './components/MenuModal';
import { GallerySection } from './components/GallerySection';
import { HorizontalSpacesSection } from './components/motion/HorizontalSpacesSection';
import { EditorialMetrics } from './components/motion/EditorialMetrics';
import { LocationSection } from './components/LocationSection';
import { ReviewsSection } from './components/ReviewsSection';
import { FinalCtaSection } from './components/FinalCtaSection';
import { Footer } from './components/Footer';
import { BookingModal } from './components/BookingModal';
import { CustomCursor } from './components/CustomCursor';
import { IntroLoader } from './components/IntroLoader';
import { Room, BookingState } from './types';

export default function App() {
  const [isIntroComplete, setIsIntroComplete] = useState(false);

  // Modal states
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedRoomDetail, setSelectedRoomDetail] = useState<Room | null>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [bookingInitialParams, setBookingInitialParams] = useState<Partial<BookingState>>({});

  // Navigation smoothly to sections
  const handleNavigateSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Search from booking bar
  const handleSearchAvailability = (params: Partial<BookingState>) => {
    setBookingInitialParams(params);
    setIsBookingOpen(true);
  };

  // Direct booking from a specific room
  const handleBookRoom = (room: Room) => {
    setBookingInitialParams({
      selectedRoomId: room.id,
    });
    setIsBookingOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#202224] flex flex-col font-sans selection:bg-[#C5A880]/30 selection:text-[#181A1B] relative">
      {/* Cinematic Intro Loader */}
      <IntroLoader onComplete={() => setIsIntroComplete(true)} />

      {/* Luxury Interactive Magnetic Custom Cursor */}
      <CustomCursor />

      {/* Navbar */}
      <Navbar
        onOpenBooking={() => {
          setBookingInitialParams({});
          setIsBookingOpen(true);
        }}
        onNavigateSection={handleNavigateSection}
      />

      {/* Main Content Sections */}
      <main className="flex-1">
        {/* 1. Hero Section */}
        <Hero
          onOpenBooking={() => {
            setBookingInitialParams({});
            setIsBookingOpen(true);
          }}
          onExplore={() => handleNavigateSection('introduction')}
        />

        {/* 2. Floating Booking Engine Bar */}
        <BookingBar onSearchAvailability={handleSearchAvailability} />

        {/* 3. Editorial Introduction */}
        <IntroductionSection
          onDiscoverRooms={() => handleNavigateSection('chambres')}
          onDiscoverExperiences={() => handleNavigateSection('experiences')}
        />

        {/* 2. Rooms & Suites Luxury Magazine Showcase */}
        <RoomsSection
          onSelectRoomDetail={(room) => setSelectedRoomDetail(room)}
          onBookRoom={handleBookRoom}
        />

        {/* 3. True Horizontal Scroll Storytelling Track */}
        <HorizontalSpacesSection />

        {/* 4. Experiences Section */}
        <ExperiencesSection
          onOpenRestaurantMenu={() => setIsMenuOpen(true)}
          onOpenBooking={() => {
            setBookingInitialParams({});
            setIsBookingOpen(true);
          }}
        />

        {/* 5. High Gastronomy Restaurant Section */}
        <RestaurantSection
          onOpenMenu={() => setIsMenuOpen(true)}
          onOpenBooking={() => {
            setBookingInitialParams({});
            setIsBookingOpen(true);
          }}
        />

        {/* 6. Asymmetrical Immersive Gallery */}
        <GallerySection />

        {/* 7. Key Editorial Architectural Numbers */}
        <EditorialMetrics />

        {/* 8. Location & Stylized Interactive Map */}
        <LocationSection />

        {/* 9. Guest Testimonials & Reviews */}
        <ReviewsSection />

        {/* 10. Immersive Final Call to Action */}
        <FinalCtaSection
          onOpenBooking={() => {
            setBookingInitialParams({});
            setIsBookingOpen(true);
          }}
        />
      </main>

      {/* Footer */}
      <Footer
        onNavigateSection={handleNavigateSection}
        onOpenBooking={() => {
          setBookingInitialParams({});
          setIsBookingOpen(true);
        }}
      />

      {/* Modals & Overlays */}
      {/* Room Detail Modal */}
      <RoomDetailModal
        room={selectedRoomDetail}
        onClose={() => setSelectedRoomDetail(null)}
        onBookRoom={(room) => {
          setSelectedRoomDetail(null);
          handleBookRoom(room);
        }}
      />

      {/* Gastronomic Menu Modal */}
      <MenuModal
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        onReserveTable={() => {
          setIsMenuOpen(false);
          setIsBookingOpen(true);
        }}
      />

      {/* Comprehensive Multi-step Booking Modal */}
      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        initialParams={bookingInitialParams}
      />
    </div>
  );
}
