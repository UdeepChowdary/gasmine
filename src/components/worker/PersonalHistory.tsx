import { useState } from 'react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const PersonalHistory = () => {
  const [period, setPeriod] = useState<'daily' | 'weekly' | 'monthly'>('weekly');

  // Mock data - replace with Firebase data
  const complianceData = [
    { date: 'Mon', compliance: 95 },
    { date: 'Tue', compliance: 98 },
    { date: 'Wed', compliance: 92 },
    { date: 'Thu', compliance: 100 },
    { date: 'Fri', compliance: 97 },
    { date: 'Sat', compliance: 99 },
    { date: 'Sun', compliance: 96 },
  ];

  const healthData = [
    { date: 'Mon', heartRate: 72, temperature: 36.5, fatigue: 25 },
    { date: 'Tue', heartRate: 75, temperature: 36.7, fatigue: 30 },
    { date: 'Wed', heartRate: 70, temperature: 36.6, fatigue: 20 },
    { date: 'Thu', heartRate: 73, temperature: 36.5, fatigue: 25 },
    { date: 'Fri', heartRate: 74, temperature: 36.8, fatigue: 35 },
    { date: 'Sat', heartRate: 72, temperature: 36.6, fatigue: 28 },
    { date: 'Sun', heartRate: 71, temperature: 36.5, fatigue: 22 },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white">Personal History & Insights</h2>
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

      {/* Compliance History */}
      <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
        <h3 className="text-xl font-semibold text-white mb-4">Compliance History</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={complianceData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis dataKey="date" stroke="#9CA3AF" />
            <YAxis stroke="#9CA3AF" />
            <Tooltip
              contentStyle={{ backgroundColor: '#1F2937', border: '1px solid #374151' }}
            />
            <Legend />
            <Line
              type="monotone"
              dataKey="compliance"
              stroke="#3B82F6"
              strokeWidth={2}
              name="Compliance %"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Health Trends */}
      <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
        <h3 className="text-xl font-semibold text-white mb-4">Health Trends</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={healthData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis dataKey="date" stroke="#9CA3AF" />
            <YAxis stroke="#9CA3AF" />
            <Tooltip
              contentStyle={{ backgroundColor: '#1F2937', border: '1px solid #374151' }}
            />
            <Legend />
            <Line
              type="monotone"
              dataKey="heartRate"
              stroke="#EF4444"
              strokeWidth={2}
              name="Heart Rate (bpm)"
            />
            <Line
              type="monotone"
              dataKey="temperature"
              stroke="#F97316"
              strokeWidth={2}
              name="Temperature (°C)"
            />
            <Line
              type="monotone"
              dataKey="fatigue"
              stroke="#FBBF24"
              strokeWidth={2}
              name="Fatigue Level (%)"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Training & Achievements */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
          <h3 className="text-xl font-semibold text-white mb-4">Training Progress</h3>
          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-gray-300">PPE Safety Training</span>
                <span className="text-white font-medium">100%</span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-2">
                <div className="bg-green-500 h-2 rounded-full" style={{ width: '100%' }} />
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-gray-300">Emergency Procedures</span>
                <span className="text-white font-medium">85%</span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-2">
                <div className="bg-blue-500 h-2 rounded-full" style={{ width: '85%' }} />
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
          <h3 className="text-xl font-semibold text-white mb-4">Achievements</h3>
          <div className="space-y-3">
            <div className="flex items-center gap-3 p-3 bg-gray-700/50 rounded-lg">
              <div className="w-10 h-10 bg-yellow-500 rounded-full flex items-center justify-center">
                ⭐
              </div>
              <div>
                <p className="text-white font-medium">Perfect Week</p>
                <p className="text-xs text-gray-400">100% compliance this week</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PersonalHistory;

