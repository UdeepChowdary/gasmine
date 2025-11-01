import { useState, useEffect } from 'react';
import { collection, addDoc, query, onSnapshot, orderBy, Timestamp } from 'firebase/firestore';
import { db } from '@/firebase/config';
import { AlertTriangle, Users, Radio, FileText } from 'lucide-react';
import { format } from 'date-fns';

const EmergencyResponse = () => {
  const [emergencies, setEmergencies] = useState<any[]>([]);
  const [workerHeadcount, setWorkerHeadcount] = useState(0);
  const [alertMessage, setAlertMessage] = useState('');

  useEffect(() => {
    const emergenciesQuery = query(
      collection(db, 'emergencyAlerts'),
      orderBy('timestamp', 'desc')
    );

    const unsubscribe = onSnapshot(emergenciesQuery, (snapshot) => {
      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
        timestamp: doc.data().timestamp?.toDate() || new Date(),
      }));
      setEmergencies(data.filter((e) => e.status === 'active'));
      
      // Count active workers
      const activeWorkersQuery = query(
        collection(db, 'workers'),
        where('status', '==', 'active')
      );
      
      // Note: This is a simplified version. In production, you'd want to properly handle this query
      setWorkerHeadcount(12); // Mock data
    });

    return () => unsubscribe();
  }, []);

  const handleEmergencyAlert = async () => {
    try {
      await addDoc(collection(db, 'emergencyAlerts'), {
        type: 'broadcast',
        message: alertMessage || 'Emergency alert - All workers evacuate immediately',
        timestamp: Timestamp.now(),
        status: 'active',
        broadcast: true,
      });
      alert('Emergency alert broadcasted!');
      setAlertMessage('');
    } catch (error) {
      console.error('Error sending emergency alert:', error);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white">Emergency Response</h2>
      </div>

      {/* Emergency Alert Button */}
      <div className="bg-red-500/20 border-2 border-red-500 rounded-lg p-6">
        <div className="flex items-center gap-3 mb-4">
          <AlertTriangle className="w-8 h-8 text-red-400" />
          <h3 className="text-xl font-semibold text-white">Emergency Alert System</h3>
        </div>
        <div className="space-y-4">
          <textarea
            value={alertMessage}
            onChange={(e) => setAlertMessage(e.target.value)}
            placeholder="Enter emergency message (optional)"
            className="w-full px-4 py-2 bg-gray-800 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500"
            rows={3}
          />
          <button
            onClick={handleEmergencyAlert}
            className="w-full px-6 py-3 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-lg transition-colors"
          >
            BROADCAST EMERGENCY ALERT
          </button>
        </div>
      </div>

      {/* Active Emergencies */}
      <div className="bg-gray-800 rounded-lg border border-gray-700">
        <div className="p-4 border-b border-gray-700">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-red-400" />
            <h3 className="text-lg font-semibold text-white">Active Emergencies</h3>
          </div>
        </div>
        <div className="p-4 space-y-3">
          {emergencies.length === 0 ? (
            <p className="text-gray-400 text-center py-8">No active emergencies</p>
          ) : (
            emergencies.map((emergency) => (
              <div key={emergency.id} className="bg-red-500/10 border border-red-500/50 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <p className="font-medium text-white">{emergency.workerName || 'System Alert'}</p>
                  <span className="text-xs text-gray-400">
                    {format(emergency.timestamp, 'MMM dd, HH:mm:ss')}
                  </span>
                </div>
                <p className="text-sm text-gray-300 mb-2">
                  Type: {emergency.type} • Status: {emergency.status}
                </p>
                {emergency.description && (
                  <p className="text-sm text-gray-400">{emergency.description}</p>
                )}
              </div>
            ))
          )}
        </div>
      </div>

      {/* Worker Headcount */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
          <div className="flex items-center gap-3 mb-4">
            <Users className="w-6 h-6 text-primary-400" />
            <h3 className="text-lg font-semibold text-white">Worker Headcount</h3>
          </div>
          <div className="text-center">
            <p className="text-4xl font-bold text-white">{workerHeadcount}</p>
            <p className="text-sm text-gray-400 mt-2">Workers currently underground</p>
          </div>
        </div>

        <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
          <div className="flex items-center gap-3 mb-4">
            <FileText className="w-6 h-6 text-primary-400" />
            <h3 className="text-lg font-semibold text-white">Incident Reports</h3>
          </div>
          <div className="text-center">
            <p className="text-4xl font-bold text-white">
              {emergencies.filter((e) => e.type === 'incident').length}
            </p>
            <p className="text-sm text-gray-400 mt-2">Pending incident reports</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmergencyResponse;

