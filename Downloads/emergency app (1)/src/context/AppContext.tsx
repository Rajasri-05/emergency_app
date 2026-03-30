import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { EmergencyRequest, User, Helper, Notification, Message } from '../types';

interface AppContextType {
  requests: EmergencyRequest[];
  addRequest: (request: Omit<EmergencyRequest, 'id' | 'status' | 'timestamp'>) => void;
  updateRequestStatus: (requestId: string, status: EmergencyRequest['status']) => void;
  user: User | null;
  setUser: (user: User | null) => void;
  logout: () => void;
  mockHelpers: Helper[];
  updateWorkerStatus: (status: 'Available' | 'Busy' | 'Offline') => void;
  acceptRequest: (requestId: string) => void;
  rejectRequest: (requestId: string) => void;
  startJob: (requestId: string) => void;
  completeJob: (requestId: string) => void;
  verifyOtpAndCompleteJob: (requestId: string, enteredOtp: string) => { success: boolean; message: string };
  payRequest: (requestId: string) => void;
  updateWorkerProfile: (data: Partial<User>) => void;
  notifications: Notification[];
  addNotification: (notification: Omit<Notification, 'id' | 'timestamp' | 'read'>) => void;
  markNotificationAsRead: (notificationId: string) => void;
  clearNotifications: () => void;
  // Admin functions
  allUsers: User[];
  deleteUser: (userId: string) => void;
  toggleUserApproval: (userId: string, approved: boolean) => void;
  deleteRequest: (requestId: string) => void;
  // System Settings
  systemSettings: {
    maintenanceMode: boolean;
    autoApproval: boolean;
  };
  updateSystemSetting: (key: string, value: boolean) => void;
  serviceCategories: string[];
  addCategory: (category: string) => void;
  removeCategory: (category: string) => void;
  updateUserSettings: (settings: Partial<User['settings']>) => void;
  updateProfile: (data: Partial<User>) => void;
  messages: Message[];
  sendMessage: (receiverId: string, text: string, requestId?: string) => void;
  markMessagesAsRead: (senderId: string) => void;
}

const INITIAL_USERS: User[] = [
  { id: 'admin-1', name: 'Admin Hub', email: 'admin@gmail.com', role: 'Admin', password: '1234' },
  { id: 'user-1', name: 'Sri Kumar', email: 'sri@gmail.com', role: 'User', phone: '1234567890' },
  { id: '1', name: 'John Doe', email: 'john@doe.com', role: 'Worker', serviceType: 'Plumbing', isApproved: true, phone: '123-456-7890', rating: 4.8 },
  { id: '2', name: 'Jane Smith', email: 'jane@smith.com', role: 'Worker', serviceType: 'Electrical', isApproved: true, phone: '987-654-3210', rating: 4.9 },
  { id: '3', name: 'Mike Ross', email: 'mike@ross.com', role: 'Worker', serviceType: 'Gas', isApproved: true, phone: '555-0199', rating: 4.7 },
  { id: '4', name: 'Sarah Connor', email: 'sarah@connor.com', role: 'Worker', serviceType: 'Handyman', isApproved: false, phone: '555-0123', rating: 4.6 },
  { id: '5', name: 'Ravi Kumar', email: 'ravi@kumar.com', role: 'Worker', serviceType: 'Plumbing', isApproved: true, phone: '555-0100', rating: 4.5 },
];

const AppContext = createContext<AppContextType | undefined>(undefined);

