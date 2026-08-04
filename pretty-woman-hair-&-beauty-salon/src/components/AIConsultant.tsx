import React, { useState } from 'react';
import { 
  Sparkles, 
  Wand2, 
  Scissors, 
  Check, 
  Plus, 
  Calendar, 
  AlertCircle, 
  Lightbulb, 
  Palette, 
  HeartHandshake 
} from 'lucide-react';
import { AIConsultationResponse, ServiceItem } from '../types';
import { SALON_SERVICES } from '../data/salonData';

interface AIConsultantProps {
  onSelectServiceForBooking: (service: ServiceItem) => void;
  onAddToCart: (service: ServiceItem) => void;
  cartServiceIds: string[];
}

export const AIConsultant: React.FC<AIConsultantProps> = ({
  onSelectServiceForBooking,
  onAddToCart,
  cartServiceIds
}) => {
  const [hairType, setHairType] = useState('Wavy & Voluminous');
  const [hairLength, setHairLength] = useState('Medium Length');
  const [skinTone, setSkinTone] = useState('Olive / Warm Medium');
  const [desiredGoal, setDesiredGoal] = useState('Contemporary Balayage & Precision Cut');
  const [eventType, setEventType] = useState('Special Occasion / Everyday');
  const [userQuery, setUserQuery] = useState('');
  
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AIConsultationResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleConsultation = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/ai-consultant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          hairType,
          hairLength,
          skinTone,
          desiredGoal,
          eventType,
          userQuery
        })
      });

      if (!response.ok) {
        throw new Error('Failed to connect to Pretty Woman AI Consultation assistant');
      }

      const data = await response.json();
      setResult(data);
    } catch (err: any) {
      console.error(err);
      setError('Could not complete virtual consultation. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Find matching service items from salon dataset based on AI recommendations
  const matchedServices = result ? SALON_SERVICES.filter(service => 
    result.suggestedServices.some(s => s.toLowerCase().includes(service.name.toLowerCase()) || service.name.toLowerCase().includes(s.toLowerCase()))
  ) : [];

  return (
    <section id="ai-advisor" className="py-16 bg-gradient-to-b from-amber-50/50 via-white to-rose-50/40 border-y border-rose-100 scroll-mt-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-10">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-semibold tracking-wide uppercase">
            <Sparkles className="w-4 h-4 text-amber-600 animate-pulse" />
            <span>Virtual Beauty & Style Intelligence</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
            Pretty Woman AI Hair & Style Advisor
          </h2>
          <p className="text-sm sm:text-base text-gray-600">
            Unsure which hair cut, balayage shade, facial, or bridal package suits your hair type and style goals? Answer a few quick questions for personalized salon recommendations.
          </p>
        </div>

        {/* Advisor Card Container */}
        <div className="bg-white rounded-3xl border border-rose-100 shadow-xl overflow-hidden">
          
          <div className="p-6 sm:p-10">
            <form onSubmit={handleConsultation} className="space-y-6">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                
                {/* Hair Type */}
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
                    Hair Texture & Type
                  </label>
                  <select
                    value={hairType}
                    onChange={(e) => setHairType(e.target.value)}
                    className="w-full p-3 rounded-xl border border-gray-200 text-sm focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 outline-none"
                  >
                    <option value="Straight & Fine">Straight & Fine</option>
                    <option value="Wavy & Voluminous">Wavy & Voluminous</option>
                    <option value="Curly & Thick">Curly & Thick</option>
                    <option value="Coily & Textured">Coily & Textured</option>
                    <option value="Dry / Color Treated">Dry / Color-Treated Hair</option>
                  </select>
                </div>

                {/* Hair Length */}
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
                    Current Hair Length
                  </label>
                  <select
                    value={hairLength}
                    onChange={(e) => setHairLength(e.target.value)}
                    className="w-full p-3 rounded-xl border border-gray-200 text-sm focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 outline-none"
                  >
                    <option value="Short Bob / Pixie">Short Bob / Pixie</option>
                    <option value="Medium Shoulder Length">Medium / Shoulder Length</option>
                    <option value="Long Hair">Long Hair</option>
                    <option value="Extra Long Hair">Extra Long Hair</option>
                  </select>
                </div>

                {/* Skin Profile */}
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
                    Undertone & Glow Focus
                  </label>
                  <select
                    value={skinTone}
                    onChange={(e) => setSkinTone(e.target.value)}
                    className="w-full p-3 rounded-xl border border-gray-200 text-sm focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 outline-none"
                  >
                    <option value="Fair / Cool Tones">Fair / Cool Tones</option>
                    <option value="Olive / Warm Medium">Olive / Warm Medium</option>
                    <option value="Deep / Warm Undertones">Deep / Warm Undertones</option>
                    <option value="Sensitive / Hydration Focus">Sensitive / Hydration Focus</option>
                  </select>
                </div>

                {/* Desired Goal */}
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
                    Primary Goal
                  </label>
                  <select
                    value={desiredGoal}
                    onChange={(e) => setDesiredGoal(e.target.value)}
                    className="w-full p-3 rounded-xl border border-gray-200 text-sm focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 outline-none"
                  >
                    <option value="Contemporary Balayage & Precision Cut">Contemporary Balayage & Cut</option>
                    <option value="Frizz Removal & Keratin Smoothing">Frizz Removal & Keratin Smoothing</option>
                    <option value="Full Restyle Transformation">Full Restyle Hair Transformation</option>
                    <option value="Bridal Wedding Glam Makeup & Hair">Bridal Wedding Glam & Updo</option>
                    <option value="Glass Skin Facial & Glowing Hydration">Glass Skin Facial & Glow</option>
                  </select>
                </div>

                {/* Event Type */}
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
                    Occasion / Event
                  </label>
                  <select
                    value={eventType}
                    onChange={(e) => setEventType(e.target.value)}
                    className="w-full p-3 rounded-xl border border-gray-200 text-sm focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 outline-none"
                  >
                    <option value="Special Occasion / Everyday">Everyday / Regular Refresh</option>
                    <option value="Wedding / Bridal Event">Wedding / Bridal Package</option>
                    <option value="Party / Graduation / Gala">Party / Evening Glam</option>
                    <option value="Holiday / Vacation Ready">Holiday / Vacation Prep</option>
                  </select>
                </div>

                {/* Custom Question */}
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
                    Custom Question (Optional)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Which hair color suits my skin tone best?"
                    value={userQuery}
                    onChange={(e) => setUserQuery(e.target.value)}
                    className="w-full p-3 rounded-xl border border-gray-200 text-sm focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 outline-none"
                  />
                </div>

              </div>

              {/* Submit CTA */}
              <div className="pt-2 flex justify-center">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-2xl bg-gradient-to-r from-amber-600 via-rose-700 to-rose-800 text-white font-semibold text-sm shadow-md hover:shadow-lg transition-all disabled:opacity-50"
                >
                  {loading ? (
                    <>
                      <Wand2 className="w-5 h-5 animate-spin text-amber-200" />
                      <span>Analyzing Hair & Beauty Profile...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-5 h-5 text-amber-200" />
                      <span>Get AI Beauty & Style Consultation</span>
                    </>
                  )}
                </button>
              </div>

            </form>

            {/* Error Banner */}
            {error && (
              <div className="mt-6 p-4 bg-rose-50 rounded-2xl border border-rose-200 flex items-center gap-3 text-rose-800 text-sm">
                <AlertCircle className="w-5 h-5 text-rose-600 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {/* Consultation Results */}
            {result && (
              <div className="mt-8 pt-8 border-t border-rose-100 space-y-6 animate-fadeIn">
                
                <div className="bg-gradient-to-r from-amber-50 to-rose-50 p-6 rounded-2xl border border-amber-200/70">
                  <div className="flex items-center gap-2 text-amber-900 font-bold mb-3">
                    <HeartHandshake className="w-5 h-5 text-amber-600" />
                    <h3 className="font-serif text-lg">Your Personalized Salon Recommendation</h3>
                  </div>
                  <p className="text-sm text-gray-800 leading-relaxed whitespace-pre-line font-medium">
                    {result.recommendation}
                  </p>
                </div>

                {/* Suggested Color Palette */}
                {result.suggestedColorPalette && result.suggestedColorPalette.length > 0 && (
                  <div>
                    <h4 className="text-xs font-bold text-gray-700 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                      <Palette className="w-4 h-4 text-rose-600" />
                      Suggested Hair Shade & Tonal Palette
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {result.suggestedColorPalette.map((shade, idx) => (
                        <span key={idx} className="bg-rose-100 text-rose-900 text-xs font-semibold px-3 py-1.5 rounded-xl border border-rose-200">
                          ✦ {shade}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Aftercare Tips */}
                {result.careTips && result.careTips.length > 0 && (
                  <div>
                    <h4 className="text-xs font-bold text-gray-700 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                      <Lightbulb className="w-4 h-4 text-amber-600" />
                      Expert Maintenance & Styling Tips
                    </h4>
                    <ul className="space-y-2">
                      {result.careTips.map((tip, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-gray-700">
                          <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Direct Actionable Recommended Services */}
                <div>
                  <h4 className="text-xs font-bold text-gray-700 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                    <Scissors className="w-4 h-4 text-rose-600" />
                    Recommended Pretty Woman Salon Services
                  </h4>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {(matchedServices.length > 0 ? matchedServices : SALON_SERVICES.slice(0, 3)).map((svc) => {
                      const isInCart = cartServiceIds.includes(svc.id);
                      return (
                        <div key={svc.id} className="p-4 bg-white rounded-2xl border border-rose-200 flex items-center justify-between gap-3 shadow-xs">
                          <div>
                            <div className="font-bold text-sm text-gray-900">{svc.name}</div>
                            <div className="text-xs text-rose-700 font-semibold mt-0.5">£{svc.price} • {svc.durationMinutes} mins</div>
                          </div>
                          
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => onAddToCart(svc)}
                              className={`p-2 rounded-xl text-xs font-semibold ${
                                isInCart
                                  ? 'bg-emerald-100 text-emerald-800'
                                  : 'bg-rose-100 text-rose-800 hover:bg-rose-200'
                              }`}
                              title={isInCart ? 'Added to booking cart' : 'Add to cart'}
                            >
                              {isInCart ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                            </button>
                            <button
                              onClick={() => onSelectServiceForBooking(svc)}
                              className="px-3 py-2 bg-rose-800 text-white text-xs font-semibold rounded-xl hover:bg-rose-900 flex items-center gap-1"
                            >
                              <Calendar className="w-3.5 h-3.5" />
                              <span>Book</span>
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

              </div>
            )}

          </div>

        </div>

      </div>
    </section>
  );
};
