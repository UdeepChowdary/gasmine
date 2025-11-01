import { useState, useCallback } from 'react';
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  updateProfile,
} from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { auth, db } from '@/firebase/config';
import { useAuthStore } from '@/store/authStore';
import { User, UserRole } from '@/types';

export const useAuth = () => {
  const { setUser } = useAuthStore();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const fetchUserData = useCallback(async (uid: string) => {
    try {
      const timeoutPromise = new Promise((_, reject) =>
        setTimeout(() => reject(new Error('Timeout')), 3000)
      );

      const userDoc = await Promise.race([
        getDoc(doc(db, 'users', uid)),
        timeoutPromise
      ]) as any;

      if (userDoc && userDoc.exists()) {
        const userData = userDoc.data();
        const user: User = {
          uid,
          email: userData.email,
          displayName: userData.displayName,
          role: userData.role as UserRole,
          photoURL: userData.photoURL,
          createdAt: userData.createdAt?.toDate() || new Date(),
        };
        setUser(user);
      } else {
        console.log('User document does not exist yet');
      }
    } catch (err: any) {
      console.error('Error fetching user data:', err);
      if (err.message !== 'Timeout') {
        console.warn('User data fetch failed, but continuing...');
      }
    }
  }, [setUser]);

  const login = useCallback(async (email: string, password: string) => {
    setLoading(true);
    setError(null);
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      await fetchUserData(userCredential.user.uid);
      return userCredential.user;
    } catch (err: any) {
      setError(err.message || 'Login failed');
      throw err;
    } finally {
      setLoading(false);
    }
  }, [fetchUserData]);

  const register = useCallback(async (
    email: string,
    password: string,
    displayName: string,
    role: UserRole = 'worker'
  ) => {
    setLoading(true);
    setError(null);
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      
      await updateProfile(userCredential.user, { displayName });

      const userData: User = {
        uid: userCredential.user.uid,
        email: userCredential.user.email!,
        displayName,
        role,
        createdAt: new Date(),
      };

      await setDoc(doc(db, 'users', userCredential.user.uid), {
        ...userData,
        createdAt: new Date(),
      });

      setUser(userData);
      return userCredential.user;
    } catch (err: any) {
      setError(err.message || 'Registration failed');
      throw err;
    } finally {
      setLoading(false);
    }
  }, [setUser]);

  const logout = useCallback(async () => {
    setLoading(true);
    try {
      await signOut(auth);
      useAuthStore.getState().logout();
    } catch (err: any) {
      setError(err.message || 'Logout failed');
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    login,
    register,
    logout,
    fetchUserData,
    error,
    loading,
  };
};

