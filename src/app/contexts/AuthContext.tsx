import { createContext, useContext, useState, ReactNode } from 'react';

type UserRole = 'admin' | 'faculty' | 'club-lead' | 'student' | null;

interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  department?: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string, role: UserRole) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  const login = (email: string, password: string, role: UserRole) => {
    // Mock authentication - in production, this would call an API
    const mockUsers: Record<string, User> = {
      'admin@asss.edu': { id: '1', name: 'System Admin', email: 'admin@asss.edu', role: 'admin' },
      'principal@asss.edu': { id: '2', name: 'Dr. Sarah Johnson', email: 'principal@asss.edu', role: 'faculty', department: 'Administration' },
      'club@asss.edu': { id: '3', name: 'Alex Kumar', email: 'club@asss.edu', role: 'club-lead', department: 'Computer Science' },
      'student@asss.edu': { id: '4', name: 'Emma Wilson', email: 'student@asss.edu', role: 'student', department: 'Electronics' },
    };

    const authenticatedUser = mockUsers[email];
    if (authenticatedUser && authenticatedUser.role === role) {
      setUser(authenticatedUser);
    }
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
