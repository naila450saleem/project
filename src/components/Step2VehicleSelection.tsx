import { Users, Briefcase, Check } from 'lucide-react';
import { BookingData, Vehicle } from '../types/booking';
import { vehicles } from '../data/vehicles';

interface Step2VehicleSelectionProps {
  bookingData: BookingData;
  updateBookingData: (data: Partial<BookingData>) => void;
  onNext: () => void;
  onBack: () => void;
}

const Step2VehicleSelection = ({ bookingData, updateBookingData, onNext, onBack }: Step2VehicleSelectionProps) => {
  const handleVehicleSelect = (vehicle: Vehicle) => {
    updateBookingData({ selectedVehicle: vehicle });
  };

  const handleContinue = () => {
    if (bookingData.selectedVehicle) {
      onNext();
    }
  };

  const filteredVehicles = vehicles
    .filter(v =>
      v.passengerCapacity >= bookingData.passengers &&
      v.luggageCapacity >= bookingData.luggage
    )
    .sort((a, b) => a.basePrice - b.basePrice);

  return (
    <div className="space-y-6">
      <div className="bg-slate-50 p-4 rounded-lg">
        <h3 className="font-medium text-slate-800 mb-2">Your Requirements:</h3>
        <div className="flex flex-wrap gap-4 text-sm text-slate-600">
          <span><Users className="inline w-4 h-4 mr-1" />{bookingData.passengers} passengers</span>
          <span><Briefcase className="inline w-4 h-4 mr-1" />{bookingData.luggage} luggage</span>
        </div>
      </div>

      {filteredVehicles.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-slate-600 mb-4">No vehicles available for your requirements.</p>
          <button
            onClick={onBack}
            className="px-6 py-2 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-all"
          >
            Modify Requirements
          </button>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-6">
          {filteredVehicles.map((vehicle) => (
            <div
              key={vehicle.id}
              onClick={() => handleVehicleSelect(vehicle)}
              className={`relative border-2 rounded-xl overflow-hidden cursor-pointer transition-all hover:shadow-xl ${
                bookingData.selectedVehicle?.id === vehicle.id
                  ? 'border-slate-800 shadow-lg'
                  : 'border-slate-200 hover:border-slate-400'
              }`}
            >
              {bookingData.selectedVehicle?.id === vehicle.id && (
                <div className="absolute top-4 right-4 w-8 h-8 bg-slate-800 rounded-full flex items-center justify-center z-10">
                  <Check className="w-5 h-5 text-white" />
                </div>
              )}

              <div className="aspect-video overflow-hidden bg-slate-100">
                <img
                  src={vehicle.imageUrl}
                  alt={vehicle.name}
                  className="w-full h-full object-cover transition-transform hover:scale-105"
                />
              </div>

              <div className="p-4">
                <h3 className="text-xl font-bold text-slate-800 mb-1">{vehicle.name}</h3>
                <p className="text-sm text-slate-600 mb-3">{vehicle.description}</p>

                <div className="flex items-center justify-between text-sm text-slate-600 mb-3">
                  <span className="flex items-center">
                    <Users className="w-4 h-4 mr-1" />
                    Up to {vehicle.passengerCapacity}
                  </span>
                  <span className="flex items-center">
                    <Briefcase className="w-4 h-4 mr-1" />
                    Up to {vehicle.luggageCapacity}
                  </span>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-slate-200">
                  <span className="text-2xl font-bold text-slate-800">
                    ${vehicle.basePrice.toFixed(2)}
                  </span>
                  <span className="text-sm text-slate-500">Base fare</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="flex justify-between pt-4">
        <button
          onClick={onBack}
          className="px-8 py-3 border border-slate-300 text-slate-700 font-medium rounded-lg hover:bg-slate-50 transition-all"
        >
          Back
        </button>
        <button
          onClick={handleContinue}
          disabled={!bookingData.selectedVehicle}
          className="px-8 py-3 bg-slate-800 text-white font-medium rounded-lg hover:bg-slate-700 transition-all shadow-lg hover:shadow-xl disabled:bg-slate-400 disabled:cursor-not-allowed"
        >
          Continue to Details
        </button>
      </div>
    </div>
  );
};

export default Step2VehicleSelection;
