
export interface UserProfile {
  name: string;
  position: string;
  avatar: string;
  department: string;
  joinedDate: string;
  emailNotifications: boolean;
  calendarSync: boolean;
}

export interface Room {
  id: string;
  name: string;
  capacity: number;
  features: string[];
  imageUrl: string;
  isAvailable: boolean;
  statusText?: string;
}

export interface Booking {
  id: string;
  title: string;
  roomName: string;
  startTime: string; // HH:mm
  endTime: string;   // HH:mm
  date: string;      // YYYY-MM-DD or 'Today', 'Tomorrow'
  attendees: number;
  color: 'primary' | 'purple' | 'orange' | 'green';
  bookedBy: string;
}

export interface Stats {
  totalBookings: number;
  availableRooms: number;
  occupiedNow: number;
  pendingApproval: number;
}
