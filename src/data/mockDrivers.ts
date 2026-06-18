import { DriverData } from '../components';

export const topDrivers: DriverData[] = [
  {
    id: '1',
    name: 'Ali Hasan',
    avatar: 'https://i.pravatar.cc/150?img=11',
    status: 'available',
    rating: 4.9,
    orders: 18,
    rank: 1,
  },
  {
    id: '2',
    name: 'Sara Hassan',
    avatar: 'https://i.pravatar.cc/150?img=47',
    status: 'busy',
    rating: 4.8,
    orders: 16,
    rank: 2,
  },
  {
    id: '3',
    name: 'Omar Khalid',
    avatar: 'https://i.pravatar.cc/150?img=33',
    status: 'available',
    rating: 4.7,
    orders: 14,
    rank: 3,
  },
];

export const teamDrivers: DriverData[] = [
  {
    id: '1',
    name: 'Ahmed Ali',
    avatar: 'https://i.pravatar.cc/150?img=11',
    status: 'available',
    rating: 4.9,
    location: 'Sarchaqam',
    earnings: '12,000 IQD',
  },
  {
    id: '2',
    name: 'Aram Hassan',
    avatar: 'https://i.pravatar.cc/150?img=15',
    status: 'on_delivery',
    rating: 4.8,
    location: 'Bakhtyari',
    earnings: '9,500 IQD',
  },
  {
    id: '3',
    name: 'Omar Khalid',
    avatar: 'https://i.pravatar.cc/150?img=33',
    status: 'available',
    rating: 4.7,
    location: 'Zayouna District',
    earnings: '11,200 IQD',
  },
  {
    id: '4',
    name: 'Layla Noor',
    avatar: 'https://i.pravatar.cc/150?img=47',
    status: 'offline',
    rating: 4.6,
    location: 'Adhamiya',
    earnings: '0 IQD',
  },
  {
    id: '5',
    name: 'Alex Chen',
    avatar: 'https://i.pravatar.cc/150?img=52',
    status: 'busy',
    rating: 4.5,
    location: 'Rusafa',
    earnings: '8,800 IQD',
  },
];

export const availableDriversForReassign = [
  {
    id: '2',
    name: 'Aram kamil',
    distance: '2 mins away',
    avatar: 'https://i.pravatar.cc/150?img=15',
  },
  {
    id: '7',
    name: 'Rzgar',
    distance: '5 mins away',
  },
  {
    id: '8',
    name: 'didar',
    distance: '8 mins away',
    avatar: 'https://i.pravatar.cc/150?img=12',
  },
];
