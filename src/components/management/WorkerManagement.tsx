import { useState } from 'react';
import { Search, AlertTriangle } from 'lucide-react';
import { useUsers } from '@/hooks/useUsers';
import WorkerCard from './WorkerCard';
import LoadingSpinner from '@/components/common/LoadingSpinner';

const WorkerManagement = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const { users, loading, error } = useUsers();

  const filteredUsers = users.filter(
    (user) =>
      user.displayName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white">Worker Management</h2>
      </div>

      {/* Search */}
      <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search workers by name or email..."
            className="w-full pl-10 pr-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        </div>
      </div>

      {/* Worker Grid */}
      <div>
        {loading ? (
          <div className="flex justify-center items-center h-64">
            <LoadingSpinner />
          </div>
        ) : error ? (
          <div className="flex flex-col items-center justify-center h-64 bg-red-500/10 border border-red-500 rounded-lg">
            <AlertTriangle className="w-12 h-12 text-red-400 mb-4" />
            <p className="text-red-400 text-lg">{error}</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredUsers.map((user) => (
              <WorkerCard key={user.uid} worker={user} />
            ))}
          </div>
        )}
      </div>
    </div>
  );

};

export default WorkerManagement;

