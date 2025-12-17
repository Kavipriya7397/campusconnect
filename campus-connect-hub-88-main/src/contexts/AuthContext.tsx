import React, { createContext, useContext, useState, ReactNode } from 'react';

export type UserRole = 'student' | 'teacher' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  department?: string;
  // Student specific
  registerNumber?: string;
  year?: string;
  section?: string;
  // Teacher specific
  employeeId?: string;
  designation?: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string, role: UserRole) => Promise<void>;
  register: (userData: Partial<User> & { password: string }) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Dummy users for demonstration
const dummyUsers: Record<string, User> = {
  'student@college.edu': {
    id: '1',
    name: 'Rahul Sharma',
    email: 'student@college.edu',
    role: 'student',
    department: 'Computer Science',
    registerNumber: 'CS2021001',
    year: '3rd Year',
    section: 'A',
  },
  'teacher@college.edu': {
    id: '2',
    name: 'Dr. Priya Menon',
    email: 'teacher@college.edu',
    role: 'teacher',
    department: 'Computer Science',
    employeeId: 'EMP001',
    designation: 'Associate Professor',
  },
  'admin@college.edu': {
    id: '3',
    name: 'Admin User',
    email: 'admin@college.edu',
    role: 'admin',
  },
};

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  const login = async (email: string, password: string, role: UserRole) => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));
    
    // For demo, accept any email with matching role
    const dummyUser = dummyUsers[email] || {
      id: Date.now().toString(),
      name: email.split('@')[0],
      email,
      role,
    };
    
    setUser({ ...dummyUser, role });
    // persist role for simple client-side checks
    try {
      localStorage.setItem('userRole', role);
    } catch (e) {
      // ignore storage errors
    }
  };

  const register = async (userData: Partial<User> & { password: string }) => {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    
    const newUser: User = {
      id: Date.now().toString(),
      name: userData.name || '',
      email: userData.email || '',
      role: userData.role || 'student',
      department: userData.department,
      registerNumber: userData.registerNumber,
      year: userData.year,
      section: userData.section,
      employeeId: userData.employeeId,
      designation: userData.designation,
    };
    
    setUser(newUser);
    try {
      localStorage.setItem('userRole', newUser.role);
    } catch (e) {}
  };

  const logout = () => {
    setUser(null);
    try {
      localStorage.removeItem('userRole');
    } catch (e) {}
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
