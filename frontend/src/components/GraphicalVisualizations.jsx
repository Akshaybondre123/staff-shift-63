import React, { useState } from 'react';
import { BarChart3, TrendingUp, PieChart, Clock, Calendar, Users } from 'lucide-react';

const GraphicalVisualizations = ({ visualizationData, selectedPeriod }) => {
  const [activeChart, setActiveChart] = useState('attendance');

  const AttendanceTrendChart = () => {
    const maxAttendance = Math.max(...visualizationData.attendanceTrend.map(item => item.attendance));
    const minAttendance = Math.min(...visualizationData.attendanceTrend.map(item => item.attendance));
    
    return (
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 h-full">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Attendance Trend</h3>
            <p className="text-sm text-gray-600">Daily attendance patterns</p>
          </div>
          <TrendingUp className="h-6 w-6 text-blue-500" />
        </div>
        
        <div className="space-y-3">
          {visualizationData.attendanceTrend.map((item, index) => {
            const percentage = ((item.attendance - minAttendance) / (maxAttendance - minAttendance)) * 100;
            const date = new Date(item.date).toLocaleDateString('en-US', { 
              month: 'short', 
              day: 'numeric' 
            });
            
            return (
              <div key={index} className="flex items-center space-x-4">
                <div className="w-16 text-sm font-medium text-gray-600">
                  {date}
                </div>
                <div className="flex-1 bg-gray-200 rounded-full h-3 relative">
                  <div 
                    className="bg-gradient-to-r from-blue-400 to-blue-600 h-3 rounded-full transition-all duration-1000 ease-out flex items-center justify-end pr-2"
                    style={{ width: `${Math.max(percentage, 10)}%` }}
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
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-lg font-bold text-green-600">{maxAttendance}%</div>
              <div className="text-xs text-gray-500">Highest</div>
            </div>
            <div>
              <div className="text-lg font-bold text-blue-600">
                {(visualizationData.attendanceTrend.reduce((sum, item) => sum + item.attendance, 0) / visualizationData.attendanceTrend.length).toFixed(1)}%
              </div>
              <div className="text-xs text-gray-500">Average</div>
            </div>
            <div>
              <div className="text-lg font-bold text-orange-600">{minAttendance}%</div>
              <div className="text-xs text-gray-500">Lowest</div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const DepartmentStatsChart = () => {
    const colors = [
      { bg: 'bg-blue-500', light: 'bg-blue-100' },
      { bg: 'bg-green-500', light: 'bg-green-100' },
      { bg: 'bg-purple-500', light: 'bg-purple-100' },
      { bg: 'bg-orange-500', light: 'bg-orange-100' },
      { bg: 'bg-pink-500', light: 'bg-pink-100' },
      { bg: 'bg-indigo-500', light: 'bg-indigo-100' }
    ];
    
    return (
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 h-full">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Department Statistics</h3>
            <p className="text-sm text-gray-600">Attendance by department</p>
          </div>
          <PieChart className="h-6 w-6 text-purple-500" />
        </div>
        
        <div className="space-y-4">
          {visualizationData.departmentStats.map((dept, index) => {
            const color = colors[index % colors.length];
            
            return (
              <div key={index} className={`${color.light} rounded-lg p-4 border`}>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <div className={`w-4 h-4 ${color.bg} rounded-full`}></div>
                    <span className="text-sm font-medium text-gray-700">
                      {dept.department}
                    </span>
                  </div>
                  <span className="text-sm font-bold text-gray-900">
                    {dept.percentage}%
                  </span>
                </div>
                
                <div className="flex items-center justify-between text-sm text-gray-600 mb-2">
                  <span>Present: {dept.present}</span>
                  <span>Total: {dept.total}</span>
                </div>
                
                <div className="bg-gray-200 rounded-full h-2">
                  <div 
                    className={`${color.bg} h-2 rounded-full transition-all duration-1000 ease-out`}
                    style={{ width: `${dept.percentage}%` }}
                  ></div>
                </div>
              </div>
            );
          })}
        </div>
        
        <div className="mt-6 pt-4 border-t border-gray-200">
          <div className="text-center">
            <div className="text-2xl font-bold text-gray-900 mb-1">
              {visualizationData.departmentStats.reduce((sum, dept) => sum + dept.present, 0)}
            </div>
            <div className="text-sm text-gray-600">Total Present Today</div>
          </div>
        </div>
      </div>
    );
  };

  const HourlyPatternChart = () => {
    const maxCheckins = Math.max(...visualizationData.hourlyPattern.map(item => item.checkins));
    
    return (
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Check-in Pattern</h3>
            <p className="text-sm text-gray-600">Hourly check-in distribution</p>
          </div>
          <Clock className="h-6 w-6 text-green-500" />
        </div>
        
        <div className="grid grid-cols-6 gap-4">
          {visualizationData.hourlyPattern.map((item, index) => {
            const height = (item.checkins / maxCheckins) * 100;
            
            return (
              <div key={index} className="text-center">
                <div className="h-32 bg-gray-100 rounded-lg flex items-end justify-center p-2 mb-2">
                  <div 
                    className="bg-gradient-to-t from-green-500 to-green-400 rounded transition-all duration-1000 ease-out w-full flex items-end justify-center pb-1"
                    style={{ height: `${Math.max(height, 5)}%` }}
                  >
                    <span className="text-xs text-white font-medium">
                      {item.checkins}
                    </span>
                  </div>
                </div>
                <div className="text-xs text-gray-600 font-medium">
                  {item.hour}
                </div>
              </div>
            );
          })}
        </div>
        
        <div className="mt-6 pt-4 border-t border-gray-200">
          <div className="grid grid-cols-2 gap-4 text-center">
            <div>
              <div className="text-lg font-bold text-green-600">09:00</div>
              <div className="text-xs text-gray-500">Peak Hour</div>
            </div>
            <div>
              <div className="text-lg font-bold text-blue-600">
                {visualizationData.hourlyPattern.reduce((sum, item) => sum + item.checkins, 0)}
              </div>
              <div className="text-xs text-gray-500">Total Check-ins</div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Visual Analytics</h2>
          <p className="text-sm text-gray-600 mt-1">Graphical insights and trends</p>
        </div>
        
        <div className="flex space-x-2">
          <button
            onClick={() => setActiveChart('attendance')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 flex items-center ${
              activeChart === 'attendance'
                ? 'bg-blue-500 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            <TrendingUp className="h-4 w-4 mr-2" />
            Trends
          </button>
          <button
            onClick={() => setActiveChart('departments')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 flex items-center ${
              activeChart === 'departments'
                ? 'bg-purple-500 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            <PieChart className="h-4 w-4 mr-2" />
            Departments
          </button>
          <button
            onClick={() => setActiveChart('hourly')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 flex items-center ${
              activeChart === 'hourly'
                ? 'bg-green-500 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            <Clock className="h-4 w-4 mr-2" />
            Hourly
          </button>
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="lg:col-span-2">
          <AttendanceTrendChart />
        </div>
        <div>
          <DepartmentStatsChart />
        </div>
      </div>
      
      <div className="mb-8">
        <HourlyPatternChart />
      </div>
      
      {/* Insights Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6 border border-blue-200">
          <div className="flex items-center justify-between mb-4">
            <BarChart3 className="h-8 w-8 text-blue-600" />
            <div className="text-right">
              <div className="text-2xl font-bold text-blue-600">94.2%</div>
              <div className="text-sm text-blue-500">Peak Day</div>
            </div>
          </div>
          <h4 className="font-semibold text-blue-700 mb-2">Best Performance</h4>
          <p className="text-sm text-blue-600">Highest attendance this week</p>
        </div>
        
        <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-6 border border-green-200">
          <div className="flex items-center justify-between mb-4">
            <TrendingUp className="h-8 w-8 text-green-600" />
            <div className="text-right">
              <div className="text-2xl font-bold text-green-600">+3.2%</div>
              <div className="text-sm text-green-500">Weekly Growth</div>
            </div>
          </div>
          <h4 className="font-semibold text-green-700 mb-2">Improvement</h4>
          <p className="text-sm text-green-600">Consistent weekly growth</p>
        </div>
        
        <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-6 border border-purple-200">
          <div className="flex items-center justify-between mb-4">
            <Users className="h-8 w-8 text-purple-600" />
            <div className="text-right">
              <div className="text-2xl font-bold text-purple-600">Engineering</div>
              <div className="text-sm text-purple-500">Top Dept</div>
            </div>
          </div>
          <h4 className="font-semibold text-purple-700 mb-2">Leading Team</h4>
          <p className="text-sm text-purple-600">Highest attendance rate</p>
        </div>
        
        <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl p-6 border border-orange-200">
          <div className="flex items-center justify-between mb-4">
            <Calendar className="h-8 w-8 text-orange-600" />
            <div className="text-right">
              <div className="text-2xl font-bold text-orange-600">09:00</div>
              <div className="text-sm text-orange-500">Peak Time</div>
            </div>
          </div>
          <h4 className="font-semibold text-orange-700 mb-2">Check-in Rush</h4>
          <p className="text-sm text-orange-600">Most common arrival time</p>
        </div>
      </div>
    </div>
  );
};

export default GraphicalVisualizations;