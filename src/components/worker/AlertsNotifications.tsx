import { useEffect, useState } from 'react';
import { collection, query, where, onSnapshot, orderBy } from 'firebase/firestore';
import { db } from '@/firebase/config';
import { useAuthStore } from '@/store/authStore';
import { Alert } from '@/types';
import { AlertTriangle, CheckCircle, XCircle, Bell } from 'lucide-react';
import { format } from 'date-fns';

const AlertsNotifications = () => {
  const { user } = useAuthStore();
  const [alerts, setAlerts] = useState<Alert[]>([]);

  useEffect(() => {
    if (!user) return;

    const alertsQuery = query(
      collection(db, 'alerts'),
      where('workerId', '==', user.uid),
      orderBy('timestamp', 'desc')
    );

    const unsubscribe = onSnapshot(alertsQuery, (snapshot) => {
      const alertsData = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
        timestamp: doc.data().timestamp?.toDate() || new Date(),
      })) as Alert[];
      setAlerts(alertsData);
    });

    return () => unsubscribe();
  }, [user]);

  const getSeverityColor = (severity: Alert['severity']) => {
    switch (severity) {
      case 'critical':
        return 'bg-red-500/20 border-red-500 text-red-400';
      case 'high':
        return 'bg-orange-500/20 border-orange-500 text-orange-400';
      case 'medium':
        return 'bg-yellow-500/20 border-yellow-500 text-yellow-400';
      case 'low':
        return 'bg-blue-500/20 border-blue-500 text-blue-400';
      default:
        return 'bg-gray-500/20 border-gray-500 text-gray-400';
    }
  };

  const getAlertIcon = (type: Alert['type']) => {
    switch (type) {
      case 'emergency':
        return <AlertTriangle className="w-6 h-6" />;
      case 'ppe':
        return <XCircle className="w-6 h-6" />;
      case 'health':
        return <Bell className="w-6 h-6" />;
      default:
        return <Bell className="w-6 h-6" />;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white">Alerts & Notifications</h2>
      </div>

      <div className="space-y-4">
        {alerts.length === 0 ? (
          <div className="bg-gray-800 rounded-lg p-8 text-center border border-gray-700">
            <CheckCircle className="w-16 h-16 text-green-400 mx-auto mb-4" />
            <p className="text-gray-400">No alerts at this time</p>
          </div>
        ) : (
          alerts.map((alert) => (
            <div
              key={alert.id}
              className={`bg-gray-800 rounded-lg p-6 border ${getSeverityColor(alert.severity)}`}
            >
              <div className="flex items-start gap-4">
                <div className="mt-1">{getAlertIcon(alert.type)}</div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold text-lg capitalize">{alert.type} Alert</h3>
                    <span className="text-xs opacity-75">
                      {format(alert.timestamp, 'MMM dd, yyyy HH:mm')}
                    </span>
                  </div>
                  <p className="text-sm opacity-90 mb-2">{alert.message}</p>
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-1 bg-black/20 rounded text-xs capitalize">
                      {alert.severity}
                    </span>
                    {alert.acknowledged && (
                      <span className="px-2 py-1 bg-green-500/20 rounded text-xs">
                        Acknowledged
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default AlertsNotifications;

