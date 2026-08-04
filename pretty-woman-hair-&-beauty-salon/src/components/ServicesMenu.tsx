import React, { useState, useMemo } from 'react';
import { 
  Search, 
  Sparkles, 
  Clock, 
  Plus, 
  Check, 
  Scissors, 
  Sparkle, 
  Heart, 
  Crown, 
  Smile, 
  Zap,
  Layers,
  ShoppingBag
} from 'lucide-react';
import { SALON_SERVICES } from '../data/salonData';
import { ServiceItem, ServiceCategory } from '../types';

interface ServicesMenuProps {
  onSelectServiceForBooking: (service: ServiceItem) => void;
  onAddToCart: (service: ServiceItem) => void;
  cartServiceIds: string[];
}

export const ServicesMenu: React.FC<ServicesMenuProps> = ({
  onSelectServiceForBooking,
  onAddToCart,
  cartServiceIds
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<ServiceCategory | 'all'>('all');

  const categories = [
    { id: 'all', label: 'All Services', icon: Layers },
    { id: 'haircut', label: 'Hair Cut & Restyle', icon: Scissors },
    { id: 'colouring', label: 'Contemporary Colour', icon: Sparkles },
    { id: 'styling', label: 'Blow Dry & Styling', icon: Sparkle },
    { id: 'treatments', label: 'Hair Treatments', icon: Heart },
    { id: 'bridal', label: 'Bridal & Party Makeup', icon: Crown },
    { id: 'facials', label: 'Facials & Beauty', icon: Smile },
    { id: 'waxing', label: 'Waxing & Threading', icon: Zap },
    { id: 'nails', label: 'Manicures & Nails', icon: Sparkles },
    { id: 'laser', label: 'Laser Hair Removal', icon: Zap },
  ];

  const filteredServices = useMemo(() => {
    return SALON_SERVICES.filter((service) => {
      const matchesCategory = selectedCategory === 'all' || service.category === selectedCategory;
      const matchesSearch = 
        service.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        service.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        service.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <section id="services" className="py-16 bg-white scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-10">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-rose-50 text-rose-800 text-xs font-semibold tracking-wide uppercase">
            <Scissors className="w-3.5 h-3.5" />
            <span>Our Signature Menu & Pricing</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
            Tailored Hair & Beauty Treatments
          </h2>
          <p className="text-base text-gray-600">
            From precision haircutting and bespoke balayage to luxury bridal packages and glass-skin facials. Every treatment is customized by our expert team.
          </p>
        </div>

        {/* Search & Filter Controls */}
        <div className="space-y-6 mb-10">
          
          {/* Search Bar */}
          <div className="max-w-md mx-auto relative">
            <Search className="w-5 h-5 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search haircut, balayage, facial, threading, bridal..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-3 rounded-2xl border border-rose-200 focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 text-sm shadow-xs transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-400 hover:text-gray-600 px-2 py-1"
              >
                Clear
              </button>
            )}
          </div>

          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-3 pt-1 scrollbar-none justify-start md:justify-center">
            {categories.map((cat) => {
              const IconComponent = cat.icon;
              const isSelected = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id as ServiceCategory | 'all')}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium whitespace-nowrap transition-all ${
                    isSelected
                      ? 'bg-rose-900 text-white shadow-md shadow-rose-200'
                      : 'bg-rose-50/70 text-gray-700 hover:bg-rose-100 hover:text-rose-900'
                  }`}
                >
                  <IconComponent className={`w-4 h-4 ${isSelected ? 'text-rose-200' : 'text-rose-600'}`} />
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>

        </div>

        {/* Services Grid */}
        {filteredServices.length === 0 ? (
          <div className="text-center py-16 bg-rose-50/50 rounded-3xl border border-dashed border-rose-200">
            <p className="text-gray-500 font-medium">No services matched "{searchQuery}"</p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
              }}
              className="mt-3 text-sm font-semibold text-rose-700 underline"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredServices.map((service) => {
              const isInCart = cartServiceIds.includes(service.id);
              return (
                <div
                  key={service.id}
                  className="bg-white rounded-2xl border border-rose-100/90 shadow-sm hover:shadow-md transition-all p-6 flex flex-col justify-between relative group hover:border-rose-200"
                >
                  <div>
                    {/* Header line with tag & price */}
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <div className="flex items-center gap-2 flex-wrap">
                        {service.popular && (
                          <span className="bg-amber-100 text-amber-900 text-[11px] font-bold px-2.5 py-0.5 rounded-full flex items-center gap-1">
                            <Sparkles className="w-3 h-3 text-amber-600" />
                            Popular
                          </span>
                        )}
                        <span className="bg-rose-50 text-rose-800 text-[11px] font-medium px-2.5 py-0.5 rounded-full capitalize">
                          {service.category}
                        </span>
                      </div>
                      <div className="text-right shrink-0">
                        <span className="font-serif text-xl sm:text-2xl font-bold text-gray-900">
                          £{service.price}
                        </span>
                      </div>
                    </div>

                    {/* Service Title */}
                    <h3 className="font-serif text-lg font-bold text-gray-900 group-hover:text-rose-700 transition-colors mb-2">
                      {service.name}
                    </h3>

                    {/* Duration Badge */}
                    <div className="flex items-center gap-1.5 text-xs text-gray-500 mb-3">
                      <Clock className="w-3.5 h-3.5 text-rose-500" />
                      <span>{service.durationMinutes} mins approx</span>
                    </div>

                    {/* Description */}
                    <p className="text-sm text-gray-600 leading-relaxed mb-4">
                      {service.description}
                    </p>

                    {/* Service Tags */}
                    <div className="flex flex-wrap gap-1 mb-5">
                      {service.tags.map((tag, idx) => (
                        <span key={idx} className="text-[10px] bg-gray-100 text-gray-600 px-2 py-0.5 rounded">
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="pt-4 border-t border-gray-100 flex items-center gap-2">
                    <button
                      onClick={() => onAddToCart(service)}
                      className={`flex-1 py-2.5 px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-all ${
                        isInCart
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : 'bg-rose-50 text-rose-800 hover:bg-rose-100 border border-rose-100'
                      }`}
                    >
                      {isInCart ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>Selected</span>
                        </>
                      ) : (
                        <>
                          <Plus className="w-3.5 h-3.5" />
                          <span>Add to Booking</span>
                        </>
                      )}
                    </button>

                    <button
                      onClick={() => onSelectServiceForBooking(service)}
                      className="py-2.5 px-4 rounded-xl text-xs font-semibold bg-rose-800 text-white hover:bg-rose-900 transition-colors shadow-xs"
                    >
                      Book Now
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

      </div>
    </section>
  );
};
