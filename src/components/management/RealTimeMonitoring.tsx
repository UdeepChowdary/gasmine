import { useEffect, useState } from 'react';
import { collection, onSnapshot, query, orderBy } from 'firebase/firestore';
import { db } from '@/firebase/config';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { User } from '@/types';
import { MapPin, Users, Activity, Shield } from 'lucide-react';

// Mock worker locations - replace with actual GPS data from Firebase

const RealTimeMonitoring = () => {
  const [workers, setWorkers] = useState<(User & { [key: string]: any })[]>([]);
  const [selectedWorker, setSelectedWorker] = useState<string | null>(null);

  useEffect(() => {
    // Subscribe to all workers' real-time data
    const workersQuery = query(collection(db, 'users'), orderBy('createdAt', 'desc'));

    const unsubscribe = onSnapshot(workersQuery, (snapshot) => {
      const workersData = snapshot.docs.map((doc) => {
        const data = doc.data();
        return {
          uid: doc.id,
          email: data.email,
          displayName: data.displayName,
          role: data.role,
          createdAt: data.createdAt.toDate(),
          // Add mock data for now, we will replace this later
          ppeStatus: Math.random() > 0.2 ? 'compliant' : 'non-compliant',
          status: 'active',
          zone: `Zone ${Math.floor(Math.random() * 5) + 1}`,
          heartRate: Math.floor(Math.random() * (100 - 60 + 1)) + 60,
          temperature: parseFloat((36.5 + Math.random()).toFixed(1)),
          oxygenSaturation: Math.floor(Math.random() * (100 - 95 + 1)) + 95,
          fatigueLevel: Math.floor(Math.random() * 40),
        } as User & { [key: string]: any };
      });
      setWorkers(workersData);
    });

    return () => unsubscribe();
  }, []);

  const stats = {
    totalWorkers: workers.length,
    compliantWorkers: workers.filter((w) => w.ppeStatus === 'compliant').length,
    activeWorkers: workers.filter((w) => w.status === 'active').length,
    alerts: 3, // Mock data
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white">Real-Time Monitoring</h2>
        <div className="flex items-center gap-2 text-sm text-gray-400">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          Live
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-400">Total Workers</p>
              <p className="text-2xl font-bold text-white mt-1">{stats.totalWorkers}</p>
            </div>
            <Users className="w-8 h-8 text-primary-400" />
          </div>
        </div>
        <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-400">Compliant</p>
              <p className="text-2xl font-bold text-green-400 mt-1">
                {stats.compliantWorkers}
              </p>
            </div>
            <Shield className="w-8 h-8 text-green-400" />
          </div>
        </div>
        <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-400">Active</p>
              <p className="text-2xl font-bold text-blue-400 mt-1">{stats.activeWorkers}</p>
            </div>
            <Activity className="w-8 h-8 text-blue-400" />
          </div>
        </div>
        <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-400">Active Alerts</p>
              <p className="text-2xl font-bold text-red-400 mt-1">{stats.alerts}</p>
            </div>
            <MapPin className="w-8 h-8 text-red-400" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Mine Map */}
        <div className="lg:col-span-2 bg-gray-800 rounded-lg border border-gray-700 overflow-hidden">
          <div className="p-4 border-b border-gray-700">
            <h3 className="text-lg font-semibold text-white">Mine Map - Worker Locations</h3>
          </div>
          <div style={{ height: '600px', width: '100%' }}>
            <MapContainer
              center={[23.5, 86.5]}
              zoom={15}
              style={{ height: '100%', width: '100%' }}
            >
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              {workers.map((worker) => (
                <Marker key={worker.uid} position={[23.5 + (Math.random() - 0.5) * 0.01, 86.5 + (Math.random() - 0.5) * 0.01]}>
                  <Popup>
                    <div className="text-gray-800">
                      <p className="font-semibold">{worker.displayName || 'Worker'}</p>
                      <p className="text-sm">Status: {worker.status}</p>
                      <p className="text-sm">PPE: {worker.ppeStatus}</p>
                    </div>
                  </Popup>
                </Marker>
              ))}
            </MapContainer>
          </div>
        </div>

        {/* Worker List */}
        <div className="bg-gray-800 rounded-lg border border-gray-700">
          <div className="p-4 border-b border-gray-700">
            <h3 className="text-lg font-semibold text-white">Active Workers</h3>
          </div>
          <div className="p-4 space-y-3 max-h-[600px] overflow-y-auto">
            {workers.length === 0 ? (
              <p className="text-gray-400 text-center py-8">No active workers</p>
            ) : (
              workers.map((worker) => (
                <div
                  key={worker.uid}
                  onClick={() => setSelectedWorker(worker.uid)}
                  className={`p-3 rounded-lg border cursor-pointer transition-colors ${
                    selectedWorker === worker.uid
                      ? 'bg-primary-600/20 border-primary-500'
                      : 'bg-gray-700/50 border-gray-600 hover:bg-gray-700'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <p className="font-medium text-white">{worker.displayName || worker.email}</p>
                    <div
                      className={`w-3 h-3 rounded-full ${
                        worker.ppeStatus === 'compliant' ? 'bg-green-500' : 'bg-red-500'
                      }`}
                    />
                  </div>
                  <div className="text-xs text-gray-400 space-y-1">
                    <p>Zone: {worker.zone || 'Unknown'}</p>
                    <p>Status: {worker.status || 'Unknown'}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Live Vital Signs Dashboard */}
      <div className="bg-gray-800 rounded-lg border border-gray-700">
        <div className="p-4 border-b border-gray-700">
          <h3 className="text-lg font-semibold text-white">Live Vital Signs Dashboard</h3>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {workers.slice(0, 4).map((worker) => (
              <div key={worker.uid} className="bg-gray-700/50 rounded-lg p-4">
                <p className="font-medium text-white mb-3">{worker.displayName || 'Worker'}</p>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Heart Rate</span>
                    <span className="text-white">{worker.heartRate || '--'} bpm</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Temperature</span>
                    <span className="text-white">{worker.temperature || '--'}°C</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">O2 Sat</span>
                    <span className="text-white">{worker.oxygenSaturation || '--'}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Fatigue</span>
                    <span className="text-white">{worker.fatigueLevel || '--'}%</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RealTimeMonitoring;

