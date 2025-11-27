import React, { useState } from 'react';
import { Settings, Filter, Calendar, MapPin, Users, Building } from 'lucide-react';

const CustomReportOptions = ({ selectedReportType, onReportTypeChange }) => {
  const [filters, setFilters] = useState({
    branches: ['all'],
    departments: ['all'],
    employees: ['all'],
    dateRange: {
      start: '',
      end: ''
    },
    customFields: [],
    sortBy: 'name',
    sortOrder: 'asc'
  });

  const [showAdvancedOptions, setShowAdvancedOptions] = useState(false);

  const branchOptions = [
    { id: 'all', name: 'All Branches' },
    { id: 'nagpur', name: 'Nagpur' },
    { id: 'mumbai', name: 'Mumbai' },
    { id: 'pune', name: 'Pune' }
  ];

  const departmentOptions = [
    { id: 'all', name: 'All Departments' },
    { id: 'engineering', name: 'Engineering' },
    { id: 'sales', name: 'Sales' },
    { id: 'marketing', name: 'Marketing' },
    { id: 'hr', name: 'Human Resources' },
    { id: 'finance', name: 'Finance' },
    { id: 'operations', name: 'Operations' }
  ];

  const customFieldOptions = [
    { id: 'employee_id', name: 'Employee ID', category: 'basic' },
    { id: 'phone', name: 'Phone Number', category: 'contact' },
    { id: 'email', name: 'Email Address', category: 'contact' },
    { id: 'hire_date', name: 'Hire Date', category: 'employment' },
    { id: 'salary', name: 'Salary', category: 'compensation' },
    { id: 'overtime_hours', name: 'Overtime Hours', category: 'attendance' },
    { id: 'leave_balance', name: 'Leave Balance', category: 'attendance' }
  ];

  const handleFilterChange = (filterType, value) => {
    setFilters(prev => ({
      ...prev,
      [filterType]: value
    }));
  };

  const handleMultiSelectChange = (filterType, optionId) => {
    setFilters(prev => {
      const currentValues = prev[filterType];
      
      if (optionId === 'all') {
        return { ...prev, [filterType]: ['all'] };
      }
      
      const filteredValues = currentValues.filter(v => v !== 'all');
      
      if (filteredValues.includes(optionId)) {
        const newValues = filteredValues.filter(v => v !== optionId);
        return { ...prev, [filterType]: newValues.length === 0 ? ['all'] : newValues };
      } else {
        return { ...prev, [filterType]: [...filteredValues, optionId] };
      }
    });
  };

  const handleCustomFieldToggle = (fieldId) => {
    setFilters(prev => ({
      ...prev,
      customFields: prev.customFields.includes(fieldId)
        ? prev.customFields.filter(f => f !== fieldId)
        : [...prev.customFields, fieldId]
    }));
  };

  const resetFilters = () => {
    setFilters({
      branches: ['all'],
      departments: ['all'],
      employees: ['all'],
      dateRange: { start: '', end: '' },
      customFields: [],
      sortBy: 'name',
      sortOrder: 'asc'
    });
  };

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 h-fit">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-bold text-gray-900">Custom Options</h2>
          <p className="text-sm text-gray-600 mt-1">Customize your report parameters</p>
        </div>
        <Settings className="h-6 w-6 text-purple-500" />
      </div>

      {/* Branch Selection */}
      <div className="mb-6">
        <div className="flex items-center space-x-2 mb-3">
          <MapPin className="h-5 w-5 text-gray-400" />
          <h3 className="text-sm font-semibold text-gray-900">Branches</h3>
        </div>
        <div className="space-y-2">
          {branchOptions.map(branch => (
            <label key={branch.id} className="flex items-center space-x-3 cursor-pointer">
              <input
                type="checkbox"
                checked={filters.branches.includes(branch.id)}
                onChange={() => handleMultiSelectChange('branches', branch.id)}
                className="w-4 h-4 text-purple-600 border-gray-300 rounded focus:ring-purple-500"
              />
              <span className="text-sm text-gray-700">{branch.name}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Department Selection */}
      <div className="mb-6">
        <div className="flex items-center space-x-2 mb-3">
          <Building className="h-5 w-5 text-gray-400" />
          <h3 className="text-sm font-semibold text-gray-900">Departments</h3>
        </div>
        <div className="space-y-2 max-h-32 overflow-y-auto">
          {departmentOptions.map(dept => (
            <label key={dept.id} className="flex items-center space-x-3 cursor-pointer">
              <input
                type="checkbox"
                checked={filters.departments.includes(dept.id)}
                onChange={() => handleMultiSelectChange('departments', dept.id)}
                className="w-4 h-4 text-purple-600 border-gray-300 rounded focus:ring-purple-500"
              />
              <span className="text-sm text-gray-700">{dept.name}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Date Range */}
      <div className="mb-6">
        <div className="flex items-center space-x-2 mb-3">
          <Calendar className="h-5 w-5 text-gray-400" />
          <h3 className="text-sm font-semibold text-gray-900">Custom Date Range</h3>
        </div>
        <div className="grid grid-cols-1 gap-3">
          <div>
            <label className="block text-xs text-gray-600 mb-1">Start Date</label>
            <input
              type="date"
              value={filters.dateRange.start}
              onChange={(e) => handleFilterChange('dateRange', { ...filters.dateRange, start: e.target.value })}
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>
          <div>
            <label className="block text-xs text-gray-600 mb-1">End Date</label>
            <input
              type="date"
              value={filters.dateRange.end}
              onChange={(e) => handleFilterChange('dateRange', { ...filters.dateRange, end: e.target.value })}
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>
        </div>
      </div>

      {/* Sorting Options */}
      <div className="mb-6">
        <div className="flex items-center space-x-2 mb-3">
          <Filter className="h-5 w-5 text-gray-400" />
          <h3 className="text-sm font-semibold text-gray-900">Sorting</h3>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs text-gray-600 mb-1">Sort By</label>
            <select
              value={filters.sortBy}
              onChange={(e) => handleFilterChange('sortBy', e.target.value)}
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            >
              <option value="name">Name</option>
              <option value="department">Department</option>
              <option value="attendance">Attendance</option>
              <option value="hire_date">Hire Date</option>
            </select>
          </div>
          <div>
            <label className="block text-xs text-gray-600 mb-1">Order</label>
            <select
              value={filters.sortOrder}
              onChange={(e) => handleFilterChange('sortOrder', e.target.value)}
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            >
              <option value="asc">Ascending</option>
              <option value="desc">Descending</option>
            </select>
          </div>
        </div>
      </div>

      {/* Advanced Options Toggle */}
      <div className="mb-4">
        <button
          onClick={() => setShowAdvancedOptions(!showAdvancedOptions)}
          className="flex items-center space-x-2 text-sm text-purple-600 hover:text-purple-700 transition-colors"
        >
          <Settings className="h-4 w-4" />
          <span>{showAdvancedOptions ? 'Hide' : 'Show'} Advanced Options</span>
        </button>
      </div>

      {/* Advanced Options */}
      {showAdvancedOptions && (
        <div className="mb-6 p-4 bg-gray-50 rounded-lg">
          <div className="flex items-center space-x-2 mb-3">
            <Users className="h-5 w-5 text-gray-400" />
            <h3 className="text-sm font-semibold text-gray-900">Additional Fields</h3>
          </div>
          <div className="space-y-2 max-h-32 overflow-y-auto">
            {customFieldOptions.map(field => (
              <label key={field.id} className="flex items-center space-x-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={filters.customFields.includes(field.id)}
                  onChange={() => handleCustomFieldToggle(field.id)}
                  className="w-4 h-4 text-purple-600 border-gray-300 rounded focus:ring-purple-500"
                />
                <span className="text-sm text-gray-700">{field.name}</span>
                <span className="text-xs text-gray-500 bg-gray-200 px-2 py-1 rounded">
                  {field.category}
                </span>
              </label>
            ))}
          </div>
        </div>
      )}

      {/* Filter Summary */}
      <div className="mb-6 p-4 bg-blue-50 rounded-lg">
        <h4 className="text-sm font-semibold text-blue-900 mb-2">Applied Filters</h4>
        <div className="space-y-1 text-xs text-blue-700">
          <div>Branches: {filters.branches.join(', ')}</div>
          <div>Departments: {filters.departments.join(', ')}</div>
          {filters.customFields.length > 0 && (
            <div>Custom Fields: {filters.customFields.length} selected</div>
          )}
        </div>
      </div>

      {/* Reset Button */}
      <button
        onClick={resetFilters}
        className="w-full px-4 py-2 text-sm text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
      >
        Reset All Filters
      </button>
    </div>
  );
};

export default CustomReportOptions;