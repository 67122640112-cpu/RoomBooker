
import { Room, Booking } from './types';

export const INITIAL_ROOMS: Room[] = [
  {
    id: '1',
    name: 'Glass Room',
    capacity: 4,
    features: ['TV', 'Wifi', 'AC'],
    imageUrl: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800',
    isAvailable: true
  },
  {
    id: '2',
    name: 'Focus 2',
    capacity: 2,
    features: ['Whiteboard', 'Dual Monitors'],
    imageUrl: 'https://images.unsplash.com/photo-1517502884422-41eaead166d4?auto=format&fit=crop&q=80&w=800',
    isAvailable: true
  },
  {
    id: '3',
    name: 'Main Hall',
    capacity: 20,
    features: ['Projector', 'Audio System', 'Stage'],
    imageUrl: 'https://images.unsplash.com/photo-1431540015161-0bf868a2d407?auto=format&fit=crop&q=80&w=800',
    isAvailable: false,
    statusText: 'Free at 15:00'
  },
  {
    id: '4',
    name: 'Conf A',
    capacity: 15,
    features: ['Video Conference', 'Smart Board', 'Coffee Station'],
    imageUrl: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&q=80&w=800',
    isAvailable: true
  },
  {
    id: '5',
    name: 'Conf B',
    capacity: 12,
    features: ['Large TV', 'Jabra Speaker', 'Glass Wall'],
    imageUrl: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&q=80&w=800',
    isAvailable: false,
    statusText: 'Occupied until 14:00'
  },
  {
    id: '6',
    name: 'Focus 1',
    capacity: 3,
    features: ['Privacy Pod', 'Ergonomic Chairs'],
    imageUrl: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&q=80&w=800',
    isAvailable: true
  }
];

export const INITIAL_BOOKINGS: Booking[] = [
  {
    id: 'b1',
    title: 'Product Sync',
    roomName: 'Conf A',
    startTime: '10:00',
    endTime: '12:00',
    date: 'Today',
    attendees: 5,
    color: 'primary',
    bookedBy: 'Sarah Jenkins'
  },
  {
    id: 'b2',
    title: 'HR Interview',
    roomName: 'Conf A',
    startTime: '14:00',
    endTime: '15:00',
    date: 'Today',
    attendees: 2,
    color: 'purple',
    bookedBy: 'David Chen'
  },
  {
    id: 'b3',
    title: 'Board Meeting',
    roomName: 'Conf B',
    startTime: '12:00',
    endTime: '15:00',
    date: 'Today',
    attendees: 12,
    color: 'orange',
    bookedBy: 'Alex Rivera'
  },
  {
    id: 'b4',
    title: 'Standup',
    roomName: 'Focus 1',
    startTime: '09:00',
    endTime: '10:00',
    date: 'Today',
    attendees: 3,
    color: 'green',
    bookedBy: 'Team Apollo'
  },
  {
    id: 'b5',
    title: 'Q3 Roadmap Review',
    roomName: 'Conf B',
    startTime: '15:30',
    endTime: '17:00',
    date: 'Today',
    attendees: 5,
    color: 'primary',
    bookedBy: 'Sarah Jenkins'
  },
  {
    id: 'b6',
    title: 'Design Huddle',
    roomName: 'Glass Room',
    startTime: '10:00',
    endTime: '11:00',
    date: 'Tomorrow',
    attendees: 2,
    color: 'primary',
    bookedBy: 'Elena Kostic'
  }
];

export const TIME_SLOTS = [
  '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00'
];

export const ROOM_SCHEDULE_NAMES = ['Conf A', 'Conf B', 'Focus 1', 'Glass Room', 'Focus 2', 'Main Hall'];
