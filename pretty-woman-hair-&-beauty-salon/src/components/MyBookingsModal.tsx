import React from 'react';
import { X, Calendar, Clock, MapPin, User, Scissors, Trash2, Phone, CheckCircle2 } from 'lucide-react';
import { Appointment } from '../types';
import { SALON_INFO } from '../data/salonData';

interface MyBookingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  appointments: Appointment[];
  onCancelAppointment: (id: string) => void;
  onOpenBooking: () => void;
}

export const MyBookingsModal: React.FC<MyBookingsModalProps> = ({
  isOpen,
  onClose,
  appointments,
  onCancelAppointment,
  onOpenBooking
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-xl rounded-3xl shadow-2xl overflow-hidden border border-rose-100 animate-fadeIn">
        
        {/* Modal Header */}
        <div className="bg-rose-900 text-white p-5 sm:p-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center">
              <Calendar className="w-5 h-5 text-rose-300" />
            </div>
            <div>
              <h3 className="font-serif text-lg sm:text-xl font-bold">
                My Appointments ({appointments.length})
              </h3>
              <p className="text-xs text-rose-200">
                Manage your confirmed Pretty Woman Salon visits
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-white/10 text-rose-200 hover:text-white transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 max-h-[70vh] overflow-y-auto space-y-4">
          {appointments.length === 0 ? (
            <div className="text-center py-12 space-y-4">
              <div className="w-16 h-16 rounded-full bg-rose-50 text-rose-300 flex items-center justify-center mx-auto">
                <Scissors className="w-8 h-8" />
              </div>
              <p className="text-gray-500 text-sm font-medium">You have no upcoming appointments reserved.</p>
              <button
                onClick={() => {
                  onClose();
                  onOpenBooking();
                }}
                className="px-6 py-2.5 bg-rose-800 text-white rounded-xl text-xs font-semibold hover:bg-rose-900 transition-colors shadow-xs"
              >
                Book An Appointment Now
              </button>
            </div>
          ) : (
            appointments.map((apt) => (
              <div key={apt.id} className="p-5 bg-rose-50/50 rounded-2xl border border-rose-200/80 space-y-3 relative group">
                
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-[11px] font-mono font-bold bg-white px-2 py-0.5 rounded border border-rose-200 text-rose-900">
                      Pass: {apt.confirmationCode}
                    </span>
                    <h4 className="font-bold text-sm text-gray-900 mt-1">
                      {apt.serviceNames.join(' + ')}
                    </h4>
                  </div>

                  <span className="bg-emerald-100 text-emerald-800 text-[11px] font-bold px-2.5 py-0.5 rounded-full flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                    Confirmed
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs text-gray-700">
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-rose-600" />
                    <span>{apt.date}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-rose-600" />
                    <span>{apt.time} ({apt.totalDuration} mins)</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5 text-rose-600" />
                    <span>{apt.stylistName}</span>
                  </div>
                  <div className="flex items-center gap-1.5 font-bold text-rose-900">
                    <span>Payable at salon: £{apt.totalPrice}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-rose-100 text-xs">
                  <div className="flex items-center gap-1 text-gray-500">
                    <MapPin className="w-3.5 h-3.5 text-rose-500" />
                    <span>39 Slade Ln, Manchester</span>
                  </div>

                  <button
                    onClick={() => onCancelAppointment(apt.id)}
                    className="text-rose-700 hover:text-rose-900 font-medium flex items-center gap-1 transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Cancel</span>
                  </button>
                </div>

              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="bg-gray-50 p-4 border-t border-gray-100 flex items-center justify-between">
          <a
            href={`tel:${SALON_INFO.phone}`}
            className="text-xs text-rose-800 font-semibold flex items-center gap-1 hover:underline"
          >
            <Phone className="w-3.5 h-3.5" />
            <span>Need changes? Call {SALON_INFO.formattedPhone}</span>
          </a>

          <button
            onClick={onClose}
            className="px-5 py-2 bg-gray-200 text-gray-800 text-xs font-semibold rounded-xl hover:bg-gray-300 transition-colors"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
};
