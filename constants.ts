import { User, UserRole, Property, PropertyStatus, Lease, MaintenanceRequest, Payment, PaymentStatus, AuditLog, Document, Task } from './types';

export const APP_NAME = "Stayspot Global";
export const COMPANY_NAME = "Stayspot Co.";
export const CURRENCY_SYMBOL = "KES";
export const DB_CONFIG = {
  host: 'localhost',
  database: 'stayspotco_stayspot',
  username: 'stayspotco_term',
  driver: 'mysql'
};

// --- Mock Users (Representative of Roles) ---
export const MOCK_USERS: User[] = [
  {
    id: 'u1',
    name: 'Administrator',
    email: 'admin@stayspot.co.ke',
    password: 'admin', // Simple password for demo
    role: UserRole.SUPER_ADMIN,
    avatarUrl: 'https://ui-avatars.com/api/?name=Admin+User&background=0D8ABC&color=fff',
    status: 'Active',
    location: 'Nairobi HQ',
    privileges: ['MANAGE_USERS', 'DELETE_USERS', 'VIEW_FINANCIALS', 'EDIT_SETTINGS', 'VIEW_LOGS']
  },
  {
    id: 'u2',
    name: 'James Kamau',
    email: 'james@properties.co.ke',
    password: 'james',
    role: UserRole.LANDLORD,
    avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?fit=crop&w=150&h=150',
    status: 'Active',
    location: 'Nairobi',
    privileges: ['MANAGE_PROPERTIES', 'VIEW_FINANCIALS', 'CREATE_LEASE']
  },
  {
    id: 'u3',
    name: 'Sarah Wanjiku',
    email: 'sarah@gmail.com',
    password: 'sarah',
    role: UserRole.TENANT,
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?fit=crop&w=150&h=150',
    status: 'Active',
    location: 'Westlands',
    privileges: ['VIEW_OWN_DOCUMENTS', 'MAKE_PAYMENTS', 'REQUEST_MAINTENANCE']
  },
  {
    id: 'u4',
    name: 'Mike Omondi',
    email: 'mike@fixit.co.ke',
    password: 'mike',
    role: UserRole.MAINTENANCE_SUPERVISOR,
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?fit=crop&w=150&h=150',
    status: 'Active',
    location: 'Industrial Area',
    privileges: ['MANAGE_MAINTENANCE', 'VIEW_PROPERTIES']
  },
  {
    id: 'u5',
    name: 'Alice Agent',
    email: 'alice@stayspot.co.ke',
    password: 'alice',
    role: UserRole.AGENT,
    avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?fit=crop&w=150&h=150',
    status: 'Active',
    location: 'Mombasa Branch',
    privileges: ['VIEW_PROPERTIES', 'MANAGE_LEADS', 'SCHEDULE_VIEWINGS']
  },
  {
    id: 'u6',
    name: 'David Finance',
    email: 'finance@stayspot.co.ke',
    password: 'david',
    role: UserRole.FINANCIAL_OFFICER,
    avatarUrl: 'https://ui-avatars.com/api/?name=David+Finance&background=10b981&color=fff',
    status: 'Active',
    location: 'Nairobi HQ',
    privileges: ['VIEW_FINANCIALS', 'EXPORT_REPORTS', 'MANAGE_INVOICES']
  }
];

// --- Mock Properties (Kenyan Locations) ---
export const MOCK_PROPERTIES: Property[] = [
  {
    id: 'p1',
    title: 'Luxury Apartment in Westlands',
    address: '12 Waiyaki Way',
    city: 'Nairobi',
    price: 85000,
    bedrooms: 2,
    bathrooms: 2,
    sqft: 1200,
    status: PropertyStatus.AVAILABLE,
    type: 'Apartment',
    imageUrl: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80',
    description: 'Modern apartment with city views, gym access, and swimming pool. High security zone.',
    amenities: ['Gym', 'Pool', 'Parking', '24/7 Security', 'Backup Generator'],
    ownerId: 'u2',
    rating: 4.8
  },
  {
    id: 'p2',
    title: 'Cozy Villa in Nyali',
    address: 'Beach Road',
    city: 'Mombasa',
    price: 150000,
    bedrooms: 4,
    bathrooms: 3,
    sqft: 2500,
    status: PropertyStatus.OCCUPIED,
    type: 'Villa',
    imageUrl: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=80',
    description: 'Beachfront villa perfect for families. Private garden and beach access.',
    amenities: ['Beach Access', 'Garden', 'Staff Quarters', 'Air Conditioning'],
    ownerId: 'u2',
    rating: 5.0
  },
  {
    id: 'p3',
    title: 'Studio near CBD',
    address: 'Kenyatta Ave',
    city: 'Nairobi',
    price: 35000,
    bedrooms: 1,
    bathrooms: 1,
    sqft: 400,
    status: PropertyStatus.AVAILABLE,
    type: 'Studio',
    imageUrl: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=80',
    description: 'Affordable studio walking distance to business district. Ideal for young professionals.',
    amenities: ['WiFi', 'Water', 'CCTV', 'Lift'],
    ownerId: 'u2',
    rating: 4.2
  },
  {
    id: 'p4',
    title: 'Family Home in Karen',
    address: 'Ngong Road',
    city: 'Nairobi',
    price: 250000,
    bedrooms: 5,
    bathrooms: 4,
    sqft: 4000,
    status: PropertyStatus.MAINTENANCE,
    type: 'Mansion',
    imageUrl: 'https://images.unsplash.com/photo-1600596542815-2250657d2fc5?auto=format&fit=crop&w=800&q=80',
    description: 'Expansive family home with large mature garden in the heart of Karen.',
    amenities: ['Garden', 'Fireplace', 'Garage', 'Pet Friendly'],
    ownerId: 'u2',
    rating: 4.9
  },
  {
    id: 'p5',
    title: 'Holiday Condo',
    address: 'Milimani',
    city: 'Kisumu',
    price: 55000,
    bedrooms: 3,
    bathrooms: 2,
    sqft: 1500,
    status: PropertyStatus.AVAILABLE,
    type: 'Apartment',
    imageUrl: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80',
    description: 'Lake view apartment, fully furnished.',
    amenities: ['Lake View', 'Furnished', 'Pool'],
    ownerId: 'u2',
    rating: 4.5
  }
];

