export type RecommendedDriver = {
  id: string;
  name: string;
  avatar?: string;
  distance: string;
  eta: string;
  orders: number;
  topMatch?: boolean;
  status?: 'online' | 'idle';
};

export type AssignOrderData = {
  restaurant: string;
  orderId: string;
  amount: string;
  pickup: string;
  dropoff: string;
  prepTime: string;
  readyIn: string;
  recommendedDrivers: RecommendedDriver[];
};

export type DeliveryStatus = 'pickup' | 'on_way' | 'delivered' | 'delayed';

export type ActiveDelivery = {
  id: string;
  restaurant: string;
  orderId: string;
  eta: string;
  timeRemaining?: string;
  driverName: string;
  driverAvatar: string;
  area: string;
  status: DeliveryStatus;
  progressStage: 'pickup' | 'on_route' | 'waiting' | 'delivered';
  progressLabels: [string, string, string];
  delayText?: string;
};

export type IssuePriority = 'high' | 'restaurant_delay';

export type IssueItem = {
  id: string;
  priority: IssuePriority;
  priorityLabel: string;
  timeAgo: string;
  title: string;
  subtitle: string;
  showReassign?: boolean;
};

export type ShiftStatus = 'checked_in' | 'on_break' | 'late' | 'offline';

export type ShiftDriver = {
  id: string;
  name: string;
  avatar: string;
  status: ShiftStatus;
  statusText: string;
  actions: {
    primary?: { label: string; variant: 'primary' | 'outline' | 'success' | 'danger' | 'muted' };
    secondary?: { label: string; variant: 'primary' | 'outline' | 'success' | 'danger' | 'muted' };
  };
};

export const assignOrderData: AssignOrderData = {
  restaurant: 'The Grill',
  orderId: '#8492',
  amount: '4,000 IQD',
  pickup: 'Bakhtyari',
  dropoff: 'Ashty Street',
  prepTime: '15 min',
  readyIn: '5m',
  recommendedDrivers: [
    {
      id: '1',
      name: 'Amed K.',
      avatar: 'https://i.pravatar.cc/150?img=11',
      distance: '1.2 km away',
      eta: '3 min',
      orders: 2,
      topMatch: true,
      status: 'online',
    },
    {
      id: '2',
      name: 'Dara M.',
      distance: '2.5 km away',
      eta: '6 min',
      orders: 1,
      status: 'online',
    },
    {
      id: '3',
      name: 'Hasan J.',
      avatar: 'https://i.pravatar.cc/150?img=33',
      distance: '3.4 km away',
      eta: '8 min',
      orders: 0,
      status: 'idle',
    },
  ],
};

export const activeDeliveries: ActiveDelivery[] = [
  {
    id: '1',
    restaurant: 'Sushi ZEN',
    orderId: '#8920',
    eta: '19:45',
    timeRemaining: '12 MINS',
    driverName: 'Aram',
    driverAvatar: 'https://i.pravatar.cc/150?img=15',
    area: 'Chwarbax',
    status: 'on_way',
    progressStage: 'on_route',
    progressLabels: ['Picked Up', 'On Route', 'Delivering'],
  },
  {
    id: '2',
    restaurant: 'Burger Joint',
    orderId: '#8915',
    eta: '20:45',
    driverName: 'Aram',
    driverAvatar: 'https://i.pravatar.cc/150?img=15',
    area: 'Rzgari',
    status: 'delayed',
    progressStage: 'waiting',
    progressLabels: ['At Restaurant', 'Waiting', 'Delivering'],
    delayText: '+15m Delay',
  },
];

export const issueItems: IssueItem[] = [
  {
    id: '1',
    priority: 'high',
    priorityLabel: 'High Priority',
    timeAgo: 'Just now',
    title: 'Vehicle Issue',
    subtitle: 'Alex Chen - Order #8829',
    showReassign: true,
  },
  {
    id: '2',
    priority: 'restaurant_delay',
    priorityLabel: 'Restaurant delay',
    timeAgo: '12 min ago',
    title: 'Delayed Pickup',
    subtitle: 'Sarah Jenkins - Order #8814',
    showReassign: false,
  },
];

export const shiftStats = {
  checkedIn: 15,
  onBreak: 2,
  late: 1,
  offline: 5,
};

export const shiftDrivers: ShiftDriver[] = [
  {
    id: '1',
    name: 'Karwan Aziz',
    avatar: 'https://i.pravatar.cc/150?img=12',
    status: 'checked_in',
    statusText: 'Checked In • 08:30 AM',
    actions: {
      primary: { label: 'Send Reminder', variant: 'outline' },
    },
  },
  {
    id: '2',
    name: 'Sarah Jenkins',
    avatar: 'https://i.pravatar.cc/150?img=47',
    status: 'on_break',
    statusText: 'On Break • 11:15 AM',
    actions: {
      primary: { label: 'End Break', variant: 'outline' },
      secondary: { label: 'Approve Break', variant: 'primary' },
    },
  },
  {
    id: '3',
    name: 'Michael Chen',
    avatar: 'https://i.pravatar.cc/150?img=33',
    status: 'late',
    statusText: 'Late • 09:00 AM (Expected)',
    actions: {
      primary: { label: 'Mark Offline', variant: 'muted' },
      secondary: { label: 'Send Reminder', variant: 'danger' },
    },
  },
];
