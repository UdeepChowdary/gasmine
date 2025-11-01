import { useState, useEffect } from 'react';
import { doc, onSnapshot } from 'firebase/firestore';
import { db } from '@/firebase/config';
import { User } from '@/types';

export const useUser = (uid: string | undefined) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!uid) {
      setLoading(false);
      return;
    }

    const userDocRef = doc(db, 'users', uid);

    const unsubscribe = onSnapshot(
      userDocRef,
      (doc) => {
        if (doc.exists()) {
          const data = doc.data();
          setUser({
            uid: doc.id,
            email: data.email,
            displayName: data.displayName,
            role: data.role,
            createdAt: data.createdAt.toDate(),
          } as User);
        } else {
          setError('User not found.');
        }
        setLoading(false);
      },
      (err) => {
        console.error('Error fetching user:', err);
        setError('Failed to fetch user.');
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, [uid]);

  return { user, loading, error };
};
