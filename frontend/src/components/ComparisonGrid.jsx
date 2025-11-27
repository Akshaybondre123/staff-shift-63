import React from 'react';
import { TrendingUp, TrendingDown, ArrowRight, Calendar, Target, Users } from 'lucide-react';

const ComparisonGrid = ({ comparison }) => {
  const comparisonMetrics = [
    {
      title: 'Attendance Rate',
      current: comparison.thisMonth.attendance,
      previous: comparison.lastMonth.attendance,
      growth: comparison.growth.attendance,
      unit: '%',
      icon: Users,
      color: 'blue'
    },
    {
      title: 'Productivity Index',
      current: comparison.thisMonth.productivity,
      previous: comparison.lastMonth.productivity,
      growth: comparison.growth.productivity,
      unit: '%',
      icon: Target,
      color: 'green'
    },
    {
      title: 'Employee Satisfaction',
      current: comparison.thisMonth.satisfaction,
      previous: comparison.lastMonth.satisfaction,
      growth: comparison.growth.satisfaction,
      unit: '%',
      icon: Calendar,
      color: 'purple'
    }
  ];

  const getColorClasses = (color, isPositive = true) => {
    const colors = {
      blue: {
        bg: 'bg-blue-50',
        text: 'text-blue-600',
        icon: 'bg-blue-500',
        trend: isPositive ? 'text-green-600' : 'text-red-600',
        trendBg: isPositive ? 'bg-green-100' : 'bg-red-100'
      },
      green: {
        bg: 'bg-green-50',
        text: 'text-green-600',
        icon: 'bg-green-500',
        trend: isPositive ? 'text-green-600' : 'text-red-600',
        trendBg: isPositive ? 'bg-green-100' : 'bg-red-100'
      },
      purple: {
        bg: 'bg-purple-50',
        text: 'text-purple-600',
        icon: 'bg-purple-500',
        trend: isPositive ? 'text-green-600' : 'text-red-600',
        trendBg: isPositive ? 'bg-green-100' : 'bg-red-100'
      }
    };
    return colors[color];
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Performance Comparison</h2>
          <p className="text-sm text-gray-600 mt-1">This month vs last month performance</p>
        </div>
        <div className="flex items-center text-sm text-gray-500">
          <Calendar className="h-4 w-4 mr-2" />
          Monthly Comparison
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {comparisonMetrics.map((metric, index) => {
          const isPositive = metric.growth > 0;
          const IconComponent = metric.icon;
          const colors = getColorClasses(metric.color, isPositive);

          return (
            <div key={index} className={`${colors.bg} rounded-xl p-6 border border-gray-200 hover:shadow-lg transition-all duration-200`}>
              {/* Header */}
              <div className="flex items-center justify-between mb-4">
                <div className={`${colors.icon} p-3 rounded-lg`}>
                  <IconComponent className="h-6 w-6 text-white" />
                </div>
                <div className={`${colors.trendBg} px-3 py-1 rounded-full flex items-center`}>
                  {isPositive ? (
                    <TrendingUp className={`h-4 w-4 ${colors.trend} mr-1`} />
                  ) : (
                    <TrendingDown className={`h-4 w-4 ${colors.trend} mr-1`} />
                  )}
                  <span className={`text-sm font-medium ${colors.trend}`}>
                    {isPositive ? '+' : ''}{metric.growth}{metric.unit}
                  </span>
                </div>
              </div>

              {/* Title */}
              <h3 className={`text-lg font-semibold ${colors.text} mb-4`}>
                {metric.title}
              </h3>

              {/* Comparison Values */}
              <div className="space-y-3">
                {/* This Month */}
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">This Month</span>
                  <span className={`text-2xl font-bold ${colors.text}`}>
                    {metric.current}{metric.unit}
                  </span>
                </div>

                {/* Arrow */}
                <div className="flex justify-center">
                  <ArrowRight className="h-4 w-4 text-gray-400" />
                </div>

                {/* Last Month */}
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Last Month</span>
                  <span className="text-lg font-medium text-gray-500">
                    {metric.previous}{metric.unit}
                  </span>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="mt-4 pt-4 border-t border-gray-200">
                <div className="flex justify-between text-xs text-gray-500 mb-2">
                  <span>Progress</span>
                  <span>{metric.current}{metric.unit} of target</span>
                </div>
                <div className="bg-white rounded-full h-2">
                  <div 
                    className={`${colors.icon} h-2 rounded-full transition-all duration-1000 ease-out`}
                    style={{ width: `${Math.min(metric.current, 100)}%` }}
                  ></div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Overall Performance */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Overall Performance</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-gray-600">Average Growth</span>
              <div className="flex items-center">
                <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                <span className="font-semibold text-green-600">
                  +{((comparison.growth.attendance + comparison.growth.productivity + comparison.growth.satisfaction) / 3).toFixed(1)}%
                </span>
              </div>
            </div>
            
            <div className="flex items-center justify-between">
              <span className="text-gray-600">Best Performer</span>
              <span className="font-semibold text-blue-600">
                {comparison.growth.productivity > comparison.growth.attendance && comparison.growth.productivity > comparison.growth.satisfaction ? 'Productivity' :
                 comparison.growth.attendance > comparison.growth.satisfaction ? 'Attendance' : 'Satisfaction'}
              </span>
            </div>
            
            <div className="flex items-center justify-between">
              <span className="text-gray-600">Status</span>
              <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">
                Improving
              </span>
            </div>
          </div>
        </div>

        {/* Monthly Insights */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Key Insights</h3>
          <div className="space-y-3">
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
              <p className="text-sm text-gray-600">
                <strong className="text-gray-900">Productivity surge:</strong> 2.5% increase shows improved efficiency across teams.
              </p>
            </div>
            
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
              <p className="text-sm text-gray-600">
                <strong className="text-gray-900">Attendance stability:</strong> Consistent 1.7% growth indicates better work culture.
              </p>
            </div>
            
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-purple-500 rounded-full mt-2 flex-shrink-0"></div>
              <p className="text-sm text-gray-600">
                <strong className="text-gray-900">Satisfaction boost:</strong> 2.2% improvement reflects positive workplace changes.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ComparisonGrid;