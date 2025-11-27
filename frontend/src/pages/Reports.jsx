import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, FileText, Calendar, Download } from 'lucide-react';
import ReportGenerator from '../components/ReportGenerator';
import CustomReportOptions from '../components/CustomReportOptions';
import DownloadableReports from '../components/DownloadableReports';

const Reports = () => {
  const navigate = useNavigate();
  const [reportsData, setReportsData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedReportType, setSelectedReportType] = useState('attendance');
  const [generatingReport, setGeneratingReport] = useState(false);

  useEffect(() => {
    const fetchReportsData = async () => {
      try {
        setLoading(true);
        // TODO: Connect to the backend API when ready.
        // const response = await fetch('http://localhost:8000/api/reports');
        // const data = await response.json();
        // setReportsData(data);

        // Using mock data for now
        const mockData = {
          reportTypes: [
            { id: 'attendance', name: 'Attendance Report', description: 'Daily, weekly, or monthly attendance summaries' },
            { id: 'performance', name: 'Performance Report', description: 'Employee performance metrics and analytics' },
            { id: 'timesheet', name: 'Timesheet Report', description: 'Detailed time tracking and hours worked' },
            { id: 'department', name: 'Department Report', description: 'Department-wise statistics and comparisons' },
            { id: 'custom', name: 'Custom Report', description: 'Build your own report with custom parameters' }
          ],
          recentReports: [
            {
              id: 1,
              name: 'Monthly Attendance - December 2024',
              type: 'Attendance Report',
              generatedDate: '2024-01-15T10:30:00Z',
              size: '2.3 MB',
              format: 'PDF',
              status: 'Ready'
            },
            {
              id: 2,
              name: 'Department Performance Q4 2024',
              type: 'Performance Report',
              generatedDate: '2024-01-14T14:20:00Z',
              size: '1.8 MB',
              format: 'Excel',
              status: 'Ready'
            },
            {
              id: 3,
              name: 'Weekly Timesheet - Week 2',
              type: 'Timesheet Report',
              generatedDate: '2024-01-13T09:15:00Z',
              size: '956 KB',
              format: 'CSV',
              status: 'Ready'
            },
            {
              id: 4,
              name: 'Branch Comparison Report',
              type: 'Custom Report',
              generatedDate: '2024-01-12T16:45:00Z',
              size: '3.1 MB',
              format: 'PDF',
              status: 'Ready'
            }
          ],
          templates: [
            {
              id: 1,
              name: 'Standard Attendance',
              description: 'Basic attendance report with daily summaries',
              category: 'attendance',
              fields: ['employee_name', 'date', 'check_in', 'check_out', 'hours_worked']
            },
            {
              id: 2,
              name: 'Performance Overview',
              description: 'Comprehensive performance metrics',
              category: 'performance',
              fields: ['employee_name', 'department', 'goals_met', 'rating', 'feedback']
            },
            {
              id: 3,
              name: 'Department Analytics',
              description: 'Department-wise statistics and trends',
              category: 'department',
              fields: ['department', 'total_employees', 'attendance_rate', 'productivity']
            }
          ],
          statistics: {
            totalReports: 147,
            thisMonth: 23,
            pendingReports: 3,
            mostUsedFormat: 'PDF'
          }
        };
        
        setTimeout(() => {
          setReportsData(mockData);
          setLoading(false);
        }, 1000);
        
      } catch (err) {
        setError('Failed to load reports data');
        setLoading(false);
      }
    };

    fetchReportsData();
  }, []);

  const handleGenerateReport = async (reportConfig) => {
    setGeneratingReport(true);
    try {
      // TODO: Connect to the backend API when ready.
      // const response = await fetch('http://localhost:8000/api/reports/generate', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(reportConfig)
      // });
      // const result = await response.json();
      
      // Simulate report generation
      await new Promise(resolve => setTimeout(resolve, 3000));
      
      // Add new report to recent reports
      const newReport = {
        id: Date.now(),
        name: `${reportConfig.name} - ${new Date().toLocaleDateString()}`,
        type: reportConfig.type,
        generatedDate: new Date().toISOString(),
        size: '1.2 MB',
        format: reportConfig.format,
        status: 'Ready'
      };
      
      setReportsData(prev => ({
        ...prev,
        recentReports: [newReport, ...prev.recentReports]
      }));
      
    } catch (err) {
      console.error('Error generating report:', err);
    } finally {
      setGeneratingReport(false);
    }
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
          <div className="text-red-600 text-xl mb-2">Error Loading Reports</div>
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
            
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <FileText className="h-4 w-4" />
                <span>{reportsData.statistics.totalReports} Total Reports</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <Calendar className="h-4 w-4" />
                <span>{reportsData.statistics.thisMonth} This Month</span>
              </div>
            </div>
          </div>
          
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Reports</h1>
            <p className="text-gray-600">Generate comprehensive attendance and performance reports with customizable options</p>
          </div>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Reports</p>
                <p className="text-2xl font-bold text-blue-600">{reportsData.statistics.totalReports}</p>
              </div>
              <FileText className="h-8 w-8 text-blue-500" />
            </div>
          </div>
          
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">This Month</p>
                <p className="text-2xl font-bold text-green-600">{reportsData.statistics.thisMonth}</p>
              </div>
              <Calendar className="h-8 w-8 text-green-500" />
            </div>
          </div>
          
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Pending</p>
                <p className="text-2xl font-bold text-orange-600">{reportsData.statistics.pendingReports}</p>
              </div>
              <Download className="h-8 w-8 text-orange-500" />
            </div>
          </div>
          
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Popular Format</p>
                <p className="text-2xl font-bold text-purple-600">{reportsData.statistics.mostUsedFormat}</p>
              </div>
              <FileText className="h-8 w-8 text-purple-500" />
            </div>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          {/* Report Generator */}
          <div className="lg:col-span-2">
            <ReportGenerator 
              reportTypes={reportsData.reportTypes}
              templates={reportsData.templates}
              onGenerateReport={handleGenerateReport}
              isGenerating={generatingReport}
            />
          </div>
          
          {/* Custom Report Options */}
          <div>
            <CustomReportOptions 
              selectedReportType={selectedReportType}
              onReportTypeChange={setSelectedReportType}
            />
          </div>
        </div>

        {/* Downloadable Reports */}
        <div>
          <DownloadableReports 
            recentReports={reportsData.recentReports}
          />
        </div>
      </div>
    </div>
  );
};

export default Reports;