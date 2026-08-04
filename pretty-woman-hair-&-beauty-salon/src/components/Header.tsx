import React, { useState } from 'react';
import { 
  Phone, 
  MapPin, 
  Clock, 
  Star, 
  Calendar, 
  Sparkles, 
  ShoppingBag, 
  Menu, 
  X, 
  Scissors, 
  UserCheck
} from 'lucide-react';
import { SALON_INFO } from '../data/salonData';

interface HeaderProps {
  onOpenBooking: () => void;
  onOpenMyBookings: () => void;
  onOpenAIConsultant: () => void;
  cartCount: number;
  onOpenCart: () => void;
  myBookingsCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenBooking,
  onOpenMyBookings,
  onOpenAIConsultant,
  cartCount,
  onOpenCart,
  myBookingsCount
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Services & Prices', href: '#services' },
    { label: 'AI Hair Consultant', href: '#ai-advisor', onClick: onOpenAIConsultant },
    { label: 'Transformations', href: '#gallery' },
    { label: 'Our Team', href: '#team' },
    { label: 'Reviews (4.2★)', href: '#reviews' },
    { label: 'Location & Hours', href: '#location' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-rose-100 shadow-xs">
      {/* Top Announcement Bar */}
      <div className="bg-gradient-to-r from-rose-900 via-rose-800 to-rose-950 text-rose-50 px-4 py-2 text-xs sm:text-sm">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="flex items-center gap-4 flex-wrap justify-center sm:justify-start">
            <span className="inline-flex items-center gap-1.5 font-medium">
              <Clock className="w-3.5 h-3.5 text-rose-300" />
              <span>{SALON_INFO.hoursStatus}</span>
            </span>
            <span className="hidden md:inline-block text-rose-300">•</span>
            <span className="hidden md:inline-flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-rose-300" />
              39 Slade Ln, Levenshulme, Manchester
            </span>
          </div>

          <div className="flex items-center gap-3">
            <a 
              href={`tel:${SALON_INFO.phone}`}
              className="inline-flex items-center gap-1 hover:text-white transition-colors font-semibold"
            >
              <Phone className="w-3.5 h-3.5 text-rose-300" />
              <span>{SALON_INFO.formattedPhone}</span>
            </a>
            <span className="text-rose-400">|</span>
            <div className="flex items-center gap-1 bg-white/10 px-2 py-0.5 rounded-full text-xs font-semibold text-rose-100">
              <Star className="w-3 h-3 text-amber-300 fill-amber-300" />
              <span>{SALON_INFO.rating} ({SALON_INFO.reviewCount} Reviews)</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between gap-4">
        {/* Salon Brand Logo */}
        <a href="#" className="flex items-center gap-3 group">
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-rose-700 to-rose-500 text-white flex items-center justify-center shadow-md shadow-rose-200 group-hover:scale-105 transition-transform">
            <Scissors className="w-6 h-6 transform -rotate-45" />
          </div>
          <div>
            <div className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-gray-900 group-hover:text-rose-700 transition-colors">
              Pretty Woman
            </div>
            <div className="text-[11px] uppercase tracking-widest font-medium text-rose-600">
              Hair & Beauty Salon • Manchester
            </div>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-gray-700">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => {
                if (link.onClick) {
                  e.preventDefault();
                  link.onClick();
                }
              }}
              className="hover:text-rose-700 transition-colors flex items-center gap-1 py-1"
            >
              {link.label === 'AI Hair Consultant' && (
                <Sparkles className="w-3.5 h-3.5 text-amber-500 animate-pulse" />
              )}
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right CTA Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Cart / Selected Services Badge */}
          <button
            onClick={onOpenCart}
            className="relative p-2.5 rounded-xl text-gray-700 hover:text-rose-700 hover:bg-rose-50 transition-colors"
            title="Selected Services Cart"
          >
            <ShoppingBag className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-rose-600 text-white text-xs font-bold rounded-full flex items-center justify-center animate-bounce shadow-sm">
                {cartCount}
              </span>
            )}
          </button>

          {/* My Appointments Button */}
          {myBookingsCount > 0 && (
            <button
              onClick={onOpenMyBookings}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-xl text-rose-800 bg-rose-100 hover:bg-rose-200 transition-colors"
            >
              <UserCheck className="w-4 h-4 text-rose-700" />
              <span>My Appointments ({myBookingsCount})</span>
            </button>
          )}

          {/* Book Appointment CTA Button */}
          <button
            onClick={onOpenBooking}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-rose-700 to-rose-600 text-white text-sm font-semibold shadow-md shadow-rose-200 hover:from-rose-800 hover:to-rose-700 hover:shadow-lg transition-all transform active:scale-95"
          >
            <Calendar className="w-4 h-4" />
            <span className="hidden sm:inline">Book Appointment</span>
            <span className="sm:hidden">Book</span>
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-xl text-gray-600 hover:text-rose-700 hover:bg-rose-50"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-rose-100 px-4 pt-2 pb-6 space-y-3">
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => {
                  setMobileMenuOpen(false);
                  if (link.onClick) {
                    e.preventDefault();
                    link.onClick();
                  }
                }}
                className="px-3 py-2.5 rounded-lg font-medium text-gray-700 hover:text-rose-700 hover:bg-rose-50 flex items-center justify-between"
              >
                <span className="flex items-center gap-2">
                  {link.label === 'AI Hair Consultant' && (
                    <Sparkles className="w-4 h-4 text-amber-500" />
                  )}
                  {link.label}
                </span>
              </a>
            ))}
          </div>

          <div className="pt-3 border-t border-gray-100 flex flex-col gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenMyBookings();
              }}
              className="w-full py-2.5 px-4 rounded-xl text-sm font-semibold bg-rose-50 text-rose-800 text-center flex items-center justify-center gap-2"
            >
              <UserCheck className="w-4 h-4 text-rose-700" />
              <span>My Appointments ({myBookingsCount})</span>
            </button>
            
            <a
              href={`tel:${SALON_INFO.phone}`}
              className="w-full py-2.5 px-4 rounded-xl text-sm font-semibold border border-rose-200 text-rose-800 text-center flex items-center justify-center gap-2"
            >
              <Phone className="w-4 h-4 text-rose-600" />
              <span>Call Salon: {SALON_INFO.formattedPhone}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
