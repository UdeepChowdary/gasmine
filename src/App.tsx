import { useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { onAuthStateChanged } from 'firebase/auth';
import { auth, isFirebaseConfigured } from './firebase/config';
import { useAuthStore } from './store/authStore';
import { useAuth } from './hooks/useAuth';

// Pages
import LoginPage from './pages/LoginPage';
import WorkerDashboard from './pages/WorkerDashboard';
import ManagementDashboard from './pages/ManagementDashboard';
import LoadingSpinner from './components/common/LoadingSpinner';
import ProtectedRoute from './components/auth/ProtectedRoute';

function App() {
  const { setFirebaseUser, setLoading, loading } = useAuthStore();
  const { fetchUserData } = useAuth();

  useEffect(() => {
    // Check Firebase configuration first
    if (!isFirebaseConfigured()) {
      console.warn('Firebase not configured. Please set up .env file with Firebase credentials.');
      setLoading(false);
      return;
    }

    // Add timeout to prevent infinite loading
    const timeoutId = setTimeout(() => {
      console.warn('Firebase auth check timeout - proceeding without user');
      setLoading(false);
    }, 5000); // 5 second timeout

    try {
      const unsubscribe = onAuthStateChanged(
        auth,
        async (firebaseUser) => {
          clearTimeout(timeoutId);
          setFirebaseUser(firebaseUser);
          
          if (firebaseUser) {
            try {
              await fetchUserData(firebaseUser.uid);
            } catch (error) {
              console.error('Error fetching user data:', error);
              // Don't block UI if user data fetch fails
            }
          } else {
            useAuthStore.getState().setUser(null);
          }
          
          setLoading(false);
        },
        (error) => {
          clearTimeout(timeoutId);
          console.error('Auth state change error:', error);
          setLoading(false);
        }
      );

      return () => {
        clearTimeout(timeoutId);
        unsubscribe();
      };
    } catch (error) {
      clearTimeout(timeoutId);
      console.error('Firebase auth initialization error:', error);
      setLoading(false);
    }
  }, [setFirebaseUser, setLoading, fetchUserData]);

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      
      <Route
        path="/worker/*"
        element={
          <ProtectedRoute requiredRole="worker">
            <WorkerDashboard />
          </ProtectedRoute>
        }
      />
      
      <Route
        path="/management/*"
        element={
          <ProtectedRoute requiredRoles={['supervisor', 'management', 'admin']}>
            <ManagementDashboard />
          </ProtectedRoute>
        }
      />
      
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}

export default App;

