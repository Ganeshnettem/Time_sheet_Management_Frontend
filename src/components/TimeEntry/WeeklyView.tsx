import React from 'react';
import { Calendar, ChevronLeft, ChevronRight } from 'lucide-react';
import { TimeEntry, Project, Task } from '../../types';
import { formatDuration, getCurrentWeekDates, isToday, getWeekTotal } from '../../utils/timeUtils';

interface WeeklyViewProps {
  timeEntries: TimeEntry[];
  projects: Project[];
  tasks: Task[];
}

const WeeklyView: React.FC<WeeklyViewProps> = ({ timeEntries, projects, tasks }) => {
  const weekDates = getCurrentWeekDates();
  const weekTotal = getWeekTotal(timeEntries, weekDates);

  const getEntriesForDate = (date: string) => {
    return timeEntries.filter(entry => entry.date === date);
  };

  const getDailyTotal = (date: string) => {
    return getEntriesForDate(date).reduce((total, entry) => total + entry.duration, 0);
  };

  const getProjectName = (projectId: string) => {
    return projects.find(p => p.id === projectId)?.name || 'Unknown Project';
  };

  const getTaskName = (taskId: string) => {
    return tasks.find(t => t.id === taskId)?.name || 'Unknown Task';
  };

  const dayNames = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200">
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900 flex items-center space-x-2">
            <Calendar className="w-5 h-5" />
            <span>Weekly Overview</span>
          </h2>
          <div className="flex items-center space-x-4">
            <div className="text-sm text-gray-600">
              Week Total: <span className="font-semibold text-blue-600">{formatDuration(weekTotal)}</span>
            </div>
            <div className="flex items-center space-x-2">
              <button className="p-1 hover:bg-gray-100 rounded-lg transition-colors">
                <ChevronLeft className="w-5 h-5 text-gray-600" />
              </button>
              <button className="p-1 hover:bg-gray-100 rounded-lg transition-colors">
                <ChevronRight className="w-5 h-5 text-gray-600" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6">
        <div className="grid grid-cols-1 lg:grid-cols-7 gap-4">
          {weekDates.map((date, index) => {
            const dayEntries = getEntriesForDate(date);
            const dailyTotal = getDailyTotal(date);
            const dayName = dayNames[index];

            return (
              <div
                key={date}
                className={`border border-gray-200 rounded-lg p-4 transition-all duration-200 hover:shadow-md ${
                  isToday(date) ? 'bg-blue-50 border-blue-300' : 'bg-gray-50'
                }`}
              >
                <div className="text-center mb-3">
                  <p className={`font-medium ${isToday(date) ? 'text-blue-700' : 'text-gray-900'}`}>
                    {dayName}
                  </p>
                  <p className="text-sm text-gray-600">
                    {new Date(date).getDate()}
                  </p>
                  {dailyTotal > 0 && (
                    <p className={`text-sm font-semibold mt-1 ${
                      isToday(date) ? 'text-blue-600' : 'text-gray-700'
                    }`}>
                      {formatDuration(dailyTotal)}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  {dayEntries.map(entry => {
                    const project = projects.find(p => p.id === entry.projectId);
                    return (
                      <div
                        key={entry.id}
                        className="bg-white rounded-lg p-2 border border-gray-200 shadow-sm"
                      >
                        <div className="flex items-center space-x-2 mb-1">
                          <div 
                            className="w-2 h-2 rounded-full" 
                            style={{ backgroundColor: project?.color }}
                          ></div>
                          <p className="text-xs font-medium text-gray-900 truncate">
                            {getProjectName(entry.projectId)}
                          </p>
                        </div>
                        <p className="text-xs text-gray-600 truncate">
                          {getTaskName(entry.taskId)}
                        </p>
                        <p className="text-xs font-medium text-blue-600 mt-1">
                          {formatDuration(entry.duration)}
                        </p>
                      </div>
                    );
                  })}
                  
                  {dayEntries.length === 0 && (
                    <div className="text-center py-4">
                      <p className="text-xs text-gray-400">No entries</p>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default WeeklyView;