import React, { useState } from 'react';
import { BarChart3, PieChart, TrendingUp, Calendar } from 'lucide-react';

const MetricsGraphs = ({ chartData }) => {
  const [activeChart, setActiveChart] = useState('attendance');

  const AttendanceTrendChart = () => {
    const maxAttendance = Math.max(...chartData.attendanceTrend.map(item => item.attendance));
    
    return (
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Attendance Trend</h3>
            <p className="text-sm text-gray-600">Monthly attendance rates</p>
          </div>
          <TrendingUp className="h-6 w-6 text-blue-500" />
        </div>
        
        <div className="space-y-4">
          {chartData.attendanceTrend.map((item, index) => {
            const percentage = (item.attendance / maxAttendance) * 100;
            
            return (
              <div key={index} className="flex items-center space-x-4">
                <div className="w-12 text-sm font-medium text-gray-600">
                  {item.month}
                </div>
                <div className="flex-1 bg-gray-200 rounded-full h-4 relative">
                  <div 
                    className="bg-gradient-to-r from-blue-500 to-blue-600 h-4 rounded-full transition-all duration-1000 ease-out flex items-center justify-end pr-2"
                    style={{ width: `${percentage}%` }}
                  >
                    <span className="text-xs text-white font-medium">
                      {item.attendance}%
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        
        <div className="mt-6 pt-4 border-t border-gray-200">
          <div className="flex justify-between text-sm text-gray-600">
            <span>Average: {(chartData.attendanceTrend.reduce((sum, item) => sum + item.attendance, 0) / chartData.attendanceTrend.length).toFixed(1)}%</span>
            <span>Trend: +2.3% from last quarter</span>
          </div>
        </div>
      </div>
    );
  };

  const DepartmentDistributionChart = () => {
    const colors = [
      'bg-blue-500',
      'bg-green-500',
      'bg-purple-500',
      'bg-orange-500',
      'bg-pink-500'
    ];
    
    return (
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Department Distribution</h3>
            <p className="text-sm text-gray-600">Employee count by department</p>
          </div>
          <PieChart className="h-6 w-6 text-purple-500" />
        </div>
        
        <div className="space-y-4">
          {chartData.departmentDistribution.map((dept, index) => (
            <div key={index} className="flex items-center justify-between">
              <div className="flex items-center space-x-3 flex-1">
                <div className={`w-4 h-4 ${colors[index]} rounded-full`}></div>
                <span className="text-sm font-medium text-gray-700">
                  {dept.department}
                </span>
              </div>
              
              <div className="flex items-center space-x-4">
                <div className="w-32 bg-gray-200 rounded-full h-2">
                  <div 
                    className={`${colors[index]} h-2 rounded-full transition-all duration-1000 ease-out`}
                    style={{ width: `${dept.percentage}%` }}
                  ></div>
                </div>
                
                <div className="text-right min-w-0">
                  <div className="text-sm font-bold text-gray-900">
                    {dept.count}
                  </div>
                  <div className="text-xs text-gray-500">
                    {dept.percentage}%
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-6 pt-4 border-t border-gray-200">
          <div className="text-center">
            <div className="text-2xl font-bold text-gray-900 mb-1">
              {chartData.departmentDistribution.reduce((sum, dept) => sum + dept.count, 0)}
            </div>
            <div className="text-sm text-gray-600">Total Employees</div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Analytics & Insights</h2>
        
        <div className="flex space-x-2">
          <button
            onClick={() => setActiveChart('attendance')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
              activeChart === 'attendance'
                ? 'bg-blue-500 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            <TrendingUp className="h-4 w-4 inline mr-2" />
            Attendance
          </button>
          <button
            onClick={() => setActiveChart('departments')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
              activeChart === 'departments'
                ? 'bg-purple-500 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            <PieChart className="h-4 w-4 inline mr-2" />
            Departments
          </button>
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <AttendanceTrendChart />
        <DepartmentDistributionChart />
      </div>
      
      {/* Additional Insights Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6 border border-blue-200">
          <div className="flex items-center justify-between mb-4">
            <BarChart3 className="h-8 w-8 text-blue-600" />
            <div className="text-right">
              <div className="text-2xl font-bold text-blue-600">92.4%</div>
              <div className="text-sm text-blue-500">Peak Attendance</div>
            </div>
          </div>
          <h4 className="font-semibold text-blue-700 mb-2">Best Performance</h4>
          <p className="text-sm text-blue-600">Highest attendance recorded in May</p>
        </div>
        
        <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-6 border border-green-200">
          <div className="flex items-center justify-between mb-4">
            <TrendingUp className="h-8 w-8 text-green-600" />
            <div className="text-right">
              <div className="text-2xl font-bold text-green-600">+5.2%</div>
              <div className="text-sm text-green-500">Growth</div>
            </div>
          </div>
          <h4 className="font-semibold text-green-700 mb-2">Improvement Trend</h4>
          <p className="text-sm text-green-600">Consistent growth over 6 months</p>
        </div>
        
        <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-6 border border-purple-200">
          <div className="flex items-center justify-between mb-4">
            <Calendar className="h-8 w-8 text-purple-600" />
            <div className="text-right">
              <div className="text-2xl font-bold text-purple-600">97%</div>
              <div className="text-sm text-purple-500">This Week</div>
            </div>
          </div>
          <h4 className="font-semibold text-purple-700 mb-2">Current Week</h4>
          <p className="text-sm text-purple-600">Excellent weekly performance</p>
        </div>
      </div>
    </div>
  );
};

export default MetricsGraphs;