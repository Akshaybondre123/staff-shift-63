import React, { useState } from 'react';
import { FileText, Calendar, Users, TrendingUp, Settings, Play, Loader } from 'lucide-react';

const ReportGenerator = ({ reportTypes, templates, onGenerateReport, isGenerating }) => {
  const [selectedType, setSelectedType] = useState('attendance');
  const [selectedTemplate, setSelectedTemplate] = useState('');
  const [reportConfig, setReportConfig] = useState({
    name: '',
    type: 'attendance',
    format: 'pdf',
    dateRange: 'last_month',
    branches: ['all'],
    departments: ['all'],
    includeCharts: true,
    includeSummary: true
  });

  const handleTypeSelection = (type) => {
    setSelectedType(type.id);
    setReportConfig(prev => ({ ...prev, type: type.id, name: type.name }));
    setSelectedTemplate('');
  };

  const handleTemplateSelection = (template) => {
    setSelectedTemplate(template.id);
    setReportConfig(prev => ({ ...prev, template: template.id, name: template.name }));
  };

  const handleConfigChange = (field, value) => {
    setReportConfig(prev => ({ ...prev, [field]: value }));
  };

  const handleGenerate = () => {
    if (!reportConfig.name.trim()) {
      alert('Please enter a report name');
      return;
    }
    onGenerateReport(reportConfig);
  };

  const getTypeIcon = (typeId) => {
    switch (typeId) {
      case 'attendance': return Users;
      case 'performance': return TrendingUp;
      case 'timesheet': return Calendar;
      case 'department': return Settings;
      default: return FileText;
    }
  };

  const filteredTemplates = templates.filter(template => template.category === selectedType);

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Generate New Report</h2>
          <p className="text-sm text-gray-600 mt-1">Create customized reports based on your requirements</p>
        </div>
        <FileText className="h-8 w-8 text-blue-500" />
      </div>

      {/* Report Type Selection */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Select Report Type</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {reportTypes.map((type) => {
            const IconComponent = getTypeIcon(type.id);
            const isSelected = selectedType === type.id;
            
            return (
              <div
                key={type.id}
                onClick={() => handleTypeSelection(type)}
                className={`p-4 rounded-lg border-2 cursor-pointer transition-all duration-200 ${
                  isSelected
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300 bg-white'
                }`}
              >
                <div className="flex items-center space-x-3 mb-2">
                  <IconComponent className={`h-6 w-6 ${
                    isSelected ? 'text-blue-600' : 'text-gray-600'
                  }`} />
                  <h4 className={`font-semibold ${
                    isSelected ? 'text-blue-900' : 'text-gray-900'
                  }`}>
                    {type.name}
                  </h4>
                </div>
                <p className={`text-sm ${
                  isSelected ? 'text-blue-600' : 'text-gray-600'
                }`}>
                  {type.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Template Selection */}
      {filteredTemplates.length > 0 && (
        <div className="mb-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Choose Template</h3>
          <div className="space-y-3">
            {filteredTemplates.map((template) => (
              <div
                key={template.id}
                onClick={() => handleTemplateSelection(template)}
                className={`p-4 rounded-lg border cursor-pointer transition-all duration-200 ${
                  selectedTemplate === template.id
                    ? 'border-purple-500 bg-purple-50'
                    : 'border-gray-200 hover:border-gray-300 bg-white'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className={`font-medium mb-1 ${
                      selectedTemplate === template.id ? 'text-purple-900' : 'text-gray-900'
                    }`}>
                      {template.name}
                    </h4>
                    <p className={`text-sm ${
                      selectedTemplate === template.id ? 'text-purple-600' : 'text-gray-600'
                    }`}>
                      {template.description}
                    </p>
                  </div>
                  <div className={`w-4 h-4 rounded-full border-2 ${
                    selectedTemplate === template.id
                      ? 'border-purple-500 bg-purple-500'
                      : 'border-gray-300'
                  }`}>
                    {selectedTemplate === template.id && (
                      <div className="w-full h-full rounded-full bg-white scale-50"></div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Report Configuration */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Configure Report</h3>
        <div className="space-y-6">
          {/* Report Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Report Name *
            </label>
            <input
              type="text"
              value={reportConfig.name}
              onChange={(e) => handleConfigChange('name', e.target.value)}
              placeholder="Enter report name..."
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Format and Date Range */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Output Format
              </label>
              <select
                value={reportConfig.format}
                onChange={(e) => handleConfigChange('format', e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="pdf">PDF</option>
                <option value="excel">Excel (.xlsx)</option>
                <option value="csv">CSV</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Date Range
              </label>
              <select
                value={reportConfig.dateRange}
                onChange={(e) => handleConfigChange('dateRange', e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="today">Today</option>
                <option value="this_week">This Week</option>
                <option value="last_week">Last Week</option>
                <option value="this_month">This Month</option>
                <option value="last_month">Last Month</option>
                <option value="this_quarter">This Quarter</option>
                <option value="custom">Custom Range</option>
              </select>
            </div>
          </div>

          {/* Additional Options */}
          <div className="space-y-3">
            <h4 className="text-sm font-medium text-gray-700">Additional Options</h4>
            
            <div className="flex items-center space-x-3">
              <input
                type="checkbox"
                id="includeCharts"
                checked={reportConfig.includeCharts}
                onChange={(e) => handleConfigChange('includeCharts', e.target.checked)}
                className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
              />
              <label htmlFor="includeCharts" className="text-sm text-gray-700">
                Include charts and visualizations
              </label>
            </div>
            
            <div className="flex items-center space-x-3">
              <input
                type="checkbox"
                id="includeSummary"
                checked={reportConfig.includeSummary}
                onChange={(e) => handleConfigChange('includeSummary', e.target.checked)}
                className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
              />
              <label htmlFor="includeSummary" className="text-sm text-gray-700">
                Include executive summary
              </label>
            </div>
          </div>
        </div>
      </div>

      {/* Generate Button */}
      <div className="flex items-center justify-between pt-6 border-t border-gray-200">
        <div className="text-sm text-gray-600">
          <span className="font-medium">Estimated generation time:</span> 2-3 minutes
        </div>
        
        <button
          onClick={handleGenerate}
          disabled={isGenerating || !reportConfig.name.trim()}
          className={`flex items-center px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
            isGenerating || !reportConfig.name.trim()
              ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
              : 'bg-blue-600 text-white hover:bg-blue-700 hover:shadow-lg'
          }`}
        >
          {isGenerating ? (
            <>
              <Loader className="h-5 w-5 mr-2 animate-spin" />
              Generating...
            </>
          ) : (
            <>
              <Play className="h-5 w-5 mr-2" />
              Generate Report
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default ReportGenerator;