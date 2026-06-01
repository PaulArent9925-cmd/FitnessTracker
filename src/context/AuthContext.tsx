import React, { createContext, useState, useContext, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { auth } from '../firebase/config';
import { onAuthStateChanged, User } from 'firebase/auth';

type AuthContextType = {
  user: User | null;
  isGuest: boolean;
  isLoading: boolean;
  loginAsGuest: () => Promise<void>;
  logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isGuest, setIsGuest] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check if user previously logged in as guest
    const checkGuestStatus = async () => {
      try {
        const guestStatus = await AsyncStorage.getItem('@guest_mode');
        if (guestStatus === 'true') {
          setIsGuest(true);
        }
      } catch (e) {
        console.error('Failed to read guest status', e);
      }
    };

    checkGuestStatus();

    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      setIsLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const loginAsGuest = async () => {
    try {
      await AsyncStorage.setItem('@guest_mode', 'true');
      setIsGuest(true);
    } catch (e) {
      console.error('Failed to set guest status', e);
    }
  };

  const logout = async () => {
    try {
      if (isGuest) {
        await AsyncStorage.removeItem('@guest_mode');
        setIsGuest(false);
      } else {
        await auth.signOut();
      }
    } catch (e) {
      console.error('Failed to logout', e);
    }
  };

  return (
    <AuthContext.Provider value={{ user, isGuest, isLoading, loginAsGuest, logout }}>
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
