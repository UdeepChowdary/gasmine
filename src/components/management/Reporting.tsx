import { useState } from 'react';
import { FileText, Download, Calendar } from 'lucide-react';

const Reporting = () => {
  const [reportType, setReportType] = useState<'daily' | 'weekly' | 'monthly'>('daily');

  const handleGenerateReport = () => {
    // In production, this would generate and download a PDF/Excel report
    alert(`Generating ${reportType} report...`);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white">Reporting & Documentation</h2>
      </div>

      {/* Report Generation */}
      <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
        <div className="flex items-center gap-3 mb-4">
          <FileText className="w-6 h-6 text-primary-400" />
          <h3 className="text-xl font-semibold text-white">Generate Reports</h3>
        </div>
        <div className="flex gap-4 items-end">
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-300 mb-2">Report Type</label>
            <select
              value={reportType}
              onChange={(e) => setReportType(e.target.value as any)}
              className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="daily">Daily Report</option>
              <option value="weekly">Weekly Report</option>
              <option value="monthly">Monthly Report</option>
            </select>
          </div>
          <button
            onClick={handleGenerateReport}
            className="px-6 py-2 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-lg transition-colors flex items-center gap-2"
          >
            <Download className="w-4 h-4" />
            Generate & Download
          </button>
        </div>
      </div>

      {/* Report Templates */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
          <Calendar className="w-8 h-8 text-primary-400 mb-4" />
          <h3 className="text-lg font-semibold text-white mb-2">Compliance Report</h3>
          <p className="text-sm text-gray-400 mb-4">
            Daily/weekly/monthly PPE compliance statistics and violations
          </p>
          <button className="text-primary-400 hover:text-primary-300 text-sm font-medium">
            View Template →
          </button>
        </div>

        <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
          <FileText className="w-8 h-8 text-primary-400 mb-4" />
          <h3 className="text-lg font-semibold text-white mb-2">Incident Report</h3>
          <p className="text-sm text-gray-400 mb-4">
            Detailed incident reports with root cause analysis
          </p>
          <button className="text-primary-400 hover:text-primary-300 text-sm font-medium">
            View Template →
          </button>
        </div>

        <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
          <FileText className="w-8 h-8 text-primary-400 mb-4" />
          <h3 className="text-lg font-semibold text-white mb-2">Safety Audit</h3>
          <p className="text-sm text-gray-400 mb-4">
            Comprehensive safety audit trails and compliance logs
          </p>
          <button className="text-primary-400 hover:text-primary-300 text-sm font-medium">
            View Template →
          </button>
        </div>
      </div>
    </div>
  );
};

export default Reporting;

