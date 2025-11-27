import React, { useState } from 'react';
import { Download, FileText, Calendar, Trash2, Eye, Filter, Search, RefreshCw } from 'lucide-react';

const DownloadableReports = ({ recentReports }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [filterFormat, setFilterFormat] = useState('all');
  const [sortBy, setSortBy] = useState('date');
  const [sortOrder, setSortOrder] = useState('desc');

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getFileIcon = (format) => {
    switch (format.toLowerCase()) {
      case 'pdf':
        return <FileText className="h-5 w-5 text-red-500" />;
      case 'excel':
      case 'xlsx':
        return <FileText className="h-5 w-5 text-green-500" />;
      case 'csv':
        return <FileText className="h-5 w-5 text-blue-500" />;
      default:
        return <FileText className="h-5 w-5 text-gray-500" />;
    }
  };

  const getStatusBadge = (status) => {
    const baseClasses = "px-2 py-1 rounded-full text-xs font-medium";
    switch (status) {
      case 'Ready':
        return `${baseClasses} bg-green-100 text-green-700`;
      case 'Processing':
        return `${baseClasses} bg-yellow-100 text-yellow-700`;
      case 'Failed':
        return `${baseClasses} bg-red-100 text-red-700`;
      default:
        return `${baseClasses} bg-gray-100 text-gray-700`;
    }
  };

  const filteredReports = recentReports
    .filter(report => {
      const matchesSearch = report.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           report.type.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesType = filterType === 'all' || report.type.toLowerCase().includes(filterType.toLowerCase());
      const matchesFormat = filterFormat === 'all' || report.format.toLowerCase() === filterFormat.toLowerCase();
      
      return matchesSearch && matchesType && matchesFormat;
    })
    .sort((a, b) => {
      let aValue, bValue;
      
      switch (sortBy) {
        case 'name':
          aValue = a.name.toLowerCase();
          bValue = b.name.toLowerCase();
          break;
        case 'type':
          aValue = a.type.toLowerCase();
          bValue = b.type.toLowerCase();
          break;
        case 'size':
          aValue = parseFloat(a.size);
          bValue = parseFloat(b.size);
          break;
        case 'date':
        default:
          aValue = new Date(a.generatedDate);
          bValue = new Date(b.generatedDate);
          break;
      }
      
      if (sortOrder === 'asc') {
        return aValue < bValue ? -1 : aValue > bValue ? 1 : 0;
      } else {
        return aValue > bValue ? -1 : aValue < bValue ? 1 : 0;
      }
    });

  const handleDownload = (reportId, reportName) => {
    // TODO: Implement actual download functionality
    console.log(`Downloading report: ${reportName}`);
    // Simulate download
    const link = document.createElement('a');
    link.href = '#';
    link.download = reportName;
    link.click();
  };

  const handlePreview = (reportId, reportName) => {
    // TODO: Implement report preview functionality
    console.log(`Previewing report: ${reportName}`);
  };

  const handleDelete = (reportId, reportName) => {
    // TODO: Implement delete functionality
    if (window.confirm(`Are you sure you want to delete "${reportName}"?`)) {
      console.log(`Deleting report: ${reportName}`);
    }
  };

  const handleRefresh = () => {
    // TODO: Implement refresh functionality
    console.log('Refreshing reports list...');
  };

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Recent Reports</h2>
          <p className="text-sm text-gray-600 mt-1">Download, preview, or manage your generated reports</p>
        </div>
        <button
          onClick={handleRefresh}
          className="flex items-center px-3 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <RefreshCw className="h-4 w-4 mr-2" />
          Refresh
        </button>
      </div>

      {/* Search and Filters */}
      <div className="mb-6">
        <div className="flex flex-col sm:flex-row gap-4">
          {/* Search */}
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search reports..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          
          {/* Filters */}
          <div className="flex space-x-3">
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Types</option>
              <option value="attendance">Attendance</option>
              <option value="performance">Performance</option>
              <option value="timesheet">Timesheet</option>
              <option value="department">Department</option>
            </select>
            
            <select
              value={filterFormat}
              onChange={(e) => setFilterFormat(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Formats</option>
              <option value="pdf">PDF</option>
              <option value="excel">Excel</option>
              <option value="csv">CSV</option>
            </select>
            
            <select
              value={`${sortBy}-${sortOrder}`}
              onChange={(e) => {
                const [field, order] = e.target.value.split('-');
                setSortBy(field);
                setSortOrder(order);
              }}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="date-desc">Newest First</option>
              <option value="date-asc">Oldest First</option>
              <option value="name-asc">Name A-Z</option>
              <option value="name-desc">Name Z-A</option>
              <option value="size-desc">Largest First</option>
              <option value="size-asc">Smallest First</option>
            </select>
          </div>
        </div>
      </div>

      {/* Reports List */}
      <div className="space-y-3">
        {filteredReports.length === 0 ? (
          <div className="text-center py-12">
            <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500">No reports found matching your criteria</p>
          </div>
        ) : (
          filteredReports.map((report) => (
            <div
              key={report.id}
              className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-center space-x-4 flex-1">
                {getFileIcon(report.format)}
                
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-medium text-gray-900 truncate">
                    {report.name}
                  </h4>
                  <div className="flex items-center space-x-4 mt-1 text-sm text-gray-500">
                    <span>{report.type}</span>
                    <span>•</span>
                    <span>{report.size}</span>
                    <span>•</span>
                    <span>{formatDate(report.generatedDate)}</span>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <span className={getStatusBadge(report.status)}>
                    {report.status}
                  </span>
                  
                  <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                    {report.format.toUpperCase()}
                  </span>
                </div>
              </div>
              
              {/* Actions */}
              <div className="flex items-center space-x-2 ml-4">
                <button
                  onClick={() => handlePreview(report.id, report.name)}
                  className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                  title="Preview"
                >
                  <Eye className="h-4 w-4" />
                </button>
                
                <button
                  onClick={() => handleDownload(report.id, report.name)}
                  disabled={report.status !== 'Ready'}
                  className={`p-2 rounded-lg transition-colors ${
                    report.status === 'Ready'
                      ? 'text-gray-400 hover:text-green-600 hover:bg-green-50'
                      : 'text-gray-300 cursor-not-allowed'
                  }`}
                  title="Download"
                >
                  <Download className="h-4 w-4" />
                </button>
                
                <button
                  onClick={() => handleDelete(report.id, report.name)}
                  className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  title="Delete"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Summary */}
      {filteredReports.length > 0 && (
        <div className="mt-6 pt-6 border-t border-gray-200">
          <div className="flex items-center justify-between text-sm text-gray-600">
            <span>
              Showing {filteredReports.length} of {recentReports.length} reports
            </span>
            <span>
              Total size: {filteredReports.reduce((sum, report) => {
                return sum + parseFloat(report.size);
              }, 0).toFixed(1)} MB
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default DownloadableReports;