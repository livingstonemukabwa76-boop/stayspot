// Enums for Roles based on the user's detailed list
export enum UserRole {
  SUPER_ADMIN = 'Super Admin',
  SYSTEM_ADMIN = 'System Admin',
  LANDLORD = 'Landlord',
  TENANT = 'Tenant',
  AGENT = 'Agent',
  PROPERTY_MANAGER = 'Property Manager',
  REGIONAL_MANAGER = 'Regional Manager',
  CORPORATE_HOUSING_MANAGER = 'Corporate Housing Manager',
  STUDENT_HOUSING_COORDINATOR = 'Student Housing Coordinator',
  COMMUNITY_MANAGER = 'Community Manager',
  LUXURY_PROPERTY_SPECIALIST = 'Luxury Property Specialist',
  LEASING_CONSULTANT = 'Leasing Consultant',
  MAINTENANCE_SUPERVISOR = 'Maintenance Supervisor',
  MAINTENANCE_STAFF = 'Maintenance Staff',
  FINANCIAL_OFFICER = 'Financial Officer',
  FINANCIAL_ANALYST = 'Financial Analyst',
  MARKETING_SPECIALIST = 'Marketing Specialist',
  LEGAL_ADVISOR = 'Legal Advisor',
  INSURANCE_COORDINATOR = 'Insurance Coordinator',
  RELOCATION_SPECIALIST = 'Relocation Specialist',
  INSPECTOR = 'Inspector',
  VENDOR = 'Vendor',
  BNB_HOST = 'BnB Host',
  DATA_ANALYST = 'Data Analyst',
  CUSTOMER_SUPPORT_AGENT = 'Customer Support Agent',
  GUEST = 'Guest'
}

export enum PropertyStatus {
  AVAILABLE = 'Available',
  OCCUPIED = 'Occupied',
  MAINTENANCE = 'Maintenance',
  PENDING = 'Pending',
  RESERVED = 'Reserved'
}

export enum PaymentStatus {
  PAID = 'Paid',
  PENDING = 'Pending',
  OVERDUE = 'Overdue',
  FAILED = 'Failed'
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatarUrl: string;
  phoneNumber?: string;
  location?: string;
  status: 'Active' | 'Inactive' | 'Suspended';
  // Added for privilege control
  privileges: string[]; 
  password?: string; // Optional in interface, used in mock DB
}

export interface Property {
  id: string;
  title: string;
  address: string;
  city: string; // e.g., Nairobi, Mombasa
  price: number;
  bedrooms: number;
  bathrooms: number;
  sqft: number;
  status: PropertyStatus;
  type: 'Apartment' | 'Villa' | 'Bungalow' | 'Office' | 'Studio' | 'Mansion';
  imageUrl: string;
  description: string;
  amenities: string[];
  ownerId: string;
  rating?: number;
}

export interface Lease {
  id: string;
  propertyId: string;
  tenantId: string;
  startDate: string;
  endDate: string;
  rentAmount: number;
  depositAmount: number;
  status: 'Active' | 'Pending' | 'Terminated' | 'Expiring Soon';
  agreementUrl?: string;
}

export interface Payment {
  id: string;
  leaseId: string;
  tenantId: string;
  amount: number;
  date: string;
  type: 'Rent' | 'Deposit' | 'Maintenance Fee' | 'Late Fee';
  status: PaymentStatus;
  referenceCode: string; // M-PESA Code or Bank Ref
}

export interface MaintenanceRequest {
  id: string;
  propertyId: string;
  requesterId: string;
  title: string;
  description: string;
  priority: 'Low' | 'Medium' | 'High' | 'Emergency';
  status: 'Open' | 'In Progress' | 'Resolved' | 'Scheduled';
  dateReported: string;
  assignedToId?: string;
}

export interface ChatMessage {
  id: string;
  senderId: string;
  text: string;
  timestamp: string;
  isSystem?: boolean;
  isRead?: boolean;
}

export interface ChatRoom {
  id: string;
  participants: User[];
  lastMessage?: ChatMessage;
  unreadCount: number;
  type: 'Direct' | 'Group' | 'Support';
}

export interface AuditLog {
  id: string;
  userId: string;
  action: string;
  details: string;
  ipAddress: string;
  timestamp: string;
}

export interface Document {
  id: string;
  title: string;
  type: 'Lease' | 'Invoice' | 'Report' | 'ID' | 'Deed';
  url: string;
  uploadedBy: string;
  dateUploaded: string;
}

// Added Task Interface with Priority
export interface Task {
  id: string;
  title: string;
  description: string;
  status: 'Pending' | 'Completed';
  priority: 'Low' | 'Medium' | 'High';
  dueDate: string;
  assignedTo: string;
}
