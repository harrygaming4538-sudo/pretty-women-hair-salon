import React, { useState, useEffect } from 'react';
import { 
  X, 
  Calendar as CalendarIcon, 
  Clock, 
  User, 
  Phone, 
  Mail, 
  FileText, 
  CheckCircle2, 
  Scissors, 
  Sparkles, 
  ArrowRight, 
  ArrowLeft,
  ChevronRight,
  ShieldCheck,
  Download
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { SALON_SERVICES, SALON_STYLISTS, SALON_INFO } from '../data/salonData';
import { ServiceItem, Appointment } from '../types';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedService?: ServiceItem | null;
  cartServices?: ServiceItem[];
  onBookingConfirmed: (appointment: Appointment) => void;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  onClose,
  preselectedService,
  cartServices = [],
  onBookingConfirmed
}) => {
  const [step, setStep] = useState<1 | 2 | 3 | 4 | 5>(1);

  // Selected services state
  const [selectedServices, setSelectedServices] = useState<ServiceItem[]>([]);
  // Stylist state
  const [selectedStylistId, setSelectedStylistId] = useState<string>('salma');
  
  // Date & Time state
  const getTodayDateString = () => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  };
  const [selectedDate, setSelectedDate] = useState<string>(getTodayDateString());
  const [selectedTime, setSelectedTime] = useState<string>('11:30 AM');

  // Contact State
  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [specialNotes, setSpecialNotes] = useState('');

  // Confirmation Appointment Result
  const [confirmedAppointment, setConfirmedAppointment] = useState<Appointment | null>(null);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // Sync preselected or cart services when modal opens
  useEffect(() => {
    if (isOpen) {
      if (preselectedService) {
        setSelectedServices([preselectedService]);
      } else if (cartServices.length > 0) {
        setSelectedServices(cartServices);
      } else if (selectedServices.length === 0) {
        setSelectedServices([SALON_SERVICES[0]]);
      }
    }
  }, [isOpen, preselectedService, cartServices]);

  if (!isOpen) return null;

  // Calculations
  const totalPrice = selectedServices.reduce((sum, s) => sum + s.price, 0);
  const totalDuration = selectedServices.reduce((sum, s) => sum + s.durationMinutes, 0);
  const selectedStylist = SALON_STYLISTS.find(st => st.id === selectedStylistId) || SALON_STYLISTS[0];

  const availableTimeSlots = [
    '11:00 AM', '11:30 AM', '12:00 PM', '12:30 PM',
    '1:00 PM', '1:30 PM', '2:00 PM', '2:30 PM',
    '3:00 PM', '3:30 PM', '4:00 PM', '4:30 PM',
    '5:00 PM', '5:30 PM', '6:00 PM'
  ];

  const handleToggleService = (service: ServiceItem) => {
    if (selectedServices.some(s => s.id === service.id)) {
      if (selectedServices.length > 1) {
        setSelectedServices(selectedServices.filter(s => s.id !== service.id));
      }
    } else {
      setSelectedServices([...selectedServices, service]);
    }
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage('');

    if (!clientName.trim() || !clientPhone.trim()) {
      setErrorMessage('Please enter your name and phone number');
      setLoading(false);
      return;
    }

    try {
      const response = await fetch('/api/booking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          serviceIds: selectedServices.map(s => s.id),
          serviceNames: selectedServices.map(s => s.name),
          totalPrice,
          totalDuration,
          stylistId: selectedStylist.id,
          stylistName: selectedStylist.name,
          date: selectedDate,
          time: selectedTime,
          clientName,
          clientPhone,
          clientEmail,
          specialNotes
        })
      });

      const data = await response.json();

      if (!response.ok || !data.appointment) {
        throw new Error(data.error || 'Failed to confirm booking');
      }

      setConfirmedAppointment(data.appointment);
      onBookingConfirmed(data.appointment);
      setStep(5);

      // Trigger Confetti Celebration!
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });

    } catch (err: any) {
      console.error(err);
      setErrorMessage(err.message || 'Error processing booking request.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4">
      <div className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden border border-rose-100 relative animate-fadeIn">
        
        {/* Header Bar */}
        <div className="bg-gradient-to-r from-rose-900 via-rose-800 to-rose-950 text-white p-5 sm:p-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center">
              <Scissors className="w-5 h-5 text-rose-300" />
            </div>
            <div>
              <h3 className="font-serif text-lg sm:text-xl font-bold">
                Book Salon Appointment
              </h3>
              <p className="text-xs text-rose-200">
                Pretty Woman Hair & Beauty Salon • Levenshulme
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

        {/* Step Progress Indicator */}
        {step < 5 && (
          <div className="bg-rose-50 px-6 py-3 border-b border-rose-100 flex items-center justify-between text-xs font-semibold text-rose-900">
            <span className={step >= 1 ? 'text-rose-900 font-bold' : 'text-gray-400'}>
              1. Services ({selectedServices.length})
            </span>
            <ChevronRight className="w-3.5 h-3.5 text-rose-300" />
            <span className={step >= 2 ? 'text-rose-900 font-bold' : 'text-gray-400'}>
              2. Specialist
            </span>
            <ChevronRight className="w-3.5 h-3.5 text-rose-300" />
            <span className={step >= 3 ? 'text-rose-900 font-bold' : 'text-gray-400'}>
              3. Date & Time
            </span>
            <ChevronRight className="w-3.5 h-3.5 text-rose-300" />
            <span className={step >= 4 ? 'text-rose-900 font-bold' : 'text-gray-400'}>
              4. Contact
            </span>
          </div>
        )}

        {/* Modal Body */}
        <div className="p-6 sm:p-8 max-h-[75vh] overflow-y-auto">
          
          {/* STEP 1: Select Service(s) */}
          {step === 1 && (
            <div className="space-y-6">
              <div>
                <h4 className="font-serif text-lg font-bold text-gray-900">
                  Select Your Treatment(s)
                </h4>
                <p className="text-xs text-gray-500">
                  Select one or multiple services for your visit.
                </p>
              </div>

              <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
                {SALON_SERVICES.map((svc) => {
                  const isChecked = selectedServices.some(s => s.id === svc.id);
                  return (
                    <div
                      key={svc.id}
                      onClick={() => handleToggleService(svc)}
                      className={`p-4 rounded-2xl border cursor-pointer transition-all flex items-center justify-between gap-3 ${
                        isChecked
                          ? 'bg-rose-50/80 border-rose-500 shadow-xs'
                          : 'bg-white border-gray-200 hover:border-rose-200'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 ${
                          isChecked ? 'bg-rose-700 border-rose-700 text-white' : 'border-gray-300 bg-white'
                        }`}>
                          {isChecked && <CheckCircle2 className="w-3.5 h-3.5" />}
                        </div>
                        <div>
                          <div className="font-bold text-sm text-gray-900">{svc.name}</div>
                          <div className="text-xs text-gray-500">{svc.durationMinutes} mins • {svc.category}</div>
                        </div>
                      </div>

                      <div className="font-serif text-base font-bold text-rose-900">
                        £{svc.price}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Total Summary Footer Bar */}
              <div className="p-4 bg-gray-50 rounded-2xl flex items-center justify-between">
                <div>
                  <div className="text-xs text-gray-500 font-medium">
                    Total Duration: <span className="text-gray-900 font-semibold">{totalDuration} mins</span>
                  </div>
                  <div className="text-xs text-gray-500 font-medium">
                    {selectedServices.length} Treatment{selectedServices.length > 1 ? 's' : ''} Selected
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xs text-gray-400 uppercase tracking-wider font-semibold">Total Price</div>
                  <div className="font-serif text-2xl font-bold text-rose-900">£{totalPrice}</div>
                </div>
              </div>

              <div className="flex justify-end pt-2">
                <button
                  onClick={() => setStep(2)}
                  className="px-6 py-3 bg-rose-800 text-white font-semibold rounded-xl hover:bg-rose-900 transition-colors flex items-center gap-2"
                >
                  <span>Select Specialist</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: Choose Stylist */}
          {step === 2 && (
            <div className="space-y-6">
              <div>
                <h4 className="font-serif text-lg font-bold text-gray-900">
                  Select Preferred Specialist
                </h4>
                <p className="text-xs text-gray-500">
                  Choose your preferred hair stylist or beauty therapist, or select first available.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {SALON_STYLISTS.map((st) => {
                  const isSelected = selectedStylistId === st.id;
                  return (
                    <div
                      key={st.id}
                      onClick={() => setSelectedStylistId(st.id)}
                      className={`p-4 rounded-2xl border cursor-pointer transition-all flex items-start gap-3.5 ${
                        isSelected
                          ? 'bg-rose-50/90 border-rose-600 ring-2 ring-rose-500/20 shadow-xs'
                          : 'bg-white border-gray-200 hover:border-rose-200'
                      }`}
                    >
                      <img
                        src={st.avatar}
                        alt={st.name}
                        referrerPolicy="no-referrer"
                        className="w-12 h-12 rounded-full object-cover shrink-0 border border-rose-100"
                      />
                      <div>
                        <div className="font-bold text-sm text-gray-900 flex items-center gap-1">
                          <span>{st.name}</span>
                        </div>
                        <div className="text-xs font-semibold text-rose-700">{st.role}</div>
                        <div className="text-[11px] text-gray-500 mt-1 line-clamp-2">{st.bio}</div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                <button
                  onClick={() => setStep(1)}
                  className="px-4 py-2 text-sm font-semibold text-gray-600 hover:text-gray-900 flex items-center gap-1.5"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back</span>
                </button>
                <button
                  onClick={() => setStep(3)}
                  className="px-6 py-3 bg-rose-800 text-white font-semibold rounded-xl hover:bg-rose-900 transition-colors flex items-center gap-2"
                >
                  <span>Choose Date & Time</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: Date & Time Selection */}
          {step === 3 && (
            <div className="space-y-6">
              <div>
                <h4 className="font-serif text-lg font-bold text-gray-900">
                  Select Appointment Date & Time
                </h4>
                <p className="text-xs text-gray-500">
                  Pretty Woman Hair & Beauty Salon opens daily from 11:00 AM.
                </p>
              </div>

              {/* Date Input */}
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <CalendarIcon className="w-4 h-4 text-rose-600" />
                  Select Date
                </label>
                <input
                  type="date"
                  min={getTodayDateString()}
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="w-full p-3.5 rounded-xl border border-gray-300 text-sm focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 outline-none font-medium"
                />
              </div>

              {/* Time Slot Picker */}
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-rose-600" />
                  Available Time Slots (Opening 11:00 AM)
                </label>
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-2.5 max-h-48 overflow-y-auto p-1">
                  {availableTimeSlots.map((slot) => {
                    const isSelected = selectedTime === slot;
                    return (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setSelectedTime(slot)}
                        className={`py-2.5 px-3 rounded-xl text-xs font-semibold transition-all ${
                          isSelected
                            ? 'bg-rose-900 text-white shadow-md'
                            : 'bg-gray-100 text-gray-700 hover:bg-rose-100 hover:text-rose-900'
                        }`}
                      >
                        {slot}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                <button
                  onClick={() => setStep(2)}
                  className="px-4 py-2 text-sm font-semibold text-gray-600 hover:text-gray-900 flex items-center gap-1.5"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back</span>
                </button>
                <button
                  onClick={() => setStep(4)}
                  className="px-6 py-3 bg-rose-800 text-white font-semibold rounded-xl hover:bg-rose-900 transition-colors flex items-center gap-2"
                >
                  <span>Enter Contact Details</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 4: Contact Information */}
          {step === 4 && (
            <form onSubmit={handleFormSubmit} className="space-y-5">
              <div>
                <h4 className="font-serif text-lg font-bold text-gray-900">
                  Client Contact Information
                </h4>
                <p className="text-xs text-gray-500">
                  We will send your appointment confirmation & reminder pass here.
                </p>
              </div>

              {errorMessage && (
                <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-800">
                  {errorMessage}
                </div>
              )}

              {/* Booking Summary Box */}
              <div className="bg-rose-50/70 p-4 rounded-2xl border border-rose-100 space-y-2 text-xs text-gray-800">
                <div className="flex justify-between font-bold text-rose-900">
                  <span>Treatments:</span>
                  <span>{selectedServices.map(s => s.name).join(', ')}</span>
                </div>
                <div className="flex justify-between">
                  <span>Specialist:</span>
                  <span className="font-medium">{selectedStylist.name}</span>
                </div>
                <div className="flex justify-between">
                  <span>Date & Time:</span>
                  <span className="font-semibold text-rose-900">{selectedDate} at {selectedTime}</span>
                </div>
                <div className="flex justify-between text-sm font-bold text-gray-900 pt-1 border-t border-rose-200">
                  <span>Total Amount Payable at Salon:</span>
                  <span>£{totalPrice}</span>
                </div>
              </div>

              {/* Full Name */}
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1 flex items-center gap-1">
                  <User className="w-3.5 h-3.5 text-rose-600" />
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Aisha Khan"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  className="w-full p-3 rounded-xl border border-gray-300 text-sm focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 outline-none"
                />
              </div>

              {/* Phone */}
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1 flex items-center gap-1">
                  <Phone className="w-3.5 h-3.5 text-rose-600" />
                  Phone Number *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="e.g. +44 7979 000000"
                  value={clientPhone}
                  onChange={(e) => setClientPhone(e.target.value)}
                  className="w-full p-3 rounded-xl border border-gray-300 text-sm focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 outline-none"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1 flex items-center gap-1">
                  <Mail className="w-3.5 h-3.5 text-rose-600" />
                  Email Address (Optional)
                </label>
                <input
                  type="email"
                  placeholder="e.g. aisha@example.com"
                  value={clientEmail}
                  onChange={(e) => setClientEmail(e.target.value)}
                  className="w-full p-3 rounded-xl border border-gray-300 text-sm focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 outline-none"
                />
              </div>

              {/* Special Requests */}
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1 flex items-center gap-1">
                  <FileText className="w-3.5 h-3.5 text-rose-600" />
                  Special Requests / Hijab-friendly room / Patch Test
                </label>
                <textarea
                  rows={2}
                  placeholder="Any color preferences, skin sensitivities, or bridal event date notes..."
                  value={specialNotes}
                  onChange={(e) => setSpecialNotes(e.target.value)}
                  className="w-full p-3 rounded-xl border border-gray-300 text-sm focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 outline-none"
                />
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="px-4 py-2 text-sm font-semibold text-gray-600 hover:text-gray-900 flex items-center gap-1.5"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back</span>
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="px-8 py-3.5 bg-gradient-to-r from-rose-800 to-rose-900 text-white font-semibold rounded-xl hover:from-rose-900 hover:to-black transition-all shadow-md flex items-center gap-2 disabled:opacity-50"
                >
                  {loading ? (
                    <span>Confirming Booking...</span>
                  ) : (
                    <>
                      <CheckCircle2 className="w-5 h-5 text-emerald-300" />
                      <span>Confirm & Book Appointment</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          )}

          {/* STEP 5: Instant Booking Confirmation Pass */}
          {step === 5 && confirmedAppointment && (
            <div className="space-y-6 text-center py-2 animate-fadeIn">
              
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto shadow-sm">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div>
                <div className="inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-800 text-xs font-bold px-3 py-1 rounded-full mb-2">
                  <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                  Appointment Confirmed!
                </div>
                <h3 className="font-serif text-2xl font-bold text-gray-900">
                  We look forward to welcoming you!
                </h3>
                <p className="text-xs text-gray-500 mt-1">
                  Confirmation Pass Code: <span className="font-mono font-bold text-rose-800 text-sm">{confirmedAppointment.confirmationCode}</span>
                </p>
              </div>

              {/* Printable Ticket Card */}
              <div className="bg-gradient-to-b from-rose-50 to-white p-6 rounded-3xl border border-rose-200 text-left space-y-3 shadow-md relative">
                <div className="flex justify-between items-center pb-3 border-b border-rose-200/80">
                  <span className="font-serif font-bold text-rose-900">Pretty Woman Salon Pass</span>
                  <span className="text-xs font-mono font-bold bg-white px-2 py-1 rounded border border-rose-200">
                    {confirmedAppointment.confirmationCode}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div>
                    <span className="text-gray-400 block font-medium">Client Name</span>
                    <span className="font-bold text-gray-900 text-sm">{confirmedAppointment.clientName}</span>
                  </div>
                  <div>
                    <span className="text-gray-400 block font-medium">Contact Phone</span>
                    <span className="font-bold text-gray-900 text-sm">{confirmedAppointment.clientPhone}</span>
                  </div>
                  <div>
                    <span className="text-gray-400 block font-medium">Date & Time</span>
                    <span className="font-bold text-rose-900 text-sm">{confirmedAppointment.date} at {confirmedAppointment.time}</span>
                  </div>
                  <div>
                    <span className="text-gray-400 block font-medium">Specialist</span>
                    <span className="font-bold text-gray-900 text-sm">{confirmedAppointment.stylistName}</span>
                  </div>
                </div>

                <div className="pt-2 border-t border-rose-100">
                  <span className="text-gray-400 text-xs block font-medium">Treatments Reserved:</span>
                  <span className="font-semibold text-gray-800 text-xs">{confirmedAppointment.serviceNames.join(' + ')}</span>
                </div>

                <div className="pt-2 flex justify-between items-center text-xs">
                  <span className="text-gray-500 font-medium">Location: 39 Slade Ln, Manchester</span>
                  <span className="font-serif text-lg font-bold text-rose-900">Total: £{confirmedAppointment.totalPrice}</span>
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                <button
                  onClick={onClose}
                  className="w-full sm:w-auto px-6 py-3 bg-rose-800 text-white font-semibold rounded-xl hover:bg-rose-900 transition-colors text-sm shadow-xs"
                >
                  Done & Return to Site
                </button>
              </div>

            </div>
          )}

        </div>

      </div>
    </div>
  );
};
