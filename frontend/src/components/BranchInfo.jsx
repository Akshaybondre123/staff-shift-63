import React from 'react';
import { MapPin, User, Calendar, Phone, Mail, Users, Building, Clock } from 'lucide-react';

const BranchInfo = ({ branchInfo }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const attendancePercentage = ((branchInfo.activeToday / branchInfo.totalEmployees) * 100).toFixed(1);

  const infoCards = [
    {
      title: 'Total Employees',
      value: branchInfo.totalEmployees.toLocaleString(),
      icon: Users,
      color: 'bg-blue-500',
      bgColor: 'bg-blue-50',
      textColor: 'text-blue-600'
    },
    {
      title: 'Present Today',
      value: branchInfo.activeToday.toLocaleString(),
      icon: Clock,
      color: 'bg-green-500',
      bgColor: 'bg-green-50',
      textColor: 'text-green-600'
    },
    {
      title: 'Departments',
      value: branchInfo.departments.toString(),
      icon: Building,
      color: 'bg-purple-500',
      bgColor: 'bg-purple-50',
      textColor: 'text-purple-600'
    },
    {
      title: 'Attendance Rate',
      value: `${attendancePercentage}%`,
      icon: Users,
      color: 'bg-emerald-500',
      bgColor: 'bg-emerald-50',
      textColor: 'text-emerald-600'
    }
  ];

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Branch Information</h2>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Branch Details Card */}
        <div className="lg:col-span-2 bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-start justify-between mb-6">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">{branchInfo.name}</h3>
              <div className="flex items-center text-gray-600 mb-4">
                <MapPin className="h-5 w-5 mr-2" />
                <span>{branchInfo.address}</span>
              </div>
            </div>
            
            <div className="text-right">
              <div className="text-sm text-gray-500 mb-1">Branch ID</div>
              <div className="text-lg font-semibold text-gray-900">BR-{branchInfo.id.toString().padStart(3, '0')}</div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex items-center">
                <User className="h-5 w-5 text-gray-400 mr-3" />
                <div>
                  <div className="text-sm text-gray-500">Branch Manager</div>
                  <div className="font-medium text-gray-900">{branchInfo.manager}</div>
                </div>
              </div>
              
              <div className="flex items-center">
                <Calendar className="h-5 w-5 text-gray-400 mr-3" />
                <div>
                  <div className="text-sm text-gray-500">Established</div>
                  <div className="font-medium text-gray-900">{formatDate(branchInfo.establishedDate)}</div>
                </div>
              </div>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center">
                <Phone className="h-5 w-5 text-gray-400 mr-3" />
                <div>
                  <div className="text-sm text-gray-500">Contact Number</div>
                  <div className="font-medium text-gray-900">{branchInfo.contactNumber}</div>
                </div>
              </div>
              
              <div className="flex items-center">
                <Mail className="h-5 w-5 text-gray-400 mr-3" />
                <div>
                  <div className="text-sm text-gray-500">Email Address</div>
                  <div className="font-medium text-gray-900">{branchInfo.email}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Quick Stats */}
        <div className="space-y-4">
          {infoCards.map((card, index) => {
            const IconComponent = card.icon;
            
            return (
              <div key={index} className={`${card.bgColor} rounded-xl p-4 border border-gray-100`}>
                <div className="flex items-center justify-between">
                  <div className={`${card.color} p-3 rounded-lg`}>
                    <IconComponent className="h-6 w-6 text-white" />
                  </div>
                  <div className="text-right">
                    <div className={`text-2xl font-bold ${card.textColor}`}>
                      {card.value}
                    </div>
                    <div className={`text-sm ${card.textColor} opacity-80`}>
                      {card.title}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      
      {/* Status Summary */}
      <div className="mt-6 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-200">
        <h4 className="text-lg font-semibold text-gray-900 mb-4">Today's Summary</h4>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600 mb-1">{branchInfo.activeToday}</div>
            <div className="text-sm text-gray-600">Present</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-orange-600 mb-1">{branchInfo.totalEmployees - branchInfo.activeToday}</div>
            <div className="text-sm text-gray-600">Absent</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600 mb-1">{attendancePercentage}%</div>
            <div className="text-sm text-gray-600">Attendance</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-purple-600 mb-1">{branchInfo.departments}</div>
            <div className="text-sm text-gray-600">Active Departments</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BranchInfo;