import { Routes, Route } from 'react-router-dom';
import WorkerLayout from '@/layouts/WorkerLayout';
import PersonalSafetyStatus from '@/components/worker/PersonalSafetyStatus';
import AlertsNotifications from '@/components/worker/AlertsNotifications';
import PersonalHistory from '@/components/worker/PersonalHistory';
import Communication from '@/components/worker/Communication';

const WorkerDashboard = () => {
  return (
    <WorkerLayout>
      <Routes>
        <Route index element={<PersonalSafetyStatus />} />
        <Route path="alerts" element={<AlertsNotifications />} />
        <Route path="history" element={<PersonalHistory />} />
        <Route path="communication" element={<Communication />} />
      </Routes>
    </WorkerLayout>
  );
};

export default WorkerDashboard;

