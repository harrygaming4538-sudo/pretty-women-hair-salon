import React from 'react';
import { X, ShoppingBag, Clock, Trash2, Calendar, ArrowRight, Scissors } from 'lucide-react';
import { ServiceItem } from '../types';

interface QuickCartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartServices: ServiceItem[];
  onRemoveFromCart: (serviceId: string) => void;
  onClearCart: () => void;
  onProceedToBooking: () => void;
}

export const QuickCartDrawer: React.FC<QuickCartDrawerProps> = ({
  isOpen,
  onClose,
  cartServices,
  onRemoveFromCart,
  onClearCart,
  onProceedToBooking
}) => {
  if (!isOpen) return null;

  const totalPrice = cartServices.reduce((sum, s) => sum + s.price, 0);
  const totalDuration = cartServices.reduce((sum, s) => sum + s.durationMinutes, 0);

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/50 backdrop-blur-xs flex justify-end">
      <div className="bg-white w-full max-w-md h-full shadow-2xl flex flex-col justify-between border-l border-rose-100 animate-slideLeft">
        
        {/* Header */}
        <div className="p-5 bg-rose-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-rose-300" />
            <h3 className="font-serif text-lg font-bold">
              Selected Treatments ({cartServices.length})
            </h3>
          </div>

          <button
            onClick={onClose}
            className="p-1 rounded-full text-rose-200 hover:text-white hover:bg-white/10"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content list */}
        <div className="p-5 flex-1 overflow-y-auto space-y-4">
          {cartServices.length === 0 ? (
            <div className="text-center py-16 space-y-3">
              <div className="w-16 h-16 rounded-full bg-rose-50 text-rose-300 flex items-center justify-center mx-auto">
                <Scissors className="w-8 h-8" />
              </div>
              <p className="text-gray-500 font-medium text-sm">No treatments selected yet.</p>
              <p className="text-xs text-gray-400 max-w-xs mx-auto">
                Browse our menu and click "Add to Booking" on any haircut, balayage, facial or bridal package.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="flex justify-between items-center text-xs text-gray-500">
                <span>Selected Treatments:</span>
                <button
                  onClick={onClearCart}
                  className="text-rose-700 hover:underline font-semibold"
                >
                  Clear All
                </button>
              </div>

              {cartServices.map((svc) => (
                <div key={svc.id} className="p-4 bg-rose-50/60 rounded-2xl border border-rose-100 flex items-center justify-between gap-3">
                  <div>
                    <h4 className="font-bold text-sm text-gray-900">{svc.name}</h4>
                    <div className="flex items-center gap-2 text-xs text-gray-500 mt-0.5">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3 text-rose-500" />
                        {svc.durationMinutes} mins
                      </span>
                      <span>•</span>
                      <span className="capitalize">{svc.category}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="font-serif font-bold text-base text-rose-900">
                      £{svc.price}
                    </span>
                    <button
                      onClick={() => onRemoveFromCart(svc.id)}
                      className="text-gray-400 hover:text-rose-700 p-1"
                      title="Remove"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {cartServices.length > 0 && (
          <div className="p-5 bg-gray-50 border-t border-gray-100 space-y-4">
            <div className="space-y-1.5 text-xs text-gray-600">
              <div className="flex justify-between">
                <span>Total Duration:</span>
                <span className="font-semibold text-gray-900">{totalDuration} mins</span>
              </div>
              <div className="flex justify-between text-base font-bold text-gray-900 pt-1 border-t border-gray-200">
                <span>Estimated Total:</span>
                <span className="font-serif text-xl text-rose-900">£{totalPrice}</span>
              </div>
            </div>

            <button
              onClick={() => {
                onClose();
                onProceedToBooking();
              }}
              className="w-full py-3.5 bg-rose-900 text-white font-bold rounded-2xl text-sm hover:bg-rose-950 transition-colors shadow-md flex items-center justify-center gap-2"
            >
              <Calendar className="w-4 h-4 text-rose-300" />
              <span>Proceed to Choose Date & Time</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
