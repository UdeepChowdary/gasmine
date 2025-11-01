import { useEffect, useState } from 'react';
import { collection, query, where, onSnapshot, orderBy, limit } from 'firebase/firestore';
import { db } from '@/firebase/config';
import { useAuthStore } from '@/store/authStore';
import { PPECompliance, VitalSigns, EnvironmentalData, SafetyScore } from '@/types';
import { Shield, Heart, Thermometer, Wind, Activity, TrendingUp } from 'lucide-react';

const PersonalSafetyStatus = () => {
  const { user } = useAuthStore();
  const [ppeStatus, setPPEStatus] = useState<PPECompliance | null>(null);
  const [vitalSigns, setVitalSigns] = useState<VitalSigns | null>(null);
  const [environmental, setEnvironmental] = useState<EnvironmentalData | null>(null);
  const [safetyScore, setSafetyScore] = useState<SafetyScore | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;

    // Subscribe to PPE compliance
    const ppeQuery = query(
      collection(db, 'ppeCompliance'),
      where('workerId', '==', user.uid),
      orderBy('timestamp', 'desc'),
      limit(1)
    );

    const ppeUnsubscribe = onSnapshot(ppeQuery, (snapshot) => {
      if (!snapshot.empty) {
        const doc = snapshot.docs[0];
        setPPEStatus({
          ...doc.data(),
          timestamp: doc.data().timestamp?.toDate() || new Date(),
        } as PPECompliance);
      }
      setLoading(false);
    });

    // Subscribe to vital signs
    const vitalQuery = query(
      collection(db, 'vitalSigns'),
      where('workerId', '==', user.uid),
      orderBy('timestamp', 'desc'),
      limit(1)
    );

    const vitalUnsubscribe = onSnapshot(vitalQuery, (snapshot) => {
      if (!snapshot.empty) {
        const doc = snapshot.docs[0];
        setVitalSigns({
          ...doc.data(),
          timestamp: doc.data().timestamp?.toDate() || new Date(),
        } as VitalSigns);
      }
    });

    // Subscribe to safety score
    const scoreQuery = query(
      collection(db, 'safetyScores'),
      where('workerId', '==', user.uid),
      orderBy('lastUpdated', 'desc'),
      limit(1)
    );

    const scoreUnsubscribe = onSnapshot(scoreQuery, (snapshot) => {
      if (!snapshot.empty) {
        const doc = snapshot.docs[0];
        setSafetyScore({
          ...doc.data(),
          lastUpdated: doc.data().lastUpdated?.toDate() || new Date(),
        } as SafetyScore);
      }
    });

    return () => {
      ppeUnsubscribe();
      vitalUnsubscribe();
      scoreUnsubscribe();
    };
  }, [user]);

  const ppeItems = [
    { key: 'helmet', label: 'Helmet' },
    { key: 'capLamp', label: 'Cap Lamp' },
    { key: 'safetyBoots', label: 'Safety Boots' },
    { key: 'reflectiveVest', label: 'Reflective Vest' },
    { key: 'gasDetector', label: 'Gas Detector' },
    { key: 'selfRescuer', label: 'Self-Rescuer' },
  ];

  const isCompliant = ppeStatus?.status === 'compliant';

  if (loading) {
    return <div className="text-white">Loading...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white">Personal Safety Status</h2>
        <div className={`px-4 py-2 rounded-lg ${isCompliant ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
          {isCompliant ? 'Compliant' : 'Non-Compliant'}
        </div>
      </div>

      {/* PPE Compliance Status */}
      <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
        <div className="flex items-center gap-3 mb-4">
          <Shield className="w-6 h-6 text-primary-400" />
          <h3 className="text-xl font-semibold text-white">PPE Compliance</h3>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {ppeItems.map((item) => {
            const isWorn = ppeStatus?.items[item.key as keyof typeof ppeStatus.items] ?? false;
            return (
              <div
                key={item.key}
                className={`p-4 rounded-lg border ${
                  isWorn
                    ? 'bg-green-500/10 border-green-500/50'
                    : 'bg-red-500/10 border-red-500/50'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-300 text-sm">{item.label}</span>
                  <div
                    className={`w-3 h-3 rounded-full ${
                      isWorn ? 'bg-green-500' : 'bg-red-500'
                    }`}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Vital Signs */}
      <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
        <div className="flex items-center gap-3 mb-4">
          <Activity className="w-6 h-6 text-primary-400" />
          <h3 className="text-xl font-semibold text-white">Vital Signs</h3>
        </div>
        {vitalSigns ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-gray-700/50 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <Heart className="w-5 h-5 text-red-400" />
                <span className="text-gray-400 text-sm">Heart Rate</span>
              </div>
              <p className="text-2xl font-bold text-white">{vitalSigns.heartRate}</p>
              <p className="text-xs text-gray-500">bpm</p>
            </div>
            <div className="bg-gray-700/50 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <Thermometer className="w-5 h-5 text-orange-400" />
                <span className="text-gray-400 text-sm">Temperature</span>
              </div>
              <p className="text-2xl font-bold text-white">{vitalSigns.temperature.toFixed(1)}</p>
              <p className="text-xs text-gray-500">°C</p>
            </div>
            <div className="bg-gray-700/50 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <Wind className="w-5 h-5 text-blue-400" />
                <span className="text-gray-400 text-sm">O2 Saturation</span>
              </div>
              <p className="text-2xl font-bold text-white">{vitalSigns.oxygenSaturation}</p>
              <p className="text-xs text-gray-500">%</p>
            </div>
            <div className="bg-gray-700/50 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="w-5 h-5 text-yellow-400" />
                <span className="text-gray-400 text-sm">Fatigue</span>
              </div>
              <p className="text-2xl font-bold text-white">{vitalSigns.fatigueLevel}</p>
              <p className="text-xs text-gray-500">%</p>
            </div>
          </div>
        ) : (
          <p className="text-gray-400">No vital signs data available</p>
        )}
      </div>

      {/* Safety Score */}
      {safetyScore && (
        <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-semibold text-white">Safety Score</h3>
            <div className="text-4xl font-bold text-primary-400">{safetyScore.score}</div>
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-gray-400">Compliance Rate</span>
              <span className="text-white font-medium">{safetyScore.factors.complianceRate}%</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-400">Health Status</span>
              <span className="text-white font-medium">{safetyScore.factors.healthStatus}%</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-400">Training Completion</span>
              <span className="text-white font-medium">{safetyScore.factors.trainingCompletion}%</span>
            </div>
          </div>
        </div>
      )}

      {/* Environmental Data Placeholder */}
      <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
        <h3 className="text-xl font-semibold text-white mb-4">Environmental Data</h3>
        <p className="text-gray-400">Location-based environmental data will be displayed here</p>
      </div>
    </div>
  );
};

export default PersonalSafetyStatus;

