import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Download, Filter, Search } from 'lucide-react';
import BranchInfo from '../components/BranchInfo';
import DetailedMetricsTable from '../components/DetailedMetricsTable';
import GraphicalVisualizations from '../components/GraphicalVisualizations';

const BranchDetails = () => {
  const { branchId } = useParams();
  const navigate = useNavigate();
  const [branchData, setBranchData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedPeriod, setSelectedPeriod] = useState('monthly');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchBranchDetails = async () => {
      try {
        setLoading(true);
        // TODO: Connect to the backend API when ready.
        // const response = await fetch(`http://localhost:8000/api/branch-details/${branchId}`);
        // const data = await response.json();
        // setBranchData(data);

        // Using mock data for now
        const mockData = {
          branchInfo: {
            id: branchId || '1',
            name: branchId === '2' ? 'Mumbai' : branchId === '3' ? 'Pune' : 'Nagpur',
            address: branchId === '2' ? 'Andheri East, Mumbai, MH 400069' : branchId === '3' ? 'Hinjewadi, Pune, MH 411057' : 'Civil Lines, Nagpur, MH 440001',
            manager: branchId === '2' ? 'Priya Sharma' : branchId === '3' ? 'Rajesh Kumar' : 'Amit Patel',
            establishedDate: branchId === '2' ? '2018-03-15' : branchId === '3' ? '2020-01-10' : '2015-06-20',
            totalEmployees: branchId === '2' ? 389 : branchId === '3' ? 198 : 245,
            activeToday: branchId === '2' ? 356 : branchId === '3' ? 185 : 220,
            departments: branchId === '2' ? 8 : branchId === '3' ? 6 : 7,
            contactNumber: branchId === '2' ? '+91 98765 43210' : branchId === '3' ? '+91 98765 43211' : '+91 98765 43212',
            email: branchId === '2' ? 'mumbai@company.com' : branchId === '3' ? 'pune@company.com' : 'nagpur@company.com'
          },
          metricsData: {
            employees: [
              { id: 1, name: 'John Doe', department: 'Engineering', position: 'Senior Developer', attendance: 95.2, hoursWorked: 168, status: 'Present', checkIn: '09:15', checkOut: '18:30' },
              { id: 2, name: 'Jane Smith', department: 'Marketing', position: 'Marketing Manager', attendance: 92.8, hoursWorked: 162, status: 'Present', checkIn: '09:00', checkOut: '18:15' },
              { id: 3, name: 'Mike Johnson', department: 'Sales', position: 'Sales Executive', attendance: 88.5, hoursWorked: 156, status: 'On Leave', checkIn: '-', checkOut: '-' },
              { id: 4, name: 'Sarah Wilson', department: 'HR', position: 'HR Specialist', attendance: 97.1, hoursWorked: 172, status: 'Present', checkIn: '08:45', checkOut: '18:45' },
              { id: 5, name: 'David Brown', department: 'Finance', position: 'Financial Analyst', attendance: 89.3, hoursWorked: 158, status: 'Present', checkIn: '09:30', checkOut: '18:00' },
              { id: 6, name: 'Lisa Garcia', department: 'Engineering', position: 'UI/UX Designer', attendance: 94.7, hoursWorked: 166, status: 'Present', checkIn: '09:10', checkOut: '18:20' },
              { id: 7, name: 'Tom Anderson', department: 'Operations', position: 'Operations Manager', attendance: 91.4, hoursWorked: 164, status: 'Present', checkIn: '08:30', checkOut: '18:30' },
              { id: 8, name: 'Emily Davis', department: 'Marketing', position: 'Content Writer', attendance: 93.6, hoursWorked: 165, status: 'Present', checkIn: '09:20', checkOut: '18:10' }
            ],
            summary: {
              averageAttendance: 92.8,
              totalHours: 1311,
              presentCount: 7,
              onLeaveCount: 1,
              lateArrivals: 2,
              earlyDepartures: 1
            }
          },
          visualizationData: {
            attendanceTrend: [
              { date: '2024-01-01', attendance: 89.2 },
              { date: '2024-01-02', attendance: 91.5 },
              { date: '2024-01-03', attendance: 88.7 },
              { date: '2024-01-04', attendance: 93.1 },
              { date: '2024-01-05', attendance: 90.8 },
              { date: '2024-01-06', attendance: 94.2 },
              { date: '2024-01-07', attendance: 92.6 }
            ],
            departmentStats: [
              { department: 'Engineering', present: 45, total: 52, percentage: 86.5 },
              { department: 'Sales', present: 28, total: 35, percentage: 80.0 },
              { department: 'Marketing', present: 22, total: 25, percentage: 88.0 },
              { department: 'HR', present: 15, total: 18, percentage: 83.3 },
              { department: 'Finance', present: 18, total: 22, percentage: 81.8 },
              { department: 'Operations', present: 12, total: 15, percentage: 80.0 }
            ],
            hourlyPattern: [
              { hour: '08:00', checkins: 12 },
              { hour: '09:00', checkins: 45 },
              { hour: '09:30', checkins: 38 },
              { hour: '10:00', checkins: 15 },
              { hour: '10:30', checkins: 8 },
              { hour: '11:00', checkins: 3 }
            ]
          }
        };
        
        setTimeout(() => {
          setBranchData(mockData);
          setLoading(false);
        }, 1000);
        
      } catch (err) {
        setError('Failed to load branch details');
        setLoading(false);
      }
    };

    fetchBranchDetails();
  }, [branchId]);

  const handleExportData = () => {
    // TODO: Implement export functionality
    console.log('Exporting branch data...');
  };

  const handleBackToDashboard = () => {
    navigate('/dashboard');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-600 text-xl mb-2">Error Loading Branch Details</div>
          <div className="text-gray-600 mb-4">{error}</div>
          <button
            onClick={handleBackToDashboard}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <button
              onClick={handleBackToDashboard}
              className="flex items-center text-gray-600 hover:text-gray-900 transition-colors"
            >
              <ArrowLeft className="h-5 w-5 mr-2" />
              Back to Dashboard
            </button>
            
            <div className="flex items-center space-x-3">
              <div className="flex items-center space-x-2">
                <Filter className="h-5 w-5 text-gray-400" />
                <select
                  value={selectedPeriod}
                  onChange={(e) => setSelectedPeriod(e.target.value)}
                  className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="daily">Daily</option>
                  <option value="weekly">Weekly</option>
                  <option value="monthly">Monthly</option>
                  <option value="quarterly">Quarterly</option>
                </select>
              </div>
              
              <button
                onClick={handleExportData}
                className="flex items-center bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
              >
                <Download className="h-4 w-4 mr-2" />
                Export
              </button>
            </div>
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                {branchData.branchInfo.name} Branch Details
              </h1>
              <p className="text-gray-600">Comprehensive overview of branch performance and staff metrics</p>
            </div>
            
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search employees..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 w-64"
              />
            </div>
          </div>
        </div>

        {/* Branch Information */}
        <div className="mb-8">
          <BranchInfo branchInfo={branchData.branchInfo} />
        </div>

        {/* Graphical Visualizations */}
        <div className="mb-8">
          <GraphicalVisualizations 
            visualizationData={branchData.visualizationData}
            selectedPeriod={selectedPeriod}
          />
        </div>

        {/* Detailed Metrics Table */}
        <div className="mb-8">
          <DetailedMetricsTable 
            metricsData={branchData.metricsData}
            searchTerm={searchTerm}
          />
        </div>
      </div>
    </div>
  );
};

export default BranchDetails;