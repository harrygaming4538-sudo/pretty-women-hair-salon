import React from 'react';
import { Star, Calendar, Sparkles, MapPin, CheckCircle2, Phone, ShieldCheck, HeartHandshake } from 'lucide-react';
import { SALON_INFO } from '../data/salonData';

interface HeroProps {
  onOpenBooking: () => void;
  onOpenAIConsultant: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenBooking, onOpenAIConsultant }) => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-rose-50/60 via-white to-white py-12 lg:py-20">
      {/* Decorative Background Accents */}
      <div className="absolute top-0 right-0 -z-10 w-96 h-96 bg-rose-200/40 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 -z-10 w-80 h-80 bg-amber-100/40 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text & CTAs Content */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Google Rating Badge */}
            <div className="inline-flex items-center gap-2 bg-white px-3.5 py-1.5 rounded-full border border-rose-200 shadow-xs text-xs sm:text-sm font-medium text-gray-800">
              <span className="flex items-center text-amber-500 font-bold">
                <Star className="w-4 h-4 fill-amber-400 text-amber-400 mr-1" />
                {SALON_INFO.rating} Rating
              </span>
              <span className="text-gray-300">•</span>
              <span className="text-gray-600 font-normal">
                {SALON_INFO.reviewCount} Google Reviews
              </span>
              <span className="bg-rose-100 text-rose-800 text-[11px] font-semibold px-2 py-0.5 rounded-full">
                Levenshulme, Manchester
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 tracking-tight leading-[1.15]">
              Pretty Woman <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-rose-700 via-rose-600 to-amber-600">
                Hair & Beauty Salon
              </span>
            </h1>

            {/* Subheading */}
            <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal">
              Manchester’s dedicated women-only sanctuary for precision hair cutting, contemporary colouring, bridal glam, laser care, and rejuvenating facials. Experience tailored perfection on Slade Lane.
            </p>

            {/* Feature Pills */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 pt-1 text-xs sm:text-sm text-gray-700">
              <span className="inline-flex items-center gap-1.5 bg-rose-50/80 px-3 py-1.5 rounded-lg border border-rose-100 font-medium">
                <ShieldCheck className="w-4 h-4 text-rose-600" />
                Women-Only Private Salon
              </span>
              <span className="inline-flex items-center gap-1.5 bg-rose-50/80 px-3 py-1.5 rounded-lg border border-rose-100 font-medium">
                <HeartHandshake className="w-4 h-4 text-rose-600" />
                Bridal & Wedding Specialist
              </span>
              <span className="inline-flex items-center gap-1.5 bg-rose-50/80 px-3 py-1.5 rounded-lg border border-rose-100 font-medium">
                <CheckCircle2 className="w-4 h-4 text-rose-600" />
                Walk-ins & Online Booking
              </span>
            </div>

            {/* CTA Action Buttons */}
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5">
              <button
                onClick={onOpenBooking}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-2xl bg-gradient-to-r from-rose-700 to-rose-600 text-white font-semibold text-base shadow-lg shadow-rose-200 hover:from-rose-800 hover:to-rose-700 hover:shadow-xl transition-all transform active:scale-95"
              >
                <Calendar className="w-5 h-5 text-rose-200" />
                <span>Book Appointment Online</span>
              </button>

              <button
                onClick={onOpenAIConsultant}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-amber-50 text-amber-900 border border-amber-200 font-semibold text-base hover:bg-amber-100 transition-all shadow-xs"
              >
                <Sparkles className="w-5 h-5 text-amber-600 animate-spin-slow" />
                <span>AI Hair & Beauty Advisor</span>
              </button>

              <a
                href="#services"
                className="w-full sm:w-auto text-center px-5 py-3.5 text-sm font-medium text-gray-700 hover:text-rose-700 transition-colors"
              >
                Explore Services Menu ↓
              </a>
            </div>

            {/* Location Quick Info Bar */}
            <div className="pt-4 border-t border-rose-100/80 flex flex-wrap items-center justify-center lg:justify-start gap-y-2 gap-x-6 text-xs text-gray-600">
              <div className="flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-rose-600 shrink-0" />
                <span>39 Slade Ln, Levenshulme, Manchester M13 0QJ</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Phone className="w-4 h-4 text-rose-600 shrink-0" />
                <a href={`tel:${SALON_INFO.phone}`} className="hover:underline font-medium text-gray-800">
                  {SALON_INFO.formattedPhone}
                </a>
              </div>
            </div>

          </div>

          {/* Right Hero Image Card */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Decorative Frame */}
              <div className="absolute -inset-2 bg-gradient-to-r from-rose-300 to-amber-200 rounded-3xl blur-md opacity-50 transform rotate-1" />

              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-white">
                <img
                  src="/src/assets/images/salon_hero_banner_1785843502803.jpg"
                  alt="Pretty Woman Hair & Beauty Salon Interior"
                  referrerPolicy="no-referrer"
                  className="w-full h-[380px] sm:h-[460px] object-cover hover:scale-105 transition-transform duration-700"
                />

                {/* Floating Customer Quote Card overlay */}
                <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md p-4 rounded-2xl shadow-lg border border-rose-100">
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-full bg-rose-100 text-rose-800 font-bold flex items-center justify-center shrink-0 text-sm">
                      AK
                    </div>
                    <div>
                      <div className="flex items-center gap-1 text-amber-400 text-xs mb-1">
                        <Star className="w-3.5 h-3.5 fill-amber-400" />
                        <Star className="w-3.5 h-3.5 fill-amber-400" />
                        <Star className="w-3.5 h-3.5 fill-amber-400" />
                        <Star className="w-3.5 h-3.5 fill-amber-400" />
                        <Star className="w-3.5 h-3.5 fill-amber-400" />
                        <span className="text-gray-500 font-medium ml-1">Verified Google Review</span>
                      </div>
                      <p className="text-xs text-gray-800 italic font-medium leading-snug">
                        "Ma shaa Allah very lovely lady and staff! I got my haircut and blow dry styled here... The place looks amazing and the service is so professional."
                      </p>
                    </div>
                  </div>
                </div>

              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
