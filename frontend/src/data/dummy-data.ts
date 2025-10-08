// Dummy data for the admin dashboard
// This file contains all mock data used across different pages

// User interface
export interface User {
  id: number;
  name: string;
  email: string;
  phone: string;
  gender: "Male" | "Female";
  status: "Active" | "Inactive";
  joinDate?: string;
  lastLogin?: string;
  role?: string;
}

// Users data
export const users: User[] = [
  {
    id: 1,
    name: "John Doe",
    email: "john.doe@example.com",
    phone: "+1 (555) 123-4567",
    gender: "Male",
    status: "Active",
    joinDate: "2024-01-15",
    lastLogin: "2024-12-20",
    role: "Admin"
  },
  {
    id: 2,
    name: "Jane Smith",
    email: "jane.smith@example.com",
    phone: "+1 (555) 234-5678",
    gender: "Female",
    status: "Active",
    joinDate: "2024-02-10",
    lastLogin: "2024-12-19",
    role: "User"
  },
  {
    id: 3,
    name: "Mike Johnson",
    email: "mike.johnson@example.com",
    phone: "+1 (555) 345-6789",
    gender: "Male",
    status: "Inactive",
    joinDate: "2024-03-05",
    lastLogin: "2024-12-10",
    role: "User"
  },
  {
    id: 4,
    name: "Sarah Wilson",
    email: "sarah.wilson@example.com",
    phone: "+1 (555) 456-7890",
    gender: "Female",
    status: "Active",
    joinDate: "2024-04-12",
    lastLogin: "2024-12-20",
    role: "Moderator"
  },
  {
    id: 5,
    name: "David Brown",
    email: "david.brown@example.com",
    phone: "+1 (555) 567-8901",
    gender: "Male",
    status: "Inactive",
    joinDate: "2024-05-20",
    lastLogin: "2024-12-05",
    role: "User"
  },
  {
    id: 6,
    name: "Emily Davis",
    email: "emily.davis@example.com",
    phone: "+1 (555) 678-9012",
    gender: "Female",
    status: "Active",
    joinDate: "2024-06-08",
    lastLogin: "2024-12-19",
    role: "User"
  },
  {
    id: 7,
    name: "Chris Miller",
    email: "chris.miller@example.com",
    phone: "+1 (555) 789-0123",
    gender: "Male",
    status: "Active",
    joinDate: "2024-07-15",
    lastLogin: "2024-12-20",
    role: "User"
  },
  {
    id: 8,
    name: "Lisa Garcia",
    email: "lisa.garcia@example.com",
    phone: "+1 (555) 890-1234",
    gender: "Female",
    status: "Inactive",
    joinDate: "2024-08-22",
    lastLogin: "2024-12-08",
    role: "User"
  },
  {
    id: 9,
    name: "Robert Taylor",
    email: "robert.taylor@example.com",
    phone: "+1 (555) 901-2345",
    gender: "Male",
    status: "Active",
    joinDate: "2024-09-30",
    lastLogin: "2024-12-18",
    role: "User"
  },
  {
    id: 10,
    name: "Amanda White",
    email: "amanda.white@example.com",
    phone: "+1 (555) 012-3456",
    gender: "Female",
    status: "Active",
    joinDate: "2024-10-14",
    lastLogin: "2024-12-20",
    role: "Moderator"
  },
  {
    id: 11,
    name: "James Anderson",
    email: "james.anderson@example.com",
    phone: "+1 (555) 123-4567",
    gender: "Male",
    status: "Active",
    joinDate: "2024-11-01",
    lastLogin: "2024-12-19",
    role: "User"
  },
  {
    id: 12,
    name: "Maria Rodriguez",
    email: "maria.rodriguez@example.com",
    phone: "+1 (555) 234-5678",
    gender: "Female",
    status: "Inactive",
    joinDate: "2024-11-15",
    lastLogin: "2024-12-12",
    role: "User"
  },
  {
    id: 13,
    name: "Kevin Lee",
    email: "kevin.lee@example.com",
    phone: "+1 (555) 345-6789",
    gender: "Male",
    status: "Active",
    joinDate: "2024-11-20",
    lastLogin: "2024-12-18",
    role: "User"
  },
  {
    id: 14,
    name: "Jennifer Martinez",
    email: "jennifer.martinez@example.com",
    phone: "+1 (555) 456-7890",
    gender: "Female",
    status: "Active",
    joinDate: "2024-11-25",
    lastLogin: "2024-12-20",
    role: "User"
  },
  {
    id: 15,
    name: "Thomas Clark",
    email: "thomas.clark@example.com",
    phone: "+1 (555) 567-8901",
    gender: "Male",
    status: "Inactive",
    joinDate: "2024-12-01",
    lastLogin: "2024-12-15",
    role: "User"
  },
  {
    id: 16,
    name: "Ashley Thompson",
    email: "ashley.thompson@example.com",
    phone: "+1 (555) 678-9012",
    gender: "Female",
    status: "Active",
    joinDate: "2024-12-05",
    lastLogin: "2024-12-19",
    role: "User"
  },
  {
    id: 17,
    name: "Daniel Walker",
    email: "daniel.walker@example.com",
    phone: "+1 (555) 789-0123",
    gender: "Male",
    status: "Active",
    joinDate: "2024-12-08",
    lastLogin: "2024-12-20",
    role: "User"
  },
  {
    id: 18,
    name: "Michelle Hall",
    email: "michelle.hall@example.com",
    phone: "+1 (555) 890-1234",
    gender: "Female",
    status: "Inactive",
    joinDate: "2024-12-10",
    lastLogin: "2024-12-16",
    role: "User"
  },
  {
    id: 19,
    name: "Ryan Young",
    email: "ryan.young@example.com",
    phone: "+1 (555) 901-2345",
    gender: "Male",
    status: "Active",
    joinDate: "2024-12-12",
    lastLogin: "2024-12-18",
    role: "User"
  },
  {
    id: 20,
    name: "Stephanie King",
    email: "stephanie.king@example.com",
    phone: "+1 (555) 012-3456",
    gender: "Female",
    status: "Active",
    joinDate: "2024-12-15",
    lastLogin: "2024-12-20",
    role: "Moderator"
  },
  {
    id: 21,
    name: "Brandon Wright",
    email: "brandon.wright@example.com",
    phone: "+1 (555) 123-4567",
    gender: "Male",
    status: "Inactive",
    joinDate: "2024-12-18",
    lastLogin: "2024-12-19",
    role: "User"
  },
  {
    id: 22,
    name: "Nicole Lopez",
    email: "nicole.lopez@example.com",
    phone: "+1 (555) 234-5678",
    gender: "Female",
    status: "Active",
    joinDate: "2024-12-20",
    lastLogin: "2024-12-20",
    role: "User"
  }
];

// Analytics data interface
export interface AnalyticsData {
  id: number;
  metric: string;
  value: number;
  change: number;
  period: string;
}

// Reports data interface
export interface Report {
  id: number;
  title: string;
  type: string;
  status: "Completed" | "In Progress" | "Failed";
  createdAt: string;
  size: string;
}

// Settings data interface
export interface Setting {
  id: number;
  category: string;
  name: string;
  value: string;
  description: string;
  lastModified: string;
}

// Dashboard stats interface
export interface DashboardStats {
  totalUsers: number;
  activeUsers: number;
  newUsers: number;
  revenue: number;
  orders: number;
  conversionRate: number;
}

// Export all data
export const dummyData = {
  users,
  // Future data exports will be added here
  // analytics: [],
  // reports: [],
  // settings: [],
  // dashboardStats: {}
};

// Helper functions
export const getUserById = (id: number): User | undefined => {
  return users.find(user => user.id === id);
};

export const getActiveUsers = (): User[] => {
  return users.filter(user => user.status === "Active");
};

export const getUsersByRole = (role: string): User[] => {
  return users.filter(user => user.role === role);
};
