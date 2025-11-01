import { useEffect, useState } from 'react';
import { collection, query, onSnapshot, orderBy, where, Timestamp } from 'firebase/firestore';
import { db } from '@/firebase/config';
import { ComplianceReport, PPECompliance } from '@/types';
import { Shield, AlertTriangle, Calendar, FileText } from 'lucide-react';
import { format } from 'date-fns';

const ComplianceManagement = () => {
  const [period, setPeriod] = useState<'daily' | 'weekly' | 'monthly'>('daily');
  const [complianceStats, setComplianceStats] = useState({
    totalChecks: 0,
    compliant: 0,
    nonCompliant: 0,
    complianceRate: 0,
  });
  const [nonComplianceAlerts, setNonComplianceAlerts] = useState<any[]>([]);
  const [entryExitLogs, setEntryExitLogs] = useState<any[]>([]);

  useEffect(() => {
    // Subscribe to compliance data
    const complianceQuery = query(
      collection(db, 'ppeCompliance'),
      orderBy('timestamp', 'desc')
    );

    const unsubscribe = onSnapshot(complianceQuery, (snapshot) => {
      const complianceData = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
        timestamp: doc.data().timestamp?.toDate() || new Date(),
      }));

      const total = complianceData.length;
      const compliant = complianceData.filter((c) => c.status === 'compliant').length;
      const nonCompliant = total - compliant;

      setComplianceStats({
        totalChecks: total,
        compliant,
        nonCompliant,
        complianceRate: total > 0 ? Math.round((compliant / total) * 100) : 0,
      });

      setNonComplianceAlerts(
        complianceData.filter((c) => c.status === 'non-compliant').slice(0, 10)
      );
    });

    // Subscribe to entry/exit logs
    const logsQuery = query(
      collection(db, 'entryExitLogs'),
      orderBy('timestamp', 'desc')
    );

    const logsUnsubscribe = onSnapshot(logsQuery, (snapshot) => {
      const logs = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
        timestamp: doc.data().timestamp?.toDate() || new Date(),
      }));
      setEntryExitLogs(logs.slice(0, 20));
    });

    return () => {
      unsubscribe();
      logsUnsubscribe();
    };
  }, [period]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white">Compliance Management</h2>
        <div className="flex gap-2">
          {(['daily', 'weekly', 'monthly'] as const).map((p) => (
            <button
              key={p}
              onClick={() => setPeriod(p)}
              className={`px-4 py-2 rounded-lg capitalize ${
                period === p
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-400">Total Checks</p>
              <p className="text-2xl font-bold text-white mt-1">{complianceStats.totalChecks}</p>
            </div>
            <Shield className="w-8 h-8 text-primary-400" />
          </div>
        </div>
        <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-400">Compliance Rate</p>
              <p className="text-2xl font-bold text-green-400 mt-1">
                {complianceStats.complianceRate}%
              </p>
            </div>
            <Calendar className="w-8 h-8 text-green-400" />
          </div>
        </div>
        <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-400">Compliant</p>
              <p className="text-2xl font-bold text-green-400 mt-1">
                {complianceStats.compliant}
              </p>
            </div>
            <Shield className="w-8 h-8 text-green-400" />
          </div>
        </div>
        <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-400">Non-Compliant</p>
              <p className="text-2xl font-bold text-red-400 mt-1">
                {complianceStats.nonCompliant}
              </p>
            </div>
            <AlertTriangle className="w-8 h-8 text-red-400" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Non-Compliance Alerts */}
        <div className="bg-gray-800 rounded-lg border border-gray-700">
          <div className="p-4 border-b border-gray-700">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-red-400" />
              <h3 className="text-lg font-semibold text-white">Non-Compliance Alerts</h3>
            </div>
          </div>
          <div className="p-4 space-y-3 max-h-96 overflow-y-auto">
            {nonComplianceAlerts.length === 0 ? (
              <p className="text-gray-400 text-center py-8">No non-compliance alerts</p>
            ) : (
              nonComplianceAlerts.map((alert) => (
                <div
                  key={alert.id}
                  className="bg-red-500/10 border border-red-500/50 rounded-lg p-4"
                >
                  <div className="flex items-center justify-between mb-2">
                    <p className="font-medium text-white">{alert.workerName || 'Unknown Worker'}</p>
                    <span className="text-xs text-gray-400">
                      {format(alert.timestamp, 'HH:mm')}
                    </span>
                  </div>
                  <p className="text-sm text-gray-300 mb-2">Missing Items:</p>
                  <div className="flex flex-wrap gap-2">
                    {alert.missingItems?.map((item: string) => (
                      <span
                        key={item}
                        className="px-2 py-1 bg-red-500/20 text-red-300 rounded text-xs capitalize"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Entry/Exit Logs */}
        <div className="bg-gray-800 rounded-lg border border-gray-700">
          <div className="p-4 border-b border-gray-700">
            <div className="flex items-center gap-2">
              <FileText className="w-5 h-5 text-primary-400" />
              <h3 className="text-lg font-semibold text-white">Entry/Exit Logs</h3>
            </div>
          </div>
          <div className="p-4 space-y-3 max-h-96 overflow-y-auto">
            {entryExitLogs.length === 0 ? (
              <p className="text-gray-400 text-center py-8">No logs available</p>
            ) : (
              entryExitLogs.map((log) => (
                <div key={log.id} className="bg-gray-700/50 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <p className="font-medium text-white">{log.workerName || 'Unknown Worker'}</p>
                    <span
                      className={`px-2 py-1 rounded text-xs ${
                        log.type === 'entry'
                          ? 'bg-green-500/20 text-green-400'
                          : 'bg-blue-500/20 text-blue-400'
                      }`}
                    >
                      {log.type}
                    </span>
                  </div>
                  <div className="text-xs text-gray-400 space-y-1">
                    <p>{format(log.timestamp, 'MMM dd, yyyy HH:mm:ss')}</p>
                    {log.location && (
                      <p>
                        Zone: {log.location.zone} ({log.location.latitude.toFixed(4)},{' '}
                        {log.location.longitude.toFixed(4)})
                      </p>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ComplianceManagement;

