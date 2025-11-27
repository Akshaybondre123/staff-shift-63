import React from 'react';
import { Users, UserCheck, UserX, UserPlus, TrendingUp, Heart } from 'lucide-react';

const SummaryMetrics = ({ metrics }) => {
  const metricCards = [
    {
      title: 'Total Employees',
      value: metrics.totalEmployees,
      icon: Users,
      color: 'bg-blue-500',
      bgColor: 'bg-blue-50',
      textColor: 'text-blue-600'
    },
    {
      title: 'Active Today',
      value: metrics.activeEmployees,
      icon: UserCheck,
      color: 'bg-green-500',
      bgColor: 'bg-green-50',
      textColor: 'text-green-600'
    },
    {
      title: 'On Leave',
      value: metrics.onLeave,
      icon: UserX,
      color: 'bg-orange-500',
      bgColor: 'bg-orange-50',
      textColor: 'text-orange-600'
    },
    {
      title: 'New Hires',
      value: metrics.newHires,
      icon: UserPlus,
      color: 'bg-purple-500',
      bgColor: 'bg-purple-50',
      textColor: 'text-purple-600'
    },
    {
      title: 'Attendance Rate',
      value: `${metrics.attendance}%`,
      icon: TrendingUp,
      color: 'bg-emerald-500',
      bgColor: 'bg-emerald-50',
      textColor: 'text-emerald-600'
    },
    {
      title: 'Satisfaction',
      value: `${metrics.satisfaction}%`,
      icon: Heart,
      color: 'bg-pink-500',
      bgColor: 'bg-pink-50',
      textColor: 'text-pink-600'
    }
  ];

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Key Metrics</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6">
        {metricCards.map((metric, index) => {
          const IconComponent = metric.icon;
          
          return (
            <div
              key={index}
              className={`${metric.bgColor} rounded-xl p-6 hover:shadow-lg transition-all duration-200 border border-gray-100`}
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`${metric.color} p-3 rounded-lg`}>
                  <IconComponent className="h-6 w-6 text-white" />
                </div>
                <div className="text-right">
                  <div className={`text-2xl font-bold ${metric.textColor}`}>
                    {typeof metric.value === 'number' ? metric.value.toLocaleString() : metric.value}
                  </div>
                </div>
              </div>
              
              <div>
                <h3 className={`text-sm font-medium ${metric.textColor} mb-1`}>
                  {metric.title}
                </h3>
                <div className="text-xs text-gray-500">
                  {index < 4 && 'As of today'}
                  {index >= 4 && 'This month'}
                </div>
              </div>
              
              {/* Progress indicator for percentage metrics */}
              {metric.value.toString().includes('%') && (
                <div className="mt-3">
                  <div className="bg-white bg-opacity-50 rounded-full h-2">
                    <div 
                      className={`${metric.color} h-2 rounded-full transition-all duration-500`}
                      style={{ 
                        width: `${parseFloat(metric.value)}%`,
                        maxWidth: '100%'
                      }}
                    ></div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
      
      {/* Summary Stats */}
      <div className="mt-8 bg-white rounded-xl p-6 shadow-sm border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Summary</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-600 mb-2">
              {((metrics.activeEmployees / metrics.totalEmployees) * 100).toFixed(1)}%
            </div>
            <div className="text-sm text-gray-600">Workforce Present</div>
          </div>
          
          <div className="text-center">
            <div className="text-3xl font-bold text-green-600 mb-2">
              {metrics.newHires}
            </div>
            <div className="text-sm text-gray-600">New Joiners This Month</div>
          </div>
          
          <div className="text-center">
            <div className="text-3xl font-bold text-purple-600 mb-2">
              {metrics.satisfaction}%
            </div>
            <div className="text-sm text-gray-600">Employee Satisfaction</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SummaryMetrics;