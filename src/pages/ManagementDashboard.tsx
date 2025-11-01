import { Routes, Route } from 'react-router-dom';
import ManagementLayout from '@/layouts/ManagementLayout';
import RealTimeMonitoring from '@/components/management/RealTimeMonitoring';
import ComplianceManagement from '@/components/management/ComplianceManagement';
import RiskAnalytics from '@/components/management/RiskAnalytics';
import EmergencyResponse from '@/components/management/EmergencyResponse';
import Reporting from '@/components/management/Reporting';
import WorkerManagement from '@/components/management/WorkerManagement';
import WorkerProfilePage from '@/components/management/WorkerProfilePage';
import EquipmentInfrastructure from '@/components/management/EquipmentInfrastructure';

const ManagementDashboard = () => {
  return (
    <ManagementLayout>
      <Routes>
        <Route index element={<RealTimeMonitoring />} />
        <Route path="compliance" element={<ComplianceManagement />} />
        <Route path="analytics" element={<RiskAnalytics />} />
        <Route path="emergency" element={<EmergencyResponse />} />
        <Route path="reporting" element={<Reporting />} />
        <Route path="workers" element={<WorkerManagement />} />
        <Route path="workers/:workerId" element={<WorkerProfilePage />} />
        <Route path="equipment" element={<EquipmentInfrastructure />} />
      </Routes>
    </ManagementLayout>
  );
};

export default ManagementDashboard;

