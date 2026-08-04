import React, { useState } from 'react';
import { MapPin, Phone, Clock, Mail, Send, CheckCircle2, Navigation, MessageCircle } from 'lucide-react';
import { SALON_INFO } from '../data/salonData';

export const LocationContact: React.FC = () => {
  const [inquiryName, setInquiryName] = useState('');
  const [inquiryPhone, setInquiryPhone] = useState('');
  const [inquiryMessage, setInquiryMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmitInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inquiryName || !inquiryPhone) return;
    setSubmitted(true);
  };

  return (
    <section id="location" className="py-16 bg-white scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-rose-50 text-rose-800 text-xs font-semibold tracking-wide uppercase">
            <MapPin className="w-3.5 h-3.5 text-rose-600" />
            <span>Visit Us in Levenshulme, Manchester</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
            Location, Hours & Directions
          </h2>
          <p className="text-sm sm:text-base text-gray-600">
            Conveniently situated on Slade Lane with ample street parking and excellent public transit connections.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Address & Hours Cards */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Salon Info Card */}
            <div className="bg-gradient-to-br from-rose-900 to-rose-950 text-white rounded-3xl p-6 sm:p-8 space-y-5 shadow-xl">
              <div>
                <span className="bg-rose-800/80 text-rose-100 text-xs font-semibold px-3 py-1 rounded-full inline-block mb-3">
                  {SALON_INFO.hoursStatus}
                </span>
                <h3 className="font-serif text-2xl font-bold">
                  Pretty Woman Salon
                </h3>
                <p className="text-xs text-rose-200 mt-1">
                  Women-Only Hairdresser & Beauty Sanctuary
                </p>
              </div>

              <div className="space-y-3 text-xs sm:text-sm text-rose-100">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-rose-300 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-white block">Salon Address:</span>
                    <span>39 Slade Ln, Levenshulme, Manchester M13 0QJ, UK</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-rose-300 shrink-0" />
                  <div>
                    <span className="font-bold text-white block">Direct Phone:</span>
                    <a href={`tel:${SALON_INFO.phone}`} className="hover:underline text-rose-200 font-semibold">
                      {SALON_INFO.formattedPhone}
                    </a>
                  </div>
                </div>
              </div>

              {/* Quick Action Buttons */}
              <div className="pt-2 flex flex-col sm:flex-row gap-2.5">
                <a
                  href={SALON_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-3 px-4 rounded-xl bg-white text-rose-900 font-bold text-xs text-center flex items-center justify-center gap-2 hover:bg-rose-50 transition-colors shadow-xs"
                >
                  <Navigation className="w-4 h-4 text-rose-700" />
                  <span>Get Directions</span>
                </a>

                <a
                  href={`https://wa.me/${SALON_INFO.whatsappPhone}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-3 px-4 rounded-xl bg-emerald-600 text-white font-bold text-xs text-center flex items-center justify-center gap-2 hover:bg-emerald-700 transition-colors shadow-xs"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-200" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Operating Hours Card */}
            <div className="bg-rose-50/60 rounded-3xl p-6 border border-rose-100 space-y-4">
              <div className="flex items-center gap-2 text-rose-900 font-bold font-serif text-lg">
                <Clock className="w-5 h-5 text-rose-700" />
                <h3>Opening Hours</h3>
              </div>

              <div className="space-y-2 text-xs sm:text-sm text-gray-700">
                {SALON_INFO.hours.map((h) => (
                  <div key={h.day} className="flex justify-between py-1 border-b border-rose-100/60">
                    <span className="font-medium text-gray-900">{h.day}</span>
                    <span className="font-semibold text-rose-900">{h.open} – {h.close}</span>
                  </div>
                ))}
              </div>

              <p className="text-[11px] text-gray-500 italic">
                * Note: Salon opens daily at 11:00 AM. Early bridal consultations available by appointment.
              </p>
            </div>

          </div>

          {/* Right Column: Embedded Map + Contact Inquiry Form */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Embedded Google Map Frame */}
            <div className="bg-white rounded-3xl border border-rose-100 shadow-md overflow-hidden">
              <div className="p-4 bg-rose-50/70 border-b border-rose-100 flex items-center justify-between">
                <div className="text-xs font-bold text-gray-800 flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-rose-600" />
                  <span>Interactive Map Preview — Slade Lane, Manchester</span>
                </div>
                <span className="text-[11px] text-rose-700 font-semibold">M13 0QJ</span>
              </div>
              
              <div className="w-full h-72 sm:h-80 bg-gray-100 relative">
                <iframe
                  title="Pretty Woman Salon Location Map"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  loading="lazy"
                  allowFullScreen
                  src="https://maps.google.com/maps?q=39%20Slade%20Ln,%20Levenshulme,%20Manchester%20M13%200QJ&t=&z=15&ie=UTF8&iwloc=&output=embed"
                />
              </div>
            </div>

            {/* Quick Consultation Inquiry Form */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-rose-100 shadow-md space-y-4">
              <div>
                <h3 className="font-serif text-xl font-bold text-gray-900">
                  Send a Quick Question / Inquiry
                </h3>
                <p className="text-xs text-gray-500">
                  Have questions regarding hair treatments, patch testing, or bridal packages? Send us a message!
                </p>
              </div>

              {submitted ? (
                <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl flex items-center gap-3 text-emerald-800 text-sm animate-fadeIn">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                  <div>
                    <div className="font-bold">Message Received!</div>
                    <div className="text-xs">We will contact you shortly at {inquiryPhone}.</div>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmitInquiry} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Fatima Ali"
                        value={inquiryName}
                        onChange={(e) => setInquiryName(e.target.value)}
                        className="w-full p-3 rounded-xl border border-gray-300 text-sm focus:ring-2 focus:ring-rose-500/20 outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+44 7979..."
                        value={inquiryPhone}
                        onChange={(e) => setInquiryPhone(e.target.value)}
                        className="w-full p-3 rounded-xl border border-gray-300 text-sm focus:ring-2 focus:ring-rose-500/20 outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                      Your Message
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Ask about patch testing, balayage pricing, bridal quotes, or availability..."
                      value={inquiryMessage}
                      onChange={(e) => setInquiryMessage(e.target.value)}
                      className="w-full p-3 rounded-xl border border-gray-300 text-sm focus:ring-2 focus:ring-rose-500/20 outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto px-7 py-3 bg-rose-900 text-white font-bold rounded-xl text-xs hover:bg-rose-950 transition-colors shadow-xs flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send Message to Salon</span>
                  </button>
                </form>
              )}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
