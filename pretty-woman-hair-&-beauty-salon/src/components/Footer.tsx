import React from 'react';
import { Scissors, MapPin, Phone, Clock, Star, Heart } from 'lucide-react';
import { SALON_INFO } from '../data/salonData';

export const Footer: React.FC = () => {
  const serviceList = [
    "Hair colouring", "Hairstyling", "Make-up services", "Manicure", 
    "Beauty Treatments", "Blow Dry And Styling", "Bridal Makeup", "Bridal Package", 
    "Bridal Specialist", "Contemporary Colour", "Cut And Finish", "Facial Treatments", 
    "Hair Removal", "Hair Styling", "Hair Transformation", "Hair Treatments", 
    "Hairdressing", "Hot Wax", "Laser Treatments", "Manicures And Pedicures", 
    "Nails", "New Haircut", "Party Makeup", "Personalised Hair", 
    "Precision Cutting", "Strip Wax", "Tailored Hair", "Wedding Stylist", "Woman Hair"
  ];

  return (
    <footer className="bg-rose-950 text-rose-100 border-t border-rose-900 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8">
          
          {/* Brand & About */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-rose-600 to-rose-400 text-white flex items-center justify-center shadow-md">
                <Scissors className="w-5 h-5 transform -rotate-45" />
              </div>
              <div>
                <div className="font-serif text-2xl font-bold text-white tracking-tight">
                  Pretty Woman
                </div>
                <div className="text-[10px] uppercase tracking-widest text-rose-300 font-semibold">
                  Hair & Beauty Salon • Manchester
                </div>
              </div>
            </div>

            <p className="text-xs text-rose-200 leading-relaxed">
              Pretty Woman Hair & Beauty Salon is Manchester’s premier women-only salon on Slade Lane in Levenshulme. Specialising in precision haircuts, balayage contemporary colour, keratin treatments, glass-skin facials, and luxury bridal packages.
            </p>

            <div className="inline-flex items-center gap-2 bg-white/10 px-3 py-1.5 rounded-full text-xs font-semibold text-rose-100 border border-white/10">
              <Star className="w-4 h-4 text-amber-300 fill-amber-300" />
              <span>{SALON_INFO.rating} Rating on Google ({SALON_INFO.reviewCount} Reviews)</span>
            </div>
          </div>

          {/* Quick Contact & Address */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-serif text-sm font-bold text-white uppercase tracking-wider">
              Contact & Hours
            </h4>
            <div className="space-y-2 text-xs text-rose-200">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                <span>39 Slade Ln, Levenshulme, Manchester M13 0QJ, UK</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-rose-400 shrink-0" />
                <a href={`tel:${SALON_INFO.phone}`} className="hover:underline font-semibold text-white">
                  {SALON_INFO.formattedPhone}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-rose-400 shrink-0" />
                <span>Closed · Opens 11 AM Daily</span>
              </div>
            </div>
          </div>

          {/* Services Cloud */}
          <div className="lg:col-span-5 space-y-3">
            <h4 className="font-serif text-sm font-bold text-white uppercase tracking-wider">
              Popular Salon Services
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {serviceList.map((service, idx) => (
                <a
                  key={idx}
                  href="#services"
                  className="text-[11px] bg-white/5 hover:bg-rose-800 text-rose-200 px-2.5 py-1 rounded-md transition-colors"
                >
                  {service}
                </a>
              ))}
            </div>
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="pt-8 border-t border-rose-900/80 flex flex-col sm:flex-row items-center justify-between text-xs text-rose-300 gap-4">
          <div>
            © {new Date().getFullYear()} Pretty Woman Hair & Beauty Salon. All rights reserved.
          </div>
          <div className="flex items-center gap-1 text-rose-300">
            <span>Crafted with</span>
            <Heart className="w-3.5 h-3.5 text-rose-400 fill-rose-400" />
            <span>for Manchester Women</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
