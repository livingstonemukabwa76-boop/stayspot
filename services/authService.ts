import { User, UserRole } from '../types';
import { MOCK_USERS } from '../constants';

// Helper to assign default privileges based on role
const getDefaultPrivileges = (role: UserRole): string[] => {
  switch (role) {
    case UserRole.SUPER_ADMIN:
    case UserRole.SYSTEM_ADMIN:
      return ['MANAGE_USERS', 'DELETE_USERS', 'VIEW_FINANCIALS', 'EDIT_SETTINGS', 'VIEW_LOGS', 'GENERATE_REPORTS'];
    
    case UserRole.LANDLORD:
    case UserRole.PROPERTY_MANAGER:
    case UserRole.BNB_HOST:
      return ['MANAGE_PROPERTIES', 'VIEW_FINANCIALS', 'CREATE_LEASE', 'VIEW_TENANTS', 'MANAGE_MAINTENANCE'];
    
    case UserRole.REGIONAL_MANAGER:
    case UserRole.CORPORATE_HOUSING_MANAGER:
    case UserRole.STUDENT_HOUSING_COORDINATOR:
    case UserRole.COMMUNITY_MANAGER:
      return ['MANAGE_PROPERTIES', 'VIEW_FINANCIALS', 'MANAGE_USERS', 'VIEW_REPORTS', 'APPROVE_REQUESTS'];

    case UserRole.TENANT:
      return ['VIEW_OWN_DOCUMENTS', 'MAKE_PAYMENTS', 'REQUEST_MAINTENANCE', 'VIEW_MESSAGES'];
    
    case UserRole.AGENT:
    case UserRole.LEASING_CONSULTANT:
    case UserRole.LUXURY_PROPERTY_SPECIALIST:
    case UserRole.RELOCATION_SPECIALIST:
      return ['VIEW_PROPERTIES', 'MANAGE_LEADS', 'SCHEDULE_VIEWINGS', 'CREATE_LEASE', 'MARKETING_TOOLS'];
    
    case UserRole.MAINTENANCE_SUPERVISOR:
    case UserRole.MAINTENANCE_STAFF:
    case UserRole.VENDOR:
    case UserRole.INSPECTOR:
      return ['MANAGE_MAINTENANCE', 'VIEW_PROPERTIES', 'UPDATE_TASK_STATUS', 'VIEW_SCHEDULE'];
    
    case UserRole.FINANCIAL_OFFICER:
    case UserRole.FINANCIAL_ANALYST:
      return ['VIEW_FINANCIALS', 'EXPORT_REPORTS', 'MANAGE_INVOICES', 'PROCESS_PAYMENTS'];
    
    case UserRole.LEGAL_ADVISOR:
    case UserRole.INSURANCE_COORDINATOR:
      return ['VIEW_DOCUMENTS', 'MANAGE_COMPLIANCE', 'VIEW_PROPERTIES'];
      
    case UserRole.MARKETING_SPECIALIST:
      return ['MANAGE_LISTINGS', 'VIEW_ANALYTICS', 'MANAGE_CAMPAIGNS'];
      
    case UserRole.DATA_ANALYST:
      return ['VIEW_ANALYTICS', 'EXPORT_DATA', 'VIEW_REPORTS'];

    case UserRole.CUSTOMER_SUPPORT_AGENT:
      return ['VIEW_USERS', 'MANAGE_TICKETS', 'VIEW_MESSAGES'];

    default:
      return ['VIEW_DASHBOARD', 'VIEW_PUBLIC_LISTINGS'];
  }
};

export const login = async (email: string, password: string): Promise<User> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // Find user by email
      const user = MOCK_USERS.find(u => u.email.toLowerCase() === email.toLowerCase());
      
      if (user) {
        // Simple password check (In real app, use bcrypt compare)
        if (user.password === password) {
          // Return user without password field for security
          const { password: _, ...safeUser } = user;
          resolve(safeUser as User);
        } else {
          reject(new Error("Invalid password"));
        }
      } else {
        // Demo Fallback: If no user found, create a dummy one for presentation only if password is "demo"
        if (password === 'demo') {
          resolve({
            id: 'temp-user',
            name: 'Demo Visitor',
            email: email,
            role: UserRole.GUEST,
            avatarUrl: 'https://ui-avatars.com/api/?name=Visitor&background=random',
            status: 'Active',
            privileges: ['VIEW_PROPERTIES']
          });
        } else {
          reject(new Error("User not found"));
        }
      }
    }, 800);
  });
};

export const register = async (name: string, email: string, password: string, role: UserRole): Promise<User> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // Check if email exists
      const existingUser = MOCK_USERS.find(u => u.email.toLowerCase() === email.toLowerCase());
      
      if (existingUser) {
        reject(new Error("This email is already registered. Please login."));
        return;
      }

      const newUser: User = {
        id: `u${Date.now()}`,
        name,
        email,
        password, // In a real app, verify strictness and hash this
        role,
        avatarUrl: `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=random&color=fff`,
        status: 'Active',
        location: 'Kenya', // Default location
        privileges: getDefaultPrivileges(role)
      };

      // Add to mock database (In-memory for session)
      MOCK_USERS.push(newUser);

      // Return safe user object
      const { password: _, ...safeUser } = newUser;
      resolve(safeUser as User);
    }, 1000);
  });
};

export const logout = async (): Promise<void> => {
  return new Promise(resolve => setTimeout(resolve, 500));
};