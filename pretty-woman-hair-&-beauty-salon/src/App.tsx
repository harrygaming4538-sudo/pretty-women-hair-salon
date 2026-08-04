import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ServicesMenu } from './components/ServicesMenu';
import { AIConsultant } from './components/AIConsultant';
import { TransformationsGallery } from './components/TransformationsGallery';
import { TeamSection } from './components/TeamSection';
import { ReviewsSection } from './components/ReviewsSection';
import { LocationContact } from './components/LocationContact';
import { Footer } from './components/Footer';
import { BookingModal } from './components/BookingModal';
import { MyBookingsModal } from './components/MyBookingsModal';
import { QuickCartDrawer } from './components/QuickCartDrawer';
import { ServiceItem, Appointment } from './types';

export default function App() {
  // Booking Modal Controls
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [preselectedService, setPreselectedService] = useState<ServiceItem | null>(null);

  // My Appointments Modal Controls
  const [isMyBookingsOpen, setIsMyBookingsOpen] = useState(false);
  const [appointments, setAppointments] = useState<Appointment[]>(() => {
    try {
      const saved = localStorage.getItem('pretty_woman_appointments');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Save appointments to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('pretty_woman_appointments', JSON.stringify(appointments));
    } catch (e) {
      console.error('Could not save appointments to localStorage', e);
    }
  }, [appointments]);

  // Cart / Selected Services State
  const [cartServices, setCartServices] = useState<ServiceItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Handlers
  const handleOpenBookingWithService = (service: ServiceItem) => {
    setPreselectedService(service);
    setIsBookingOpen(true);
  };

  const handleOpenBookingDefault = () => {
    setPreselectedService(null);
    setIsBookingOpen(true);
  };

  const handleAddToCart = (service: ServiceItem) => {
    if (cartServices.some(s => s.id === service.id)) {
      setCartServices(cartServices.filter(s => s.id !== service.id));
    } else {
      setCartServices([...cartServices, service]);
    }
  };

  const handleRemoveFromCart = (serviceId: string) => {
    setCartServices(cartServices.filter(s => s.id !== serviceId));
  };

  const handleClearCart = () => {
    setCartServices([]);
  };

  const handleBookingConfirmed = (newAppointment: Appointment) => {
    setAppointments(prev => [newAppointment, ...prev]);
    // Clear cart after booking
    setCartServices([]);
  };

  const handleCancelAppointment = (id: string) => {
    setAppointments(prev => prev.filter(apt => apt.id !== id));
  };

  const handleOpenAIConsultant = () => {
    const el = document.getElementById('ai-advisor');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans selection:bg-rose-200 selection:text-rose-900">
      
      {/* Navigation Header */}
      <Header
        onOpenBooking={handleOpenBookingDefault}
        onOpenMyBookings={() => setIsMyBookingsOpen(true)}
        onOpenAIConsultant={handleOpenAIConsultant}
        cartCount={cartServices.length}
        onOpenCart={() => setIsCartOpen(true)}
        myBookingsCount={appointments.length}
      />

      {/* Main Content */}
      <main>
        {/* Hero Banner */}
        <Hero
          onOpenBooking={handleOpenBookingDefault}
          onOpenAIConsultant={handleOpenAIConsultant}
        />

        {/* Services & Pricing Menu */}
        <ServicesMenu
          onSelectServiceForBooking={handleOpenBookingWithService}
          onAddToCart={handleAddToCart}
          cartServiceIds={cartServices.map(s => s.id)}
        />

        {/* AI Hair & Beauty Advisor */}
        <AIConsultant
          onSelectServiceForBooking={handleOpenBookingWithService}
          onAddToCart={handleAddToCart}
          cartServiceIds={cartServices.map(s => s.id)}
        />

        {/* Client Transformations Gallery */}
        <TransformationsGallery />

        {/* Salon Stylists & Team */}
        <TeamSection
          onSelectStylistForBooking={() => handleOpenBookingDefault()}
        />

        {/* Verified Google Reviews */}
        <ReviewsSection />

        {/* Location & Opening Hours */}
        <LocationContact />
      </main>

      {/* Footer */}
      <Footer />

      {/* Interactive Booking Engine Modal */}
      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        preselectedService={preselectedService}
        cartServices={cartServices}
        onBookingConfirmed={handleBookingConfirmed}
      />

      {/* My Appointments Manager Modal */}
      <MyBookingsModal
        isOpen={isMyBookingsOpen}
        onClose={() => setIsMyBookingsOpen(false)}
        appointments={appointments}
        onCancelAppointment={handleCancelAppointment}
        onOpenBooking={handleOpenBookingDefault}
      />

      {/* Cart Drawer */}
      <QuickCartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartServices={cartServices}
        onRemoveFromCart={handleRemoveFromCart}
        onClearCart={handleClearCart}
        onProceedToBooking={() => setIsBookingOpen(true)}
      />

    </div>
  );
}
