import { useState } from 'react';
import { BookingData } from '../types/booking';
import Step1RideInfo from './Step1RideInfo';
import Step2VehicleSelection from './Step2VehicleSelection';
import Step3CustomerDetails from './Step3CustomerDetails';
import BookingConfirmation from './BookingConfirmation';

const BookingForm = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [bookingData, setBookingData] = useState<BookingData>({
    serviceType: 'Point-to-Point',
    pickupDate: '',
    pickupTime: '',
    pickupLocation: '',
    dropoffLocation: '',
    passengers: 1,
    luggage: 0,
    childSeats: 0,
    accessibility: false,
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    flightNumber: '',
    specialRequests: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const updateBookingData = (data: Partial<BookingData>) => {
    setBookingData(prev => ({ ...prev, ...data }));
  };

  const nextStep = () => {
    setCurrentStep(prev => Math.min(prev + 1, 3));
  };

  const prevStep = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
  };

  const handleSubmit = () => {
    setIsSubmitted(true);
  };

  const handleNewBooking = () => {
    setIsSubmitted(false);
    setCurrentStep(1);
    setBookingData({
      serviceType: 'Point-to-Point',
      pickupDate: '',
      pickupTime: '',
      pickupLocation: '',
      dropoffLocation: '',
      passengers: 1,
      luggage: 0,
      childSeats: 0,
      accessibility: false,
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      flightNumber: '',
      specialRequests: ''
    });
  };

  if (isSubmitted) {
    return <BookingConfirmation bookingData={bookingData} onNewBooking={handleNewBooking} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-8 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-slate-800 mb-2">Book Your Ride</h1>
          <p className="text-slate-600">Premium transportation at your service</p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="flex border-b border-slate-200">
            {[1, 2, 3].map((step) => (
              <div
                key={step}
                className={`flex-1 py-4 px-6 text-center transition-all ${
                  currentStep === step
                    ? 'bg-slate-800 text-white'
                    : currentStep > step
                    ? 'bg-slate-100 text-slate-800'
                    : 'bg-white text-slate-400'
                }`}
              >
                <div className="flex items-center justify-center">
                  <span className={`w-8 h-8 rounded-full flex items-center justify-center mr-2 ${
                    currentStep === step
                      ? 'bg-white text-slate-800'
                      : currentStep > step
                      ? 'bg-slate-800 text-white'
                      : 'bg-slate-200 text-slate-400'
                  }`}>
                    {step}
                  </span>
                  <span className="font-medium">
                    {step === 1 && 'Ride Details'}
                    {step === 2 && 'Select Vehicle'}
                    {step === 3 && 'Your Information'}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="p-6 md:p-8">
            {currentStep === 1 && (
              <Step1RideInfo
                bookingData={bookingData}
                updateBookingData={updateBookingData}
                onNext={nextStep}
              />
            )}
            {currentStep === 2 && (
              <Step2VehicleSelection
                bookingData={bookingData}
                updateBookingData={updateBookingData}
                onNext={nextStep}
                onBack={prevStep}
              />
            )}
            {currentStep === 3 && (
              <Step3CustomerDetails
                bookingData={bookingData}
                updateBookingData={updateBookingData}
                onBack={prevStep}
                onSubmit={handleSubmit}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingForm;