const INITIAL_HELPERS: Helper[] = [
  { 
    id: '1', 
    name: 'John Doe', 
    role: 'Plumber', 
    location: 'Downtown', 
    phone: '123-456-7890', 
    rating: 4.8, 
    distance: 1.2, 
    verified: true, 
    status: 'Available', 
    image: 'https://picsum.photos/seed/helper1/100/100',
    bio: 'Expert plumber with over 10 years of experience in residential and commercial repairs. Specializing in leak detection and pipe replacement.',
    experience: '10+ Years',
    skills: ['Leak Detection', 'Pipe Fitting', 'Water Heater Repair'],
    completedJobs: 450
  },
  { 
    id: '2', 
    name: 'Jane Smith', 
    role: 'Electrician', 
    location: 'Uptown', 
    phone: '987-654-3210', 
    rating: 4.9, 
    distance: 2.5, 
    verified: true, 
    status: 'Busy', 
    image: 'https://picsum.photos/seed/helper2/100/100',
    bio: 'Licensed electrician focused on safety and efficiency. Expert in circuit troubleshooting, wiring, and smart home installations.',
    experience: '8 Years',
    skills: ['Circuit Repair', 'Wiring', 'Smart Home Setup'],
    completedJobs: 320
  },
  { 
    id: '3', 
    name: 'Mike Ross', 
    role: 'Gas Specialist', 
    location: 'Midtown', 
    phone: '555-0199', 
    rating: 4.7, 
    distance: 0.8, 
    verified: true, 
    status: 'Available', 
    image: 'https://picsum.photos/seed/helper3/100/100',
    bio: 'Certified gas safety specialist. Providing reliable gas leak detection, stove repair, and pipeline maintenance services.',
    experience: '12 Years',
    skills: ['Leak Detection', 'Stove Repair', 'Pipeline Maintenance'],
    completedJobs: 580
  },
  { 
    id: '4', 
    name: 'Sarah Connor', 
    role: 'General Handyman', 
    location: 'Westside', 
    phone: '555-0123', 
    rating: 4.6, 
    distance: 3.1, 
    verified: false, 
    status: 'Offline', 
    image: 'https://picsum.photos/seed/helper4/100/100',
    bio: 'Versatile handyman for all your home repair needs. From furniture assembly to minor painting and repairs.',
    experience: '5 Years',
    skills: ['Furniture Assembly', 'Painting', 'Minor Repairs'],
    completedJobs: 210
  },
  { 
    id: '5', 
    name: 'Ravi Kumar', 
    role: 'Plumber', 
    location: 'Southside', 
    phone: '555-0100', 
    rating: 4.5, 
    distance: 1.2, 
    verified: true, 
    status: 'Available', 
    image: 'https://picsum.photos/seed/helper5/100/100',
    bio: 'Reliable plumber specializing in emergency repairs and drain cleaning. Fast response and quality workmanship.',
    experience: '7 Years',
    skills: ['Drain Cleaning', 'Emergency Repairs', 'Fixture Installation'],
    completedJobs: 380
  },
  { 
    id: '6', 
    name: 'David Wilson', 
    role: 'Locksmith', 
    location: 'Eastside', 
    phone: '555-0155', 
    rating: 4.9, 
    distance: 1.5, 
    verified: true, 
    status: 'Available', 
    image: 'https://picsum.photos/seed/helper6/100/100',
    bio: 'Professional locksmith for all your security needs. Specializing in emergency lockouts and key duplication.',
    experience: '15 Years',
    skills: ['Emergency Lockout', 'Key Duplication', 'Security Systems'],
    completedJobs: 720
  },
  { 
    id: '7', 
    name: 'Emma Thompson', 
    role: 'HVAC Technician', 
    location: 'Northside', 
    phone: '555-0177', 
    rating: 4.8, 
    distance: 2.2, 
    verified: true, 
    status: 'Available', 
    image: 'https://picsum.photos/seed/helper7/100/100',
    bio: 'Expert HVAC technician for heating and cooling systems. Fast diagnostics and reliable repairs.',
    experience: '9 Years',
    skills: ['AC Repair', 'Heating Systems', 'Ventilation'],
    completedJobs: 410
  },
];

