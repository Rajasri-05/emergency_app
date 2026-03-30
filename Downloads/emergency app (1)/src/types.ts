export type EmergencyCategory = 'Plumbing' | 'Electrical' | 'Gas' | 'Handyman' | 'Locksmith' | 'HVAC' | 'Other';

export interface Helper {
  id: string;
  name: string;
  role: string;
  location: string;
  phone: string;
  rating: number;
  distance: number;
  verified: boolean;
  status: 'Available' | 'Busy' | 'Offline';
  image?: string;
  bio?: string;
  experience?: string;
  skills?: string[];
  completedJobs?: number;
}

export interface EmergencyRequest {
  id: string;
  userId: string;
  userName?: string; // For worker view
  workerId?: string;
  type: EmergencyCategory;
  description: string;
  location: string;
  status: 'Pending' | 'Accepted' | 'In Progress' | 'Completed' | 'Paid' | 'Rejected';
  timestamp: Date;
  priority: 'Low' | 'Medium' | 'High';
  timeDuration: string;
  targetWorkerId?: string;
  media?: string[];
  distance?: number; // Calculated distance for worker
  otp?: string;
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  timestamp: Date;
  read: boolean;
  type: 'info' | 'success' | 'warning' | 'error';
  link?: string;
}

export interface Message {
  id: string;
  senderId: string;
  receiverId: string;
  text: string;
  timestamp: Date;
  requestId?: string;
  read: boolean;
}

export type UserRole = 'User' | 'Worker' | 'Admin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  phone?: string;
  password?: string;
  isApproved?: boolean; // For workers
  serviceType?: EmergencyCategory;
  status?: 'Available' | 'Busy' | 'Offline';
  rating?: number;
  location?: string;
  image?: string;
  idProof?: string;
  bio?: string;
  experience?: string;
  skills?: string[];
  earnings?: {
    daily: number;
    weekly: number;
    total: number;
  };
  settings?: {
    notifications: {
      emergencyAlerts: boolean;
      promotions: boolean;
      appUpdates: boolean;
    };
    privacy: {
      twoFactorAuth: boolean;
    };
    language: string;
    paymentMethods: {
      id: string;
      last4: string;
      expiry: string;
      isPrimary: boolean;
    }[];
  };
}
