import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const RiskAnalytics = () => {
  // Mock data - replace with Firebase data
  const riskData = [
    { zone: 'Zone A', risk: 85, violations: 12 },
    { zone: 'Zone B', risk: 65, violations: 5 },
    { zone: 'Zone C', risk: 90, violations: 18 },
    { zone: 'Zone D', risk: 55, violations: 3 },
    { zone: 'Zone E', risk: 75, violations: 8 },
  ];

  const trendData = [
    { date: 'Mon', risk: 70, compliance: 92 },
    { date: 'Tue', risk: 65, compliance: 95 },
    { date: 'Wed', risk: 72, compliance: 90 },
    { date: 'Thu', risk: 68, compliance: 94 },
    { date: 'Fri', risk: 75, compliance: 88 },
  ];

  const fatigueData = [
    { worker: 'Worker 1', fatigue: 35, stress: 40 },
    { worker: 'Worker 2', fatigue: 50, stress: 55 },
    { worker: 'Worker 3', fatigue: 28, stress: 30 },
    { worker: 'Worker 4', fatigue: 65, stress: 70 },
    { worker: 'Worker 5', fatigue: 42, stress: 45 },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white">Risk Analytics</h2>
      </div>

      {/* High-Risk Zones */}
      <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
        <h3 className="text-xl font-semibold text-white mb-4">Zone Risk Assessment</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={riskData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis dataKey="zone" stroke="#9CA3AF" />
            <YAxis stroke="#9CA3AF" />
            <Tooltip
              contentStyle={{ backgroundColor: '#1F2937', border: '1px solid #374151' }}
            />
            <Legend />
            <Bar dataKey="risk" fill="#EF4444" name="Risk Score" />
            <Bar dataKey="violations" fill="#F97316" name="Violations" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Safety Trends */}
      <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
        <h3 className="text-xl font-semibold text-white mb-4">Safety Trends</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={trendData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis dataKey="date" stroke="#9CA3AF" />
            <YAxis stroke="#9CA3AF" />
            <Tooltip
              contentStyle={{ backgroundColor: '#1F2937', border: '1px solid #374151' }}
            />
            <Legend />
            <Line
              type="monotone"
              dataKey="risk"
              stroke="#EF4444"
              strokeWidth={2}
              name="Risk Level"
            />
            <Line
              type="monotone"
              dataKey="compliance"
              stroke="#10B981"
              strokeWidth={2}
              name="Compliance %"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Fatigue & Stress Analytics */}
      <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
        <h3 className="text-xl font-semibold text-white mb-4">Fatigue & Stress Levels</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={fatigueData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis dataKey="worker" stroke="#9CA3AF" />
            <YAxis stroke="#9CA3AF" />
            <Tooltip
              contentStyle={{ backgroundColor: '#1F2937', border: '1px solid #374151' }}
            />
            <Legend />
            <Bar dataKey="fatigue" fill="#FBBF24" name="Fatigue Level" />
            <Bar dataKey="stress" fill="#F97316" name="Stress Level" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* High-Risk Workers */}
      <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
        <h3 className="text-xl font-semibold text-white mb-4">High-Risk Workers</h3>
        <div className="space-y-3">
          {fatigueData
            .filter((w) => w.fatigue > 50 || w.stress > 50)
            .map((worker) => (
              <div key={worker.worker} className="bg-red-500/10 border border-red-500/50 rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <p className="font-medium text-white">{worker.worker}</p>
                  <div className="flex gap-4 text-sm">
                    <span className="text-yellow-400">Fatigue: {worker.fatigue}%</span>
                    <span className="text-orange-400">Stress: {worker.stress}%</span>
                  </div>
                </div>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
};

export default RiskAnalytics;

