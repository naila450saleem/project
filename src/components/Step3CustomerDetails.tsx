import { User, Mail, Phone, Plane, MessageSquare } from 'lucide-react';
import { BookingData } from '../types/booking';
import { useState } from 'react';

interface Step3CustomerDetailsProps {
  bookingData: BookingData;
  updateBookingData: (data: Partial<BookingData>) => void;
  onBack: () => void;
  onSubmit: () => void;
}

const Step3CustomerDetails = ({ bookingData, updateBookingData, onBack, onSubmit }: Step3CustomerDetailsProps) => {
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateEmail = (email: string) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  const validatePhone = (phone: string) => {
    const re = /^[\d\s\-\+\(\)]+$/;
    return re.test(phone) && phone.replace(/\D/g, '').length >= 10;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};

    if (!bookingData.firstName.trim()) {
      newErrors.firstName = 'First name is required';
    }
    if (!bookingData.lastName.trim()) {
      newErrors.lastName = 'Last name is required';
    }
    if (!validateEmail(bookingData.email)) {
      newErrors.email = 'Valid email is required';
    }
    if (!validatePhone(bookingData.phone)) {
      newErrors.phone = 'Valid phone number is required (min 10 digits)';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    onSubmit();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="bg-slate-50 p-4 rounded-lg mb-6">
        <h3 className="font-medium text-slate-800 mb-2">Booking Summary</h3>
        <div className="space-y-1 text-sm text-slate-600">
          <p><strong>Service:</strong> {bookingData.serviceType}</p>
          <p><strong>Date:</strong> {bookingData.pickupDate} at {bookingData.pickupTime}</p>
          <p><strong>From:</strong> {bookingData.pickupLocation}</p>
          <p><strong>To:</strong> {bookingData.dropoffLocation}</p>
          <p><strong>Vehicle:</strong> {bookingData.selectedVehicle?.name} - ${bookingData.selectedVehicle?.basePrice.toFixed(2)}</p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            <User className="inline w-4 h-4 mr-1" />
            First Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={bookingData.firstName}
            onChange={(e) => updateBookingData({ firstName: e.target.value })}
            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-slate-800 focus:border-transparent transition-all ${
              errors.firstName ? 'border-red-500' : 'border-slate-300'
            }`}
            required
          />
          {errors.firstName && <p className="text-red-500 text-sm mt-1">{errors.firstName}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            <User className="inline w-4 h-4 mr-1" />
            Last Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={bookingData.lastName}
            onChange={(e) => updateBookingData({ lastName: e.target.value })}
            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-slate-800 focus:border-transparent transition-all ${
              errors.lastName ? 'border-red-500' : 'border-slate-300'
            }`}
            required
          />
          {errors.lastName && <p className="text-red-500 text-sm mt-1">{errors.lastName}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            <Mail className="inline w-4 h-4 mr-1" />
            Email Address <span className="text-red-500">*</span>
          </label>
          <input
            type="email"
            value={bookingData.email}
            onChange={(e) => updateBookingData({ email: e.target.value })}
            placeholder="your.email@example.com"
            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-slate-800 focus:border-transparent transition-all ${
              errors.email ? 'border-red-500' : 'border-slate-300'
            }`}
            required
          />
          {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            <Phone className="inline w-4 h-4 mr-1" />
            Phone Number <span className="text-red-500">*</span>
          </label>
          <input
            type="tel"
            value={bookingData.phone}
            onChange={(e) => updateBookingData({ phone: e.target.value })}
            placeholder="+1 (555) 123-4567"
            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-slate-800 focus:border-transparent transition-all ${
              errors.phone ? 'border-red-500' : 'border-slate-300'
            }`}
            required
          />
          {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
        </div>
      </div>

      {(bookingData.serviceType === 'Arrival' || bookingData.serviceType === 'Departure') && (
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            <Plane className="inline w-4 h-4 mr-1" />
            Flight Number {bookingData.serviceType === 'Arrival' && <span className="text-slate-500">(Optional)</span>}
          </label>
          <input
            type="text"
            value={bookingData.flightNumber}
            onChange={(e) => updateBookingData({ flightNumber: e.target.value })}
            placeholder="e.g., UA1234"
            className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-800 focus:border-transparent transition-all"
          />
        </div>
      )}

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">
          <MessageSquare className="inline w-4 h-4 mr-1" />
          Special Requests <span className="text-slate-500">(Optional)</span>
        </label>
        <textarea
          value={bookingData.specialRequests}
          onChange={(e) => updateBookingData({ specialRequests: e.target.value })}
          placeholder="Any additional information or special requirements..."
          rows={4}
          className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-800 focus:border-transparent transition-all resize-none"
        />
      </div>

      <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
        <p className="text-sm text-amber-800">
          <strong>Note:</strong> By submitting this booking, you agree to our terms and conditions. A confirmation email will be sent to your provided email address.
        </p>
      </div>

      <div className="flex justify-between pt-4">
        <button
          type="button"
          onClick={onBack}
          className="px-8 py-3 border border-slate-300 text-slate-700 font-medium rounded-lg hover:bg-slate-50 transition-all"
        >
          Back
        </button>
        <button
          type="submit"
          className="px-8 py-3 bg-slate-800 text-white font-medium rounded-lg hover:bg-slate-700 transition-all shadow-lg hover:shadow-xl"
        >
          Complete Booking
        </button>
      </div>
    </form>
  );
};

export default Step3CustomerDetails;
