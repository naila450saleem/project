import { Vehicle } from '../types/booking';

export const vehicles: Vehicle[] = [
  {
    id: '1',
    name: 'Executive Sedan',
    type: 'Sedan',
    passengerCapacity: 3,
    luggageCapacity: 3,
    basePrice: 75.00,
    imageUrl: 'https://images.pexels.com/photos/170811/pexels-photo-170811.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Luxury sedan perfect for business travel'
  },
  {
    id: '2',
    name: 'Premium SUV',
    type: 'SUV',
    passengerCapacity: 6,
    luggageCapacity: 6,
    basePrice: 125.00,
    imageUrl: 'https://images.pexels.com/photos/116675/pexels-photo-116675.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Spacious SUV for families or groups'
  },
  {
    id: '3',
    name: 'Stretch Limousine',
    type: 'Limousine',
    passengerCapacity: 8,
    luggageCapacity: 4,
    basePrice: 200.00,
    imageUrl: 'https://images.pexels.com/photos/2526127/pexels-photo-2526127.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Elegant limousine for special occasions'
  },
  {
    id: '4',
    name: 'Executive Sprinter',
    type: 'Van',
    passengerCapacity: 12,
    luggageCapacity: 12,
    basePrice: 250.00,
    imageUrl: 'https://images.pexels.com/photos/1719648/pexels-photo-1719648.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Large van for group transportation'
  },
  {
    id: '5',
    name: 'Luxury Coach',
    type: 'Bus',
    passengerCapacity: 24,
    luggageCapacity: 20,
    basePrice: 400.00,
    imageUrl: 'https://images.pexels.com/photos/1484712/pexels-photo-1484712.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Full-size coach for large groups'
  }
];
