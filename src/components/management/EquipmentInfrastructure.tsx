import { Settings, Activity, Wifi, AlertCircle } from 'lucide-react';

const EquipmentInfrastructure = () => {
  // Mock data - replace with Firebase data
  const equipment = [
    { id: '1', name: 'Gas Sensor A1', status: 'operational', health: 95 },
    { id: '2', name: 'Gas Sensor B2', status: 'warning', health: 65 },
    { id: '3', name: 'Camera Zone 1', status: 'operational', health: 98 },
    { id: '4', name: 'Network Router', status: 'operational', health: 100 },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'operational':
        return 'text-green-400';
      case 'warning':
        return 'text-yellow-400';
      case 'critical':
        return 'text-red-400';
      default:
        return 'text-gray-400';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white">Equipment & Infrastructure</h2>
      </div>

      {/* System Health Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-400">Network Status</p>
              <p className="text-2xl font-bold text-green-400 mt-1">Online</p>
            </div>
            <Wifi className="w-8 h-8 text-green-400" />
          </div>
        </div>
        <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-400">Active Sensors</p>
              <p className="text-2xl font-bold text-white mt-1">24/25</p>
            </div>
            <Activity className="w-8 h-8 text-primary-400" />
          </div>
        </div>
        <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-400">Cameras</p>
              <p className="text-2xl font-bold text-white mt-1">8/8</p>
            </div>
            <Settings className="w-8 h-8 text-blue-400" />
          </div>
        </div>
        <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-400">Alerts</p>
              <p className="text-2xl font-bold text-yellow-400 mt-1">2</p>
            </div>
            <AlertCircle className="w-8 h-8 text-yellow-400" />
          </div>
        </div>
      </div>

      {/* Equipment List */}
      <div className="bg-gray-800 rounded-lg border border-gray-700">
        <div className="p-4 border-b border-gray-700">
          <h3 className="text-lg font-semibold text-white">Equipment Status</h3>
        </div>
        <div className="p-4 space-y-3">
          {equipment.map((item) => (
            <div key={item.id} className="bg-gray-700/50 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <p className="font-medium text-white">{item.name}</p>
                <span className={`text-sm font-medium ${getStatusColor(item.status)}`}>
                  {item.status}
                </span>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-gray-400">Health</span>
                    <span className="text-xs text-white">{item.health}%</span>
                  </div>
                  <div className="w-full bg-gray-600 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full ${
                        item.health >= 80
                          ? 'bg-green-500'
                          : item.health >= 60
                          ? 'bg-yellow-500'
                          : 'bg-red-500'
                      }`}
                      style={{ width: `${item.health}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default EquipmentInfrastructure;

