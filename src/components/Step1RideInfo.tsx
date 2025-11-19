import { Calendar, Clock, MapPin, Users, Briefcase, Baby, Accessibility } from 'lucide-react';
import { BookingData } from '../types/booking';

interface Step1RideInfoProps {
  bookingData: BookingData;
  updateBookingData: (data: Partial<BookingData>) => void;
  onNext: () => void;
}

const Step1RideInfo = ({ bookingData, updateBookingData, onNext }: Step1RideInfoProps) => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onNext();
  };

  const today = new Date().toISOString().split('T')[0];

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Service Type <span className="text-red-500">*</span>
          </label>
          <select
            value={bookingData.serviceType}
            onChange={(e) => updateBookingData({ serviceType: e.target.value })}
            className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-800 focus:border-transparent transition-all"
            required
          >
            <option value="Arrival">Airport Arrival</option>
            <option value="Departure">Airport Departure</option>
            <option value="Point-to-Point">Point-to-Point</option>
            <option value="Hourly">Hourly Charter</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            <Calendar className="inline w-4 h-4 mr-1" />
            Pick-Up Date <span className="text-red-500">*</span>
          </label>
          <input
            type="date"
            min={today}
            value={bookingData.pickupDate}
            onChange={(e) => updateBookingData({ pickupDate: e.target.value })}
            className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-800 focus:border-transparent transition-all"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            <Clock className="inline w-4 h-4 mr-1" />
            Pick-Up Time <span className="text-red-500">*</span>
          </label>
          <input
            type="time"
            value={bookingData.pickupTime}
            onChange={(e) => updateBookingData({ pickupTime: e.target.value })}
            className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-800 focus:border-transparent transition-all"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            <Users className="inline w-4 h-4 mr-1" />
            Number of Passengers <span className="text-red-500">*</span>
          </label>
          <input
            type="number"
            min="1"
            max="50"
            value={bookingData.passengers}
            onChange={(e) => updateBookingData({ passengers: parseInt(e.target.value) })}
            className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-800 focus:border-transparent transition-all"
            required
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">
          <MapPin className="inline w-4 h-4 mr-1" />
          Pick-Up Location <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          value={bookingData.pickupLocation}
          onChange={(e) => updateBookingData({ pickupLocation: e.target.value })}
          placeholder="Enter pick-up address or airport code (e.g., BWI, IAD, DCA)"
          className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-800 focus:border-transparent transition-all"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">
          <MapPin className="inline w-4 h-4 mr-1" />
          Drop-Off Location <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          value={bookingData.dropoffLocation}
          onChange={(e) => updateBookingData({ dropoffLocation: e.target.value })}
          placeholder="Enter drop-off address or airport code"
          className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-800 focus:border-transparent transition-all"
          required
        />
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            <Briefcase className="inline w-4 h-4 mr-1" />
            Luggage Count
          </label>
          <input
            type="number"
            min="0"
            max="20"
            value={bookingData.luggage}
            onChange={(e) => updateBookingData({ luggage: parseInt(e.target.value) })}
            className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-800 focus:border-transparent transition-all"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            <Baby className="inline w-4 h-4 mr-1" />
            Child Seats
          </label>
          <input
            type="number"
            min="0"
            max="4"
            value={bookingData.childSeats}
            onChange={(e) => updateBookingData({ childSeats: parseInt(e.target.value) })}
            className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-800 focus:border-transparent transition-all"
          />
        </div>

        <div className="flex items-end">
          <label className="flex items-center space-x-2 cursor-pointer">
            <input
              type="checkbox"
              checked={bookingData.accessibility}
              onChange={(e) => updateBookingData({ accessibility: e.target.checked })}
              className="w-5 h-5 text-slate-800 border-slate-300 rounded focus:ring-2 focus:ring-slate-800"
            />
            <span className="text-sm font-medium text-slate-700">
              <Accessibility className="inline w-4 h-4 mr-1" />
              Accessibility
            </span>
          </label>
        </div>
      </div>

      <div className="flex justify-end pt-4">
        <button
          type="submit"
          className="px-8 py-3 bg-slate-800 text-white font-medium rounded-lg hover:bg-slate-700 transition-all shadow-lg hover:shadow-xl"
        >
          Continue to Vehicle Selection
        </button>
      </div>
    </form>
  );
};

export default Step1RideInfo;
