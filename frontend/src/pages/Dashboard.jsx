import React, { useState, useEffect } from 'react';
import SlidingCards from '../components/SlidingCards';
import SummaryMetrics from '../components/SummaryMetrics';
import MetricsGraphs from '../components/MetricsGraphs';
import ComparisonGrid from '../components/ComparisonGrid';

const Dashboard = () => {
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        // TODO: Connect to the backend API when ready.
        // const response = await fetch('http://localhost:8000/api/dashboard');
        // const data = await response.json();
        // setDashboardData(data);

        // Using mock data for now
        const mockData = {
          branchSummary: [
            { id: 1, branch: 'Nagpur', employees: 245, active: 220, onLeave: 25, color: 'bg-blue-500' },
            { id: 2, branch: 'Mumbai', employees: 389, active: 356, onLeave: 33, color: 'bg-emerald-500' },
            { id: 3, branch: 'Pune', employees: 198, active: 185, onLeave: 13, color: 'bg-purple-500' }
          ],
          metrics: {
            totalEmployees: 832,
            activeEmployees: 761,
            onLeave: 71,
            newHires: 28,
            attendance: 91.5,
            satisfaction: 87.3
          },
          chartData: {
            attendanceTrend: [
              { month: 'Jan', attendance: 88.2 },
              { month: 'Feb', attendance: 90.1 },
              { month: 'Mar', attendance: 89.5 },
              { month: 'Apr', attendance: 91.8 },
              { month: 'May', attendance: 93.2 },
              { month: 'Jun', attendance: 91.5 }
            ],
            departmentDistribution: [
              { department: 'Engineering', count: 312, percentage: 37.5 },
              { department: 'Sales', count: 186, percentage: 22.4 },
              { department: 'Marketing', count: 124, percentage: 14.9 },
              { department: 'HR', count: 89, percentage: 10.7 },
              { department: 'Finance', count: 121, percentage: 14.5 }
            ]
          },
          comparison: {
            thisMonth: { attendance: 91.5, productivity: 94.2, satisfaction: 87.3 },
            lastMonth: { attendance: 89.8, productivity: 91.7, satisfaction: 85.1 },
            growth: { attendance: 1.7, productivity: 2.5, satisfaction: 2.2 }
          }
        };
        
        setTimeout(() => {
          setDashboardData(mockData);
          setLoading(false);
        }, 1000);
        
      } catch (err) {
        setError('Failed to load dashboard data');
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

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
          <div className="text-red-600 text-xl mb-2">Error Loading Dashboard</div>
          <div className="text-gray-600">{error}</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard</h1>
          <p className="text-gray-600">Welcome back! Here's what's happening at your organization today.</p>
        </div>

        {/* Sliding Cards */}
        <div className="mb-8">
          <SlidingCards branchData={dashboardData.branchSummary} />
        </div>

        {/* Summary Metrics */}
        <div className="mb-8">
          <SummaryMetrics metrics={dashboardData.metrics} />
        </div>

        {/* Charts and Graphs */}
        <div className="mb-8">
          <MetricsGraphs chartData={dashboardData.chartData} />
        </div>

        {/* Comparison Grid */}
        <div className="mb-8">
          <ComparisonGrid comparison={dashboardData.comparison} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;