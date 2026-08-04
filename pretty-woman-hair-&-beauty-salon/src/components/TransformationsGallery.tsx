import React, { useState } from 'react';
import { Camera, Sparkles, Scissors, UserCheck } from 'lucide-react';
import { SALON_TRANSFORMATIONS } from '../data/salonData';

export const TransformationsGallery: React.FC = () => {
  const [activeTab, setActiveTab] = useState('All');
  const [sliderPositions, setSliderPositions] = useState<{ [key: string]: number }>({});

  const tabs = ['All', 'Colour & Styling', 'Bridal Package', 'Haircut & Styling'];

  const filteredTransformations = activeTab === 'All' 
    ? SALON_TRANSFORMATIONS 
    : SALON_TRANSFORMATIONS.filter(t => t.category === activeTab);

  const handleSliderChange = (id: string, value: number) => {
    setSliderPositions(prev => ({ ...prev, [id]: value }));
  };

  return (
    <section id="gallery" className="py-16 bg-rose-50/40 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-10">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-rose-100 text-rose-900 text-xs font-semibold tracking-wide uppercase">
            <Camera className="w-3.5 h-3.5 text-rose-700" />
            <span>Salon Transformations & Portfolio</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
            Pretty Woman Client Showcase
          </h2>
          <p className="text-sm sm:text-base text-gray-600">
            Real client makeovers created with precision and care at 39 Slade Lane, Levenshulme. Slide left and right to see the before and after hair transformations!
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex justify-center gap-2 mb-10 flex-wrap">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                activeTab === tab
                  ? 'bg-rose-900 text-white shadow-md'
                  : 'bg-white text-gray-700 hover:bg-rose-100 border border-rose-100'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Transformations Showcase Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredTransformations.map((item) => {
            const position = sliderPositions[item.id] !== undefined ? sliderPositions[item.id] : 50;

            return (
              <div key={item.id} className="bg-white rounded-3xl overflow-hidden border border-rose-100 shadow-md flex flex-col justify-between hover:shadow-xl transition-all">
                
                {/* Before / After Interactive Slider Container */}
                <div className="relative h-72 w-full overflow-hidden select-none group">
                  
                  {/* After Image (Background) */}
                  <img
                    src={item.afterImage}
                    alt={`${item.title} After`}
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  <div className="absolute top-3 right-3 bg-emerald-900/80 backdrop-blur-xs text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
                    AFTER
                  </div>

                  {/* Before Image (Clipped Overlay) */}
                  <div 
                    className="absolute inset-y-0 left-0 overflow-hidden"
                    style={{ width: `${position}%` }}
                  >
                    <img
                      src={item.beforeImage}
                      alt={`${item.title} Before`}
                      referrerPolicy="no-referrer"
                      className="absolute inset-0 w-full h-full object-cover max-w-none"
                      style={{ width: '100%', height: '100%' }}
                    />
                    <div className="absolute top-3 left-3 bg-black/70 backdrop-blur-xs text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
                      BEFORE
                    </div>
                  </div>

                  {/* Divider Line */}
                  <div 
                    className="absolute inset-y-0 w-1 bg-white shadow-lg pointer-events-none"
                    style={{ left: `${position}%` }}
                  >
                    <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-7 h-7 bg-white rounded-full shadow-md flex items-center justify-center text-rose-800 text-xs font-bold">
                      ↔
                    </div>
                  </div>

                  {/* Range Input Overlay for Dragging */}
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={position}
                    onChange={(e) => handleSliderChange(item.id, Number(e.target.value))}
                    className="absolute inset-0 opacity-0 cursor-ew-resize w-full h-full z-10"
                  />
                </div>

                {/* Details Footer */}
                <div className="p-5 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-rose-700 bg-rose-50 px-2.5 py-0.5 rounded-md">
                      {item.category}
                    </span>
                    <span className="text-xs text-gray-500 font-medium flex items-center gap-1">
                      <UserCheck className="w-3.5 h-3.5 text-rose-600" />
                      Stylist: {item.stylist}
                    </span>
                  </div>

                  <h3 className="font-serif text-lg font-bold text-gray-900">
                    {item.title}
                  </h3>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