export function AppProvider({ children }: { children: ReactNode }) {
  const [requests, setRequests] = useState<EmergencyRequest[]>(() => {
    const stored = localStorage.getItem('hub_requests');
    if (!stored) {
      // Add some dummy requests for workers to see initially
      return [
        {
          id: '101',
          userId: 'user1',
          userName: 'Sri',
          type: 'Plumbing',
          description: 'Water leakage in kitchen',
          location: '123 Main St, Safety City',
          status: 'Pending',
          timestamp: new Date(),
          priority: 'High',
          timeDuration: '1 hour',
          distance: 1.2
        },
        {
          id: '102',
          userId: 'user2',
          userName: 'John',
          type: 'Electrical',
          description: 'Short circuit in living room',
          location: '456 Oak Ave, Safety City',
          status: 'Pending',
          timestamp: new Date(),
          priority: 'Medium',
          timeDuration: '30 minutes',
          distance: 2.5
        }
      ];
    }
    return JSON.parse(stored).map((r: any) => ({ ...r, timestamp: new Date(r.timestamp) }));
  });

  const [user, setUserState] = useState<User | null>(() => {
    const storedUser = localStorage.getItem('hub_current_user');
    return storedUser ? JSON.parse(storedUser) : null;
  });

  const [notifications, setNotifications] = useState<Notification[]>(() => {
    const stored = localStorage.getItem('hub_notifications');
    if (!stored) {
      return [
        {
          id: 'init1',
          userId: 'user1',
          title: 'Welcome!',
          message: 'Welcome to Smart Emergency Hub. We are here to help you 24/7.',
          timestamp: new Date(),
          read: false,
          type: 'info'
        }
      ];
    }
    return JSON.parse(stored).map((n: any) => ({ ...n, timestamp: new Date(n.timestamp) }));
  });

  const [messages, setMessages] = useState<Message[]>(() => {
    const stored = localStorage.getItem('hub_messages');
    return stored ? JSON.parse(stored).map((m: any) => ({ ...m, timestamp: new Date(m.timestamp) })) : [];
  });

  useEffect(() => {
    localStorage.setItem('hub_requests', JSON.stringify(requests));
  }, [requests]);

  useEffect(() => {
    localStorage.setItem('hub_notifications', JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem('hub_messages', JSON.stringify(messages));
  }, [messages]);

  const [helpers, setHelpers] = useState<Helper[]>(() => {
    const stored = localStorage.getItem('hub_helpers');
    return stored ? JSON.parse(stored) : INITIAL_HELPERS;
  });

  const [allUsers, setAllUsers] = useState<User[]>(() => {
    const stored = localStorage.getItem('hub_users');
    let users = stored ? JSON.parse(stored) : INITIAL_USERS;
    
    // Ensure master admin is always correct in the users list
    const adminIndex = users.findIndex((u: any) => u.role === 'Admin');
    if (adminIndex !== -1) {
      users[adminIndex] = { ...users[adminIndex], email: 'admin@gmail.com', password: '1234' };
    } else {
      users.push({ id: 'admin-1', name: 'Admin Hub', email: 'admin@gmail.com', role: 'Admin', password: '1234' });
    }
    return users;
  });

  const [systemSettings, setSystemSettings] = useState(() => {
    const stored = localStorage.getItem('hub_system_settings');
    return stored ? JSON.parse(stored) : {
      maintenanceMode: false,
      autoApproval: false
    };
  });

  const [serviceCategories, setServiceCategories] = useState<string[]>(() => {
    const stored = localStorage.getItem('hub_categories');
    return stored ? JSON.parse(stored) : ['Plumbing', 'Electrical', 'Gas', 'Handyman', 'Locksmith', 'HVAC'];
  });

  useEffect(() => {
    localStorage.setItem('hub_system_settings', JSON.stringify(systemSettings));
  }, [systemSettings]);

  useEffect(() => {
    localStorage.setItem('hub_categories', JSON.stringify(serviceCategories));
  }, [serviceCategories]);

  useEffect(() => {
    localStorage.setItem('hub_users', JSON.stringify(allUsers));
  }, [allUsers]);

  useEffect(() => {
    localStorage.setItem('hub_helpers', JSON.stringify(helpers));
  }, [helpers]);

  // Sync user state with global users list to reflect earnings updates from other "sessions"
  useEffect(() => {
    const syncUser = () => {
      if (user) {
        const storedUsers = JSON.parse(localStorage.getItem('hub_users') || '[]');
        const latestUser = storedUsers.find((u: any) => u.id === user.id);
        if (latestUser && JSON.stringify(latestUser.earnings) !== JSON.stringify(user.earnings)) {
          setUserState(latestUser);
          localStorage.setItem('hub_current_user', JSON.stringify(latestUser));
        }
      }
    };

    // Sync when requests change (likely a payment happened)
    syncUser();
    
    // Also sync on window focus
    window.addEventListener('focus', syncUser);
    return () => window.removeEventListener('focus', syncUser);
  }, [requests, user]);

  const setUser = (user: User | null) => {
    setUserState(user);
    if (user) {
      localStorage.setItem('hub_current_user', JSON.stringify(user));
      
      // If user is a worker, add/update them in the helpers list
      if (user.role === 'Worker') {
        setHelpers(prev => {
          const exists = prev.find(h => h.id === user.id);
          if (exists) {
            return prev.map(h => h.id === user.id ? { 
              ...h, 
              status: user.status || 'Available',
              name: user.name,
              role: user.serviceType || h.role,
              image: user.image || h.image
            } : h);
          } else {
            const newHelper: Helper = {
              id: user.id,
              name: user.name,
              role: user.serviceType || 'Helper',
              location: user.location || 'Nearby',
              phone: user.phone || '',
              rating: user.rating || 4.5,
              distance: 1.0,
              verified: user.isApproved || false,
              status: user.status || 'Available',
              image: user.image || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=fee2e2&color=b91c1c`,
              bio: user.bio || 'Professional service provider.',
              experience: user.experience || '1 Year',
              skills: user.skills || [],
              completedJobs: 0
            };
            return [...prev, newHelper];
          }
        });
      }
    } else {
      localStorage.setItem('hub_current_user', 'null');
    }
  };

  const addNotification = (notification: Omit<Notification, 'id' | 'timestamp' | 'read'>) => {
    const newNotification: Notification = {
      ...notification,
      id: Math.random().toString(36).substr(2, 9),
      timestamp: new Date(),
      read: false,
    };
    setNotifications((prev) => [newNotification, ...prev]);
  };

  const markNotificationAsRead = (notificationId: string) => {
    setNotifications((prev) => prev.map(n => n.id === notificationId ? { ...n, read: true } : n));
  };

  const clearNotifications = () => {
    if (user) {
      setNotifications((prev) => prev.filter(n => n.userId !== user.id));
    }
  };

  const addRequest = (request: Omit<EmergencyRequest, 'id' | 'status' | 'timestamp'>) => {
    if (!user) return;

    const newRequest: EmergencyRequest = {
      ...request,
      id: Math.random().toString(36).substr(2, 9),
      status: 'Pending',
      timestamp: new Date(),
      userId: user.id,
      userName: user.name,
      distance: 1.2, // Mock distance
      timeDuration: '15 mins' // Mock duration
    };
    setRequests((prev) => [newRequest, ...prev]);

    // Notify workers
    if (request.targetWorkerId) {
      // Notify only the specific worker
      addNotification({
        userId: request.targetWorkerId,
        title: 'Direct Emergency Request',
        message: `You have a direct ${request.type} request from ${user.name}.`,
        type: 'warning',
        link: '/incoming-requests'
      });
    } else {
      // Notify all Available workers of the same service type
      helpers.filter(h => h.role.toLowerCase() === request.type.toLowerCase() && h.status === 'Available').forEach(worker => {
        addNotification({
          userId: worker.id,
          title: 'New Emergency Request',
          message: `A new ${request.type} request is available near ${request.location}.`,
          type: 'warning',
          link: '/incoming-requests'
        });
      });
    }
  };

  const updateRequestStatus = (requestId: string, status: EmergencyRequest['status']) => {
    setRequests((prev) => prev.map(req => {
      if (req.id === requestId) {
        // Notify user about status change
        addNotification({
          userId: req.userId,
          title: 'Request Update',
          message: `Your ${req.type} request status has been updated to ${status}.`,
          type: status === 'Completed' ? 'success' : 'info',
          link: '/requests'
        });
        return { ...req, status };
      }
      return req;
    }));
  };

  const updateWorkerStatus = (status: 'Available' | 'Busy' | 'Offline') => {
    if (user && user.role === 'Worker') {
      const updatedUser = { ...user, status };
      setUser(updatedUser);
      
      // Also update in helpers list
      setHelpers(prev => prev.map(h => h.id === user.id ? { ...h, status } : h));
    }
  };

  const acceptRequest = (requestId: string) => {
    if (user && user.role === 'Worker') {
      setRequests((prev) => prev.map(req => {
        if (req.id === requestId) {
          // Generate a 4-digit OTP
          const otp = Math.floor(1000 + Math.random() * 9000).toString();
          
          // Notify user that worker accepted
          addNotification({
            userId: req.userId,
            title: 'Worker Found!',
            message: `${user.name} has accepted your ${req.type} request and is on the way. Your Service OTP is ${otp}.`,
            type: 'success',
            link: '/requests'
          });
          return { ...req, status: 'Accepted', workerId: user.id, otp };
        }
        return req;
      }));
      // Automatically set worker to Busy
      updateWorkerStatus('Busy');
    }
  };

  const rejectRequest = (requestId: string) => {
    setRequests((prev) => prev.map(req => 
      req.id === requestId ? { ...req, status: 'Rejected' } : req
    ));
  };

  const startJob = (requestId: string) => {
    updateRequestStatus(requestId, 'In Progress');
  };

  const completeJob = (requestId: string) => {
    setRequests((prev) => prev.map(req => {
      if (req.id === requestId) {
        // Notify user about completion
        addNotification({
          userId: req.userId,
          title: 'Job Completed',
          message: `The ${req.type} job has been marked as completed. Please proceed to payment.`,
          type: 'success',
          link: '/requests'
        });

        // Update worker status in helpers list to Available
        if (req.workerId) {
          setHelpers(hPrev => hPrev.map(h => h.id === req.workerId ? { ...h, status: 'Available' } : h));
          
          // If the current user is the worker, update their state too
          if (user && user.id === req.workerId) {
            setUser({ ...user, status: 'Available' });
          }
        }

        return { ...req, status: 'Completed' };
      }
      return req;
    }));
  };

  const verifyOtpAndCompleteJob = (requestId: string, enteredOtp: string) => {
    const request = requests.find(r => r.id === requestId);
    if (!request) return { success: false, message: 'Request not found' };
    
    if (request.otp === enteredOtp) {
      completeJob(requestId);
      return { success: true, message: 'Job completed successfully' };
    } else {
      return { success: false, message: 'Invalid OTP. Please check with the user.' };
    }
  };

  const payRequest = (requestId: string) => {
    setRequests((prev) => prev.map(req => {
      if (req.id === requestId && req.status === 'Completed') {
        const workerId = req.workerId;
        if (workerId) {
          const jobPrice = 50; // Flat price for demo
          
          // Update worker earnings in helpers list
          setHelpers(hPrev => hPrev.map(h => {
            if (h.id === workerId) {
              const currentEarnings = h.earnings || { daily: 0, weekly: 0, total: 0 };
              return {
                ...h,
                earnings: {
                  daily: (currentEarnings.daily || 0) + jobPrice,
                  weekly: (currentEarnings.weekly || 0) + jobPrice,
                  total: (currentEarnings.total || 0) + jobPrice
                }
              };
            }
            return h;
          }));

          // If the worker is the current user, update their state too
          if (user && user.id === workerId) {
            const currentEarnings = user.earnings || { daily: 0, weekly: 0, total: 0 };
            const updatedUser = {
              ...user,
              earnings: {
                daily: (currentEarnings.daily || 0) + jobPrice,
                weekly: (currentEarnings.weekly || 0) + jobPrice,
                total: (currentEarnings.total || 0) + jobPrice
              }
            };
            setUser(updatedUser);
          }

          // CRITICAL: Also update the worker in the global hub_users list for persistence across logins
          const storedUsers = JSON.parse(localStorage.getItem('hub_users') || '[]');
          const updatedUsers = storedUsers.map((u: any) => {
            if (u.id === workerId) {
              const currentEarnings = u.earnings || { daily: 0, weekly: 0, total: 0 };
              return {
                ...u,
                earnings: {
                  daily: (currentEarnings.daily || 0) + jobPrice,
                  weekly: (currentEarnings.weekly || 0) + jobPrice,
                  total: (currentEarnings.total || 0) + jobPrice
                }
              };
            }
            return u;
          });
          localStorage.setItem('hub_users', JSON.stringify(updatedUsers));

          addNotification({
            userId: workerId,
            title: 'Payment Received',
            message: `You've received $${jobPrice} for the job from ${user?.name || 'a user'}.`,
            type: 'success',
            link: '/earnings'
          });
        }
        
        // Notify user about successful payment
        if (user) {
          addNotification({
            userId: user.id,
            title: 'Payment Successful',
            message: `Your payment of $50 has been processed successfully.`,
            type: 'success',
            link: '/requests'
          });
        }

        return { ...req, status: 'Paid' };
      }
      return req;
    }));
  };

  const updateProfile = (data: Partial<User>) => {
    if (user) {
      const updatedUser = { ...user, ...data };
      setUser(updatedUser);
      setAllUsers(prev => prev.map(u => u.id === user.id ? updatedUser : u));
    }
  };

  const updateWorkerProfile = (data: Partial<User>) => {
    if (user && user.role === 'Worker') {
      updateProfile(data);
    }
  };

  const deleteUser = (userId: string) => {
    setAllUsers(prev => prev.filter(u => u.id !== userId));
    setHelpers(prev => prev.filter(h => h.id !== userId));
    if (user?.id === userId) logout();
  };

  const toggleUserApproval = (userId: string, approved: boolean) => {
    setAllUsers(prev => prev.map(u => u.id === userId ? { ...u, isApproved: approved } : u));
    
    // If it's a worker, update verified status in helpers list too
    setHelpers(prev => prev.map(h => h.id === userId ? { ...h, verified: approved } : h));
    
    // If the current user is the one being updated, update their state too
    if (user?.id === userId) {
      setUser({ ...user, isApproved: approved });
    }
  };

  const deleteRequest = (requestId: string) => {
    setRequests(prev => prev.filter(r => r.id !== requestId));
  };

  const updateSystemSetting = (key: string, value: boolean) => {
    setSystemSettings(prev => ({ ...prev, [key]: value }));
  };

  const addCategory = (category: string) => {
    if (!serviceCategories.includes(category)) {
      setServiceCategories(prev => [...prev, category]);
    }
  };

  const removeCategory = (category: string) => {
    setServiceCategories(prev => prev.filter(c => c !== category));
  };

  const updateUserSettings = (newSettings: Partial<User['settings']>) => {
    if (!user) return;
    const updatedUser = {
      ...user,
      settings: {
        ...user.settings,
        ...newSettings,
        notifications: {
          ...user.settings?.notifications,
          ...newSettings.notifications
        },
        privacy: {
          ...user.settings?.privacy,
          ...newSettings.privacy
        }
      }
    };
    setUser(updatedUser as User);
    setAllUsers(prev => prev.map(u => u.id === user.id ? updatedUser as User : u));
  };

  const logout = () => {
    setUser(null);
  };

  const sendMessage = (receiverId: string, text: string, requestId?: string) => {
    if (!user) return;
    const newMessage: Message = {
      id: Math.random().toString(36).substr(2, 9),
      senderId: user.id,
      receiverId,
      text,
      timestamp: new Date(),
      requestId,
      read: false
    };
    setMessages(prev => [...prev, newMessage]);

    // Also add a notification for the receiver
    addNotification({
      userId: receiverId,
      title: 'New Message',
      message: `You have a new message from ${user.name}: "${text.substring(0, 30)}${text.length > 30 ? '...' : ''}"`,
      type: 'info',
      link: `/chat/${user.id}`
    });
  };

  const markMessagesAsRead = (senderId: string) => {
    if (!user) return;
    setMessages(prev => prev.map(m => 
      (m.senderId === senderId && m.receiverId === user.id) ? { ...m, read: true } : m
    ));
  };

  return (
    <AppContext.Provider value={{ 
      requests, 
      addRequest, 
      updateRequestStatus, 
      user, 
      setUser, 
      logout, 
      mockHelpers: helpers,
      updateWorkerStatus,
      acceptRequest,
      rejectRequest,
      startJob,
      completeJob,
      verifyOtpAndCompleteJob,
      payRequest,
      updateWorkerProfile,
      notifications,
      addNotification,
      markNotificationAsRead,
      clearNotifications,
      allUsers,
      deleteUser,
      toggleUserApproval,
      deleteRequest,
      systemSettings,
      updateSystemSetting,
      serviceCategories,
      addCategory,
      removeCategory,
      updateUserSettings,
      updateProfile,
      messages,
      sendMessage,
      markMessagesAsRead
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
}
