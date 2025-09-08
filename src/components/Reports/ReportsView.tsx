import React from 'react';
import { BarChart3, Download, Calendar, Clock, TrendingUp, DollarSign } from 'lucide-react';
import { TimeEntry, Project, Task, Employee } from '../../types';
import { formatDuration } from '../../utils/timeUtils';

interface ReportsViewProps {
  timeEntries: TimeEntry[];
  projects: Project[];
  tasks: Task[];
  employee: Employee;
}

const ReportsView: React.FC<ReportsViewProps> = ({ timeEntries, projects, tasks, employee }) => {
  const approvedEntries = timeEntries.filter(entry => entry.status === 'approved');
  const totalMinutes = approvedEntries.reduce((sum, entry) => sum + entry.duration, 0);
  const totalHours = totalMinutes / 60;
  const totalEarnings = totalHours * employee.hourlyRate;

  const projectBreakdown = projects.map(project => {
    const projectMinutes = approvedEntries
      .filter(entry => entry.projectId === project.id)
      .reduce((sum, entry) => sum + entry.duration, 0);
    
    return {
      name: project.name,
      hours: projectMinutes / 60,
      minutes: projectMinutes,
      color: project.color,
      percentage: totalMinutes > 0 ? (projectMinutes / totalMinutes) * 100 : 0
    };
  }).filter(project => project.minutes > 0);

  const thisWeekEntries = timeEntries.filter(entry => {
    const entryDate = new Date(entry.date);
    const today = new Date();
    const weekStart = new Date(today);
    weekStart.setDate(today.getDate() - today.getDay() + 1);
    const weekEnd = new Date(weekStart);
    weekEnd.setDate(weekStart.getDate() + 6);
    
    return entryDate >= weekStart && entryDate <= weekEnd;
  });

  const thisWeekHours = thisWeekEntries.reduce((sum, entry) => sum + entry.duration, 0) / 60;
  const averageDailyHours = thisWeekHours / 7;

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center space-x-2">
          <BarChart3 className="w-6 h-6" />
          <span>Time Reports</span>
        </h2>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
            <div className="flex items-center space-x-2 mb-2">
              <Clock className="w-5 h-5 text-blue-600" />
              <span className="text-sm font-medium text-blue-800">Total Hours</span>
            </div>
            <p className="text-2xl font-bold text-blue-900">{formatDuration(totalMinutes)}</p>
          </div>

          <div className="bg-green-50 rounded-lg p-4 border border-green-200">
            <div className="flex items-center space-x-2 mb-2">
              <DollarSign className="w-5 h-5 text-green-600" />
              <span className="text-sm font-medium text-green-800">Earnings</span>
            </div>
            <p className="text-2xl font-bold text-green-900">${totalEarnings.toFixed(2)}</p>
          </div>

          <div className="bg-purple-50 rounded-lg p-4 border border-purple-200">
            <div className="flex items-center space-x-2 mb-2">
              <Calendar className="w-5 h-5 text-purple-600" />
              <span className="text-sm font-medium text-purple-800">This Week</span>
            </div>
            <p className="text-2xl font-bold text-purple-900">{formatDuration(thisWeekEntries.reduce((sum, entry) => sum + entry.duration, 0))}</p>
          </div>

          <div className="bg-orange-50 rounded-lg p-4 border border-orange-200">
            <div className="flex items-center space-x-2 mb-2">
              <TrendingUp className="w-5 h-5 text-orange-600" />
              <span className="text-sm font-medium text-orange-800">Daily Average</span>
            </div>
            <p className="text-2xl font-bold text-orange-900">{formatDuration(averageDailyHours * 60)}</p>
          </div>
        </div>

        {/* Project Breakdown */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Project Breakdown</h3>
            <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors flex items-center space-x-2">
              <Download className="w-4 h-4" />
              <span>Export Report</span>
            </button>
          </div>

          {projectBreakdown.length > 0 ? (
            <div className="space-y-4">
              {projectBreakdown.map(project => (
                <div key={project.name} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-3">
                      <div 
                        className="w-3 h-3 rounded-full" 
                        style={{ backgroundColor: project.color }}
                      ></div>
                      <span className="font-medium text-gray-900">{project.name}</span>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-gray-900">{formatDuration(project.minutes)}</p>
                      <p className="text-sm text-gray-500">{project.percentage.toFixed(1)}%</p>
                    </div>
                  </div>
                  
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="h-2 rounded-full transition-all duration-500"
                      style={{ 
                        backgroundColor: project.color,
                        width: `${project.percentage}%`
                      }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <BarChart3 className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-500">No time entries found</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ReportsView;