import { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';

// Define the shape of our "Session"
interface AuthContextType {
  user: string | null;
  login: (name: string) => void;
  logout: () => void;
}

// 1. Initialize the Context
const AuthContext = createContext<AuthContextType | undefined>(undefined);

// 2. Create the Provider (The logic that holds the global state)
export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<string | null>(null);

  const login = (name: string) => setUser(name);
  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// 3. Create a custom hook to consume the Context easily
export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}