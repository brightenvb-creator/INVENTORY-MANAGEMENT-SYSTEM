import { useState, useEffect } from 'react';
import { User } from '../types';
import { mockUsers } from '../data/mockData';
import { storage } from '../utils/storage';

export const useAuth = () => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = storage.getUser();
    if (storedUser) {
      setUser(storedUser);
    }
    setLoading(false);
  }, []);

  const login = async (email: string, password: string) => {
    // Mock authentication - in real app, this would call an API
    const foundUser = mockUsers.find(u => u.email === email);
    
    if (foundUser && password === 'password') {
      setUser(foundUser);
      storage.setUser(foundUser);
      return { success: true };
    }
    
    return { success: false, error: 'Invalid credentials' };
  };

  const signup = async (email: string, password: string, name: string) => {
    // Mock signup - in real app, this would call an API
    const newUser: User = {
      id: Date.now().toString(),
      email,
      name,
      role: 'staff'
    };
    
    setUser(newUser);
    storage.setUser(newUser);
    return { success: true };
  };

  const logout = () => {
    setUser(null);
    storage.removeUser();
  };

  return {
    user,
    loading,
    login,
    signup,
    logout
  };
};