import React, { useState } from 'react';
import { Star, MessageSquarePlus, CheckCircle2, ThumbsUp, X, Filter } from 'lucide-react';
import { SALON_REVIEWS, SALON_INFO } from '../data/salonData';
import { Review } from '../types';

export const ReviewsSection: React.FC = () => {
  const [reviewsList, setReviewsList] = useState<Review[]>(SALON_REVIEWS);
  const [filterRating, setFilterRating] = useState<number | 'all'>('all');
  const [isModalOpen, setIsModalOpen] = useState(false);

  // New review state
  const [authorName, setAuthorName] = useState('');
  const [ratingInput, setRatingInput] = useState(5);
  const [commentInput, setCommentInput] = useState('');
  const [serviceCategoryInput, setServiceCategoryInput] = useState('Hair Cutting & Styling');

  const filteredReviews = filterRating === 'all'
    ? reviewsList
    : reviewsList.filter(r => r.rating === filterRating);

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!authorName.trim() || !commentInput.trim()) return;

    const newRev: Review = {
      id: 'r-' + Date.now(),
      author: authorName,
      rating: ratingInput,
      date: 'Just now',
      comment: commentInput,
      serviceCategory: serviceCategoryInput,
      verifiedCustomer: true
    };

    setReviewsList([newRev, ...reviewsList]);
    setIsModalOpen(false);
    setAuthorName('');
    setCommentInput('');
  };

  return (
    <section id="reviews" className="py-16 bg-white scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-amber-50 text-amber-900 text-xs font-semibold tracking-wide uppercase">
            <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
            <span>Google Review Summary</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
            Loved by Manchester Women
          </h2>
          <p className="text-sm sm:text-base text-gray-600">
            Read authentic customer experiences from 177 Google reviews for Pretty Woman Hair & Beauty Salon.
          </p>
        </div>

        {/* Rating Overview Dashboard */}
        <div className="bg-gradient-to-r from-rose-950 via-rose-900 to-rose-800 text-white rounded-3xl p-6 sm:p-10 mb-12 shadow-xl grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          
          {/* Big Score */}
          <div className="md:col-span-4 text-center border-b md:border-b-0 md:border-r border-rose-700/60 pb-6 md:pb-0 md:pr-6">
            <div className="font-serif text-5xl sm:text-6xl font-extrabold text-white">
              {SALON_INFO.rating}
            </div>
            <div className="flex items-center justify-center gap-1 text-amber-400 my-2">
              <Star className="w-5 h-5 fill-amber-400" />
              <Star className="w-5 h-5 fill-amber-400" />
              <Star className="w-5 h-5 fill-amber-400" />
              <Star className="w-5 h-5 fill-amber-400" />
              <Star className="w-5 h-5 fill-amber-400/50" />
            </div>
            <p className="text-xs text-rose-200 font-medium">
              Based on {SALON_INFO.reviewCount} Verified Google Reviews
            </p>
            <div className="mt-4">
              <button
                onClick={() => setIsModalOpen(true)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-rose-900 text-xs font-bold hover:bg-rose-50 transition-colors shadow-sm"
              >
                <MessageSquarePlus className="w-4 h-4 text-rose-700" />
                <span>Write a Review</span>
              </button>
            </div>
          </div>

          {/* Star Distribution Progress Bars */}
          <div className="md:col-span-8 space-y-2.5 text-xs text-rose-100">
            <div className="flex items-center gap-3">
              <span className="w-12 font-semibold">5 Stars</span>
              <div className="flex-1 h-3 bg-rose-950/60 rounded-full overflow-hidden">
                <div className="h-full bg-amber-400 rounded-full" style={{ width: '82%' }} />
              </div>
              <span className="w-12 text-right font-semibold">82%</span>
            </div>

            <div className="flex items-center gap-3">
              <span className="w-12 font-semibold">4 Stars</span>
              <div className="flex-1 h-3 bg-rose-950/60 rounded-full overflow-hidden">
                <div className="h-full bg-amber-400/80 rounded-full" style={{ width: '12%' }} />
              </div>
              <span className="w-12 text-right font-semibold">12%</span>
            </div>

            <div className="flex items-center gap-3">
              <span className="w-12 font-semibold">3 Stars</span>
              <div className="flex-1 h-3 bg-rose-950/60 rounded-full overflow-hidden">
                <div className="h-full bg-amber-400/60 rounded-full" style={{ width: '4%' }} />
              </div>
              <span className="w-12 text-right font-semibold">4%</span>
            </div>

            <div className="flex items-center gap-3">
              <span className="w-12 font-semibold">2 Stars</span>
              <div className="flex-1 h-3 bg-rose-950/60 rounded-full overflow-hidden">
                <div className="h-full bg-amber-400/40 rounded-full" style={{ width: '1%' }} />
              </div>
              <span className="w-12 text-right font-semibold">1%</span>
            </div>

            <div className="flex items-center gap-3">
              <span className="w-12 font-semibold">1 Star</span>
              <div className="flex-1 h-3 bg-rose-950/60 rounded-full overflow-hidden">
                <div className="h-full bg-amber-400/30 rounded-full" style={{ width: '1%' }} />
              </div>
              <span className="w-12 text-right font-semibold">1%</span>
            </div>
          </div>

        </div>

        {/* Filter Bar */}
        <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-rose-700" />
            <span className="text-xs font-bold text-gray-700 uppercase tracking-wider">Filter Ratings:</span>
            <div className="flex gap-1.5">
              {(['all', 5, 4] as const).map((r) => (
                <button
                  key={r}
                  onClick={() => setFilterRating(r)}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
                    filterRating === r
                      ? 'bg-rose-900 text-white'
                      : 'bg-rose-50 text-gray-700 hover:bg-rose-100'
                  }`}
                >
                  {r === 'all' ? 'All Reviews' : `${r} Stars`}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Reviews Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredReviews.map((rev) => (
            <div key={rev.id} className="bg-white rounded-2xl p-6 border border-rose-100 shadow-sm flex flex-col justify-between hover:border-rose-300 transition-all">
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2">
                    <div className="w-9 h-9 rounded-full bg-rose-100 text-rose-800 font-bold flex items-center justify-center text-xs">
                      {rev.author.charAt(0)}
                    </div>
                    <div>
                      <div className="font-bold text-sm text-gray-900">{rev.author}</div>
                      <div className="text-[11px] text-gray-400">{rev.date}</div>
                    </div>
                  </div>

                  {rev.verifiedCustomer && (
                    <span className="bg-emerald-50 text-emerald-700 text-[10px] font-semibold px-2 py-0.5 rounded-full flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                      Verified
                    </span>
                  )}
                </div>

                <div className="flex items-center text-amber-400 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${i < rev.rating ? 'fill-amber-400' : 'text-gray-200'}`}
                    />
                  ))}
                </div>

                <p className="text-sm text-gray-700 leading-relaxed italic mb-4">
                  "{rev.comment}"
                </p>
              </div>

              <div>
                {rev.ownerResponse && (
                  <div className="p-3 bg-rose-50/70 rounded-xl text-xs text-rose-900 space-y-1 border border-rose-100">
                    <div className="font-bold text-[11px] uppercase tracking-wider text-rose-800">
                      Response from Salon Owner:
                    </div>
                    <p className="italic text-gray-700">{rev.ownerResponse}</p>
                  </div>
                )}
                
                {rev.serviceCategory && (
                  <div className="mt-3 text-[11px] text-gray-400 font-medium">
                    Service: {rev.serviceCategory}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Write a Review Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl relative border border-rose-100">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 p-1"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="font-serif text-xl font-bold text-gray-900 mb-1">
              Share Your Experience
            </h3>
            <p className="text-xs text-gray-500 mb-5">
              We appreciate your feedback for Pretty Woman Hair & Beauty Salon.
            </p>

            <form onSubmit={handleAddReview} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                  Your Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Maryam S."
                  value={authorName}
                  onChange={(e) => setAuthorName(e.target.value)}
                  className="w-full p-3 rounded-xl border border-gray-300 text-sm focus:ring-2 focus:ring-rose-500/20 outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                  Star Rating
                </label>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      type="button"
                      key={star}
                      onClick={() => setRatingInput(star)}
                      className="p-1 text-amber-400 hover:scale-110 transition-transform"
                    >
                      <Star
                        className={`w-7 h-7 ${star <= ratingInput ? 'fill-amber-400' : 'text-gray-300'}`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                  Service Received
                </label>
                <select
                  value={serviceCategoryInput}
                  onChange={(e) => setServiceCategoryInput(e.target.value)}
                  className="w-full p-3 rounded-xl border border-gray-300 text-sm outline-none"
                >
                  <option value="Hair Cutting & Styling">Hair Cutting & Styling</option>
                  <option value="Hair Colouring & Highlights">Hair Colouring & Highlights</option>
                  <option value="Bridal Package & Makeup">Bridal Package & Makeup</option>
                  <option value="Facials & Beauty">Facials & Beauty</option>
                  <option value="Waxing & Threading">Waxing & Threading</option>
                  <option value="Manicure & Nails">Manicure & Nails</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                  Review Comment *
                </label>
                <textarea
                  required
                  rows={3}
                  placeholder="Tell us how your hair cut, styling, or beauty treatment went..."
                  value={commentInput}
                  onChange={(e) => setCommentInput(e.target.value)}
                  className="w-full p-3 rounded-xl border border-gray-300 text-sm focus:ring-2 focus:ring-rose-500/20 outline-none"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 text-xs font-semibold text-gray-600 hover:text-gray-900"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-rose-800 text-white rounded-xl text-xs font-bold hover:bg-rose-900 transition-colors shadow-xs"
                >
                  Submit Review
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </section>
  );
};
