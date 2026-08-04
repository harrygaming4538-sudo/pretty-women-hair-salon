import React from 'react';
import { UserCheck, Sparkles, Calendar, Award } from 'lucide-react';
import { SALON_STYLISTS } from '../data/salonData';

interface TeamSectionProps {
  onSelectStylistForBooking: (stylistId: string) => void;
}

export const TeamSection: React.FC<TeamSectionProps> = ({ onSelectStylistForBooking }) => {
  return (
    <section id="team" className="py-16 bg-gradient-to-b from-white via-rose-50/30 to-white scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-rose-100 text-rose-900 text-xs font-semibold tracking-wide uppercase">
            <Award className="w-3.5 h-3.5 text-rose-700" />
            <span>Our Expert Hairdressers & Beauticians</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
            Meet the Pretty Woman Team
          </h2>
          <p className="text-sm sm:text-base text-gray-600">
            Passionate stylists, master colourists, and bridal beauty specialists dedicated to enhancing your natural hair and skin beauty.
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SALON_STYLISTS.map((st) => (
            <div key={st.id} className="bg-white rounded-3xl p-6 border border-rose-100 shadow-md flex flex-col justify-between hover:shadow-xl hover:border-rose-300 transition-all text-center group">
              <div>
                {/* Avatar with Ring */}
                <div className="relative mx-auto w-28 h-28 mb-4">
                  <div className="absolute -inset-1 bg-gradient-to-tr from-rose-400 to-amber-300 rounded-full blur-xs opacity-70 group-hover:opacity-100 transition-opacity" />
                  <img
                    src={st.avatar}
                    alt={st.name}
                    referrerPolicy="no-referrer"
                    className="relative w-28 h-28 rounded-full object-cover border-2 border-white shadow-inner"
                  />
                </div>

                <h3 className="font-serif text-lg font-bold text-gray-900 group-hover:text-rose-800 transition-colors">
                  {st.name}
                </h3>
                <div className="text-xs font-semibold text-rose-700 mb-2">
                  {st.role}
                </div>

                <p className="text-xs text-gray-600 leading-relaxed mb-4">
                  {st.bio}
                </p>

                {/* Specialties */}
                <div className="flex flex-wrap justify-center gap-1 mb-4">
                  {st.specialties.map((spec, i) => (
                    <span key={i} className="text-[10px] bg-rose-50 text-rose-800 font-medium px-2 py-0.5 rounded-md">
                      {spec}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-gray-100">
                <button
                  onClick={() => onSelectStylistForBooking(st.id)}
                  className="w-full py-2.5 px-3 rounded-xl bg-rose-900 text-white text-xs font-semibold hover:bg-rose-950 transition-colors flex items-center justify-center gap-1.5 shadow-xs"
                >
                  <Calendar className="w-3.5 h-3.5 text-rose-300" />
                  <span>Book with {st.name.split(' ')[0]}</span>
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
