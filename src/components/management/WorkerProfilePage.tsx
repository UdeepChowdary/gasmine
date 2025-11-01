import { useParams, Link } from 'react-router-dom';
import { useUser } from '@/hooks/useUser';
import LoadingSpinner from '@/components/common/LoadingSpinner';
import { AlertTriangle, ChevronLeft, User, Mail, ShieldCheck, Heart, Thermometer, Wind } from 'lucide-react';

const WorkerProfilePage = () => {
  const { workerId } = useParams<{ workerId: string }>();
  const { user, loading, error } = useUser(workerId);

  if (loading) {
    return <LoadingSpinner />;
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center h-full bg-red-500/10 border border-red-500 rounded-lg p-8">
        <AlertTriangle className="w-16 h-16 text-red-400 mb-4" />
        <p className="text-red-400 text-xl">{error}</p>
      </div>
    );
  }

  if (!user) {
    return null; // Or a more specific 'not found' component
  }

  return (
    <div className="space-y-6">
      <div>
        <Link to="/management/workers" className="flex items-center gap-2 text-primary-400 hover:text-primary-300 mb-4">
          <ChevronLeft className="w-5 h-5" />
          Back to Worker Management
        </Link>
        <h2 className="text-3xl font-bold text-white">Worker Profile</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Profile Details */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-gray-800 rounded-lg border border-gray-700 p-6">
            <div className="flex flex-col items-center">
              <div className="w-24 h-24 bg-gray-700 rounded-full flex items-center justify-center mb-4">
                <User className="w-12 h-12 text-gray-400" />
              </div>
              <h3 className="text-2xl font-bold text-white">{user.displayName}</h3>
              <p className="text-md text-gray-400 capitalize">{user.role}</p>
            </div>
            <div className="mt-6 space-y-3 text-sm">
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-gray-500" />
                <span className="text-gray-300">{user.email}</span>
              </div>
              <div className="flex items-center gap-3">
                <ShieldCheck className="w-5 h-5 text-gray-500" />
                <span className="text-gray-300">Compliance: <span className="font-bold text-green-400">98%</span></span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Vitals and History */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-gray-800 rounded-lg border border-gray-700 p-6">
            <h4 className="text-xl font-bold text-white mb-4">Live Vital Signs</h4>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center">
                <Heart className="w-8 h-8 text-red-400 mx-auto mb-2" />
                <p className="text-2xl font-bold text-white">78 <span className="text-sm text-gray-400">bpm</span></p>
                <p className="text-xs text-gray-500">Heart Rate</p>
              </div>
              <div className="text-center">
                <Thermometer className="w-8 h-8 text-blue-400 mx-auto mb-2" />
                <p className="text-2xl font-bold text-white">36.8 <span className="text-sm text-gray-400">°C</span></p>
                <p className="text-xs text-gray-500">Temperature</p>
              </div>
              <div className="text-center">
                <Wind className="w-8 h-8 text-green-400 mx-auto mb-2" />
                <p className="text-2xl font-bold text-white">98 <span className="text-sm text-gray-400">%</span></p>
                <p className="text-xs text-gray-500">O2 Saturation</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WorkerProfilePage;