// --- Mock Payments ---
export const MOCK_PAYMENTS: Payment[] = [
  { id: 'pay1', leaseId: 'l1', tenantId: 'u3', amount: 85000, date: '2023-10-01', type: 'Rent', status: PaymentStatus.PAID, referenceCode: 'QWH123456' },
  { id: 'pay2', leaseId: 'l1', tenantId: 'u3', amount: 85000, date: '2023-11-01', type: 'Rent', status: PaymentStatus.PAID, referenceCode: 'QWJ789012' },
  { id: 'pay3', leaseId: 'l2', tenantId: 'u8', amount: 150000, date: '2023-11-05', type: 'Rent', status: PaymentStatus.PENDING, referenceCode: 'QWK345678' },
  { id: 'pay4', leaseId: 'l1', tenantId: 'u3', amount: 5000, date: '2023-11-10', type: 'Maintenance Fee', status: PaymentStatus.PAID, referenceCode: 'QWL901234' },
];

// --- Mock Stats Data ---
export const FINANCIAL_DATA = [
  { name: 'Jun', income: 480000, expense: 140000 },
  { name: 'Jul', income: 510000, expense: 130000 },
  { name: 'Aug', income: 495000, expense: 160000 },
  { name: 'Sep', income: 530000, expense: 125000 },
  { name: 'Oct', income: 550000, expense: 135000 },
  { name: 'Nov', income: 580000, expense: 110000 },
];

export const MOCK_AUDIT_LOGS: AuditLog[] = [
  { id: 'log1', userId: 'u1', action: 'User Login', details: 'Admin logged in', ipAddress: '192.168.1.1', timestamp: '2023-11-14 09:00:00' },
  { id: 'log2', userId: 'u3', action: 'Payment', details: 'Rent payment processed via M-PESA', ipAddress: '197.232.14.5', timestamp: '2023-11-14 10:15:23' },
  { id: 'log3', userId: 'u2', action: 'Property Update', details: 'Updated price for Property P1', ipAddress: '102.135.40.2', timestamp: '2023-11-13 16:45:11' },
];

export const MOCK_MAINTENANCE_REQUESTS: MaintenanceRequest[] = [
  {
    id: 'mn1',
    propertyId: 'p1',
    requesterId: 'u3',
    title: 'Leaking Sink',
    description: 'The kitchen sink is leaking water onto the floor.',
    priority: 'High',
    status: 'Open',
    dateReported: '2023-11-10'
  },
  {
    id: 'mn2',
    propertyId: 'p2',
    requesterId: 'u2',
    title: 'Gate Remote Battery',
    description: 'The main gate remote is not working properly.',
    priority: 'Low',
    status: 'In Progress',
    dateReported: '2023-11-12'
  },
  {
    id: 'mn3',
    propertyId: 'p3',
    requesterId: 'u3',
    title: 'Broken Window Latch',
    description: 'Bedroom window latch is loose.',
    priority: 'Medium',
    status: 'Resolved',
    dateReported: '2023-10-05'
  }
];

export const MOCK_DOCUMENTS: Document[] = [
  {
    id: 'd1',
    title: 'Lease Agreement',
    type: 'Lease',
    url: '#',
    uploadedBy: 'u2',
    dateUploaded: '2023-01-01'
  },
  {
    id: 'd2',
    title: 'Rent Receipt - Oct',
    type: 'Invoice',
    url: '#',
    uploadedBy: 'u1',
    dateUploaded: '2023-10-01'
  },
  {
    id: 'd3',
    title: 'Move-in Inspection',
    type: 'Report',
    url: '#',
    uploadedBy: 'u4',
    dateUploaded: '2023-01-02'
  }
];

export const MOCK_TASKS: Task[] = [
  {
    id: 't1',
    title: 'Review Lease Agreements',
    description: 'Check the new clauses for Westlands properties and update templates.',
    status: 'Pending',
    priority: 'High',
    dueDate: '2023-11-20',
    assignedTo: 'u6'
  },
  {
    id: 't2',
    title: 'Monthly Safety Inspection',
    description: 'Inspect fire extinguishers in Block A and B.',
    status: 'Pending',
    priority: 'Medium',
    dueDate: '2023-11-25',
    assignedTo: 'u4'
  },
  {
    id: 't3',
    title: 'Update Vendor List',
    description: 'Add new plumbing contact to the approved vendor database.',
    status: 'Completed',
    priority: 'Low',
    dueDate: '2023-11-15',
    assignedTo: 'u1'
  },
  {
    id: 't4',
    title: 'Prepare Q4 Financial Report',
    description: 'Compile income statements and expense reports for board meeting.',
    status: 'Pending',
    priority: 'High',
    dueDate: '2023-12-01',
    assignedTo: 'u6'
  }
];
