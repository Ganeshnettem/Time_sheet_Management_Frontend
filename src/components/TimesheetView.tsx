import React, { useState } from 'react';
import { TimeEntry, Project, Task } from '../types';
import TimeEntryForm from './TimeEntry/TimeEntryForm';
import TimeEntryCard from './TimeEntry/TimeEntryCard';
import WeeklyView from './TimeEntry/WeeklyView';
import { List, Calendar } from 'lucide-react';

interface TimesheetViewProps {
  timeEntries: TimeEntry[];
  projects: Project[];
  tasks: Task[];
  onAddTimeEntry: (entry: Omit<TimeEntry, 'id' | 'employeeId' | 'duration'>) => void;
  onUpdateTimeEntry: (entry: TimeEntry) => void;
  onDeleteTimeEntry: (entryId: string) => void;
  onToggleSubmit: (entryId: string) => void;
}

const TimesheetView: React.FC<TimesheetViewProps> = ({
  timeEntries,
  projects,
  tasks,
  onAddTimeEntry,
  onUpdateTimeEntry,
  onDeleteTimeEntry,
  onToggleSubmit
}) => {
  const [viewMode, setViewMode] = useState<'list' | 'week'>('list');
  const [isTracking, setIsTracking] = useState(false);

  const handleStartTracking = () => {
    setIsTracking(true);
    // In a real app, this would start a timer and create a time entry
  };

  const handleStopTracking = () => {
    setIsTracking(false);
    // In a real app, this would stop the timer and save the entry
  };

  return (
    <div className="space-y-6">
      <TimeEntryForm
        projects={projects}
        tasks={tasks}
        onSubmit={onAddTimeEntry}
        isTracking={isTracking}
        onStartTracking={handleStartTracking}
        onStopTracking={handleStopTracking}
      />

      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-900">Time Entries</h2>
            <div className="flex items-center space-x-2 bg-gray-100 rounded-lg p-1">
              <button
                onClick={() => setViewMode('list')}
                className={`px-3 py-1 rounded-md font-medium transition-colors flex items-center space-x-2 ${
                  viewMode === 'list'
                    ? 'bg-white text-gray-900 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <List className="w-4 h-4" />
                <span>List</span>
              </button>
              <button
                onClick={() => setViewMode('week')}
                className={`px-3 py-1 rounded-md font-medium transition-colors flex items-center space-x-2 ${
                  viewMode === 'week'
                    ? 'bg-white text-gray-900 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <Calendar className="w-4 h-4" />
                <span>Week</span>
              </button>
            </div>
          </div>
        </div>

        <div className="p-6">
          {viewMode === 'week' ? (
            <WeeklyView timeEntries={timeEntries} projects={projects} tasks={tasks} />
          ) : (
            <div className="space-y-4">
              {timeEntries.length === 0 ? (
                <div className="text-center py-12">
                  <Calendar className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                  <p className="text-gray-500">No time entries yet</p>
                  <p className="text-gray-400 text-sm">Add your first time entry above</p>
                </div>
              ) : (
                timeEntries
                  .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
                  .map(entry => {
                    const project = projects.find(p => p.id === entry.projectId);
                    const task = tasks.find(t => t.id === entry.taskId);
                    
                    if (!project || !task) return null;

                    return (
                      <TimeEntryCard
                        key={entry.id}
                        entry={entry}
                        project={project}
                        task={task}
                        onEdit={onUpdateTimeEntry}
                        onDelete={onDeleteTimeEntry}
                        onToggleSubmit={onToggleSubmit}
                      />
                    );
                  })
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TimesheetView;