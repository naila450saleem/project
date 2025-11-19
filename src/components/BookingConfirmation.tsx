import { CheckCircle, Calendar, MapPin, User, Mail, Phone, Car } from 'lucide-react';
import { BookingData } from '../types/booking';

interface BookingConfirmationProps {
  bookingData: BookingData;
  onNewBooking: () => void;
}

const BookingConfirmation = ({ bookingData, onNewBooking }: BookingConfirmationProps) => {
  const bookingId = Math.random().toString(36).substring(2, 10).toUpperCase();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-8 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="bg-green-500 text-white p-8 text-center">
            <CheckCircle className="w-20 h-20 mx-auto mb-4" />
            <h1 className="text-3xl font-bold mb-2">Booking Confirmed!</h1>
            <p className="text-green-100">Your reservation has been successfully submitted</p>
            <div className="mt-4 bg-green-600 inline-block px-6 py-2 rounded-lg">
              <span className="text-sm font-medium">Booking Reference</span>
              <div className="text-2xl font-bold tracking-wider">{bookingId}</div>
            </div>
          </div>

          <div className="p-8">
            <div className="mb-8">
              <h2 className="text-xl font-bold text-slate-800 mb-4">Booking Details</h2>

              <div className="space-y-4">
                <div className="flex items-start">
                  <Calendar className="w-5 h-5 text-slate-600 mr-3 mt-1" />
                  <div>
                    <p className="font-medium text-slate-800">Date & Time</p>
                    <p className="text-slate-600">{bookingData.pickupDate} at {bookingData.pickupTime}</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <MapPin className="w-5 h-5 text-slate-600 mr-3 mt-1" />
                  <div>
                    <p className="font-medium text-slate-800">Pickup Location</p>
                    <p className="text-slate-600">{bookingData.pickupLocation}</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <MapPin className="w-5 h-5 text-slate-600 mr-3 mt-1" />
                  <div>
                    <p className="font-medium text-slate-800">Drop-off Location</p>
                    <p className="text-slate-600">{bookingData.dropoffLocation}</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <Car className="w-5 h-5 text-slate-600 mr-3 mt-1" />
                  <div>
                    <p className="font-medium text-slate-800">Vehicle</p>
                    <p className="text-slate-600">
                      {bookingData.selectedVehicle?.name} - ${bookingData.selectedVehicle?.basePrice.toFixed(2)}
                    </p>
                    <p className="text-sm text-slate-500">
                      {bookingData.passengers} passenger{bookingData.passengers !== 1 ? 's' : ''} • {bookingData.luggage} luggage
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t border-slate-200 pt-6 mb-8">
              <h2 className="text-xl font-bold text-slate-800 mb-4">Contact Information</h2>

              <div className="space-y-3">
                <div className="flex items-center">
                  <User className="w-5 h-5 text-slate-600 mr-3" />
                  <span className="text-slate-600">{bookingData.firstName} {bookingData.lastName}</span>
                </div>

                <div className="flex items-center">
                  <Mail className="w-5 h-5 text-slate-600 mr-3" />
                  <span className="text-slate-600">{bookingData.email}</span>
                </div>

                <div className="flex items-center">
                  <Phone className="w-5 h-5 text-slate-600 mr-3" />
                  <span className="text-slate-600">{bookingData.phone}</span>
                </div>
              </div>
            </div>

            <div className="bg-slate-50 rounded-lg p-6 mb-6">
              <h3 className="font-medium text-slate-800 mb-2">What's Next?</h3>
              <ul className="space-y-2 text-sm text-slate-600">
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">✓</span>
                  <span>A confirmation email has been sent to {bookingData.email}</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">✓</span>
                  <span>Our team will review your booking and contact you shortly</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">✓</span>
                  <span>You will receive your driver details 24 hours before pickup</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">✓</span>
                  <span>Save your booking reference: <strong>{bookingId}</strong></span>
                </li>
              </ul>
            </div>

            <div className="text-center">
              <button
                onClick={onNewBooking}
                className="px-8 py-3 bg-slate-800 text-white font-medium rounded-lg hover:bg-slate-700 transition-all shadow-lg hover:shadow-xl"
              >
                Make Another Booking
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingConfirmation;
