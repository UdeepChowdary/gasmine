import { User } from '@/types';
import { ShieldCheck, User as UserIcon, Mail } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface WorkerCardProps {
  worker: User & { [key: string]: any }; // Allow extra mock properties for now
}

const WorkerCard: React.FC<WorkerCardProps> = ({ worker }) => {
  const navigate = useNavigate();
  const complianceRate = Math.floor(Math.random() * (100 - 85 + 1)) + 85; // Mock compliance rate

  return (
    <div className="bg-gray-800 rounded-lg border border-gray-700 p-4 transform transition-transform hover:scale-105 hover:border-primary-500">
      <div className="flex items-center gap-4 mb-4">
        <div className="w-12 h-12 bg-gray-700 rounded-full flex items-center justify-center">
          <UserIcon className="w-6 h-6 text-gray-400" />
        </div>
        <div>
          <h3 className="font-bold text-lg text-white">{worker.displayName}</h3>
          <p className="text-sm text-gray-400 capitalize">{worker.role}</p>
        </div>
      </div>

      <div className="space-y-2 text-sm">
        <div className="flex items-center gap-2 text-gray-300">
          <Mail className="w-4 h-4 text-gray-500" />
          <span>{worker.email}</span>
        </div>
        <div className="flex items-center gap-2 text-gray-300">
          <ShieldCheck className="w-4 h-4 text-gray-500" />
          <span>Compliance: <span className="font-bold text-green-400">{complianceRate}%</span></span>
        </div>
      </div>

      <button 
        onClick={() => navigate(`/management/workers/${worker.uid}`)}
        className="w-full mt-4 bg-primary-600 hover:bg-primary-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
      >
        View Details
      </button>
    </div>
  );
};

export default WorkerCard;
