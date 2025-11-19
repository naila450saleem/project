export interface BookingData {
  serviceType: string;
  pickupDate: string;
  pickupTime: string;
  pickupLocation: string;
  dropoffLocation: string;
  passengers: number;
  luggage: number;
  childSeats: number;
  accessibility: boolean;
  selectedVehicle?: Vehicle;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  flightNumber: string;
  specialRequests: string;
}

export interface Vehicle {
  id: string;
  name: string;
  type: string;
  passengerCapacity: number;
  luggageCapacity: number;
  basePrice: number;
  imageUrl: string;
  description: string;
}
