import React from 'react';
import { Clock, Calendar, Edit2, Trash2, CheckCircle, XCircle, AlertCircle } from 'lucide-react';
import { TimeEntry, Project, Task } from '../../types';
import { formatDuration, formatTime, formatDate } from '../../utils/timeUtils';

interface TimeEntryCardProps {
  entry: TimeEntry;
  project: Project;
  task: Task;
  onEdit: (entry: TimeEntry) => void;
  onDelete: (entryId: string) => void;
  onToggleSubmit: (entryId: string) => void;
}

const TimeEntryCard: React.FC<TimeEntryCardProps> = ({
  entry,
  project,
  task,
  onEdit,
  onDelete,
  onToggleSubmit
}) => {
  const getStatusConfig = (status: TimeEntry['status']) => {
    switch (status) {
      case 'approved':
        return {
          icon: CheckCircle,
          color: 'text-green-600',
          bg: 'bg-green-50',
          border: 'border-green-200',
          label: 'Approved'
        };
      case 'rejected':
        return {
          icon: XCircle,
          color: 'text-red-600',
          bg: 'bg-red-50',
          border: 'border-red-200',
          label: 'Rejected'
        };
      case 'submitted':
        return {
          icon: AlertCircle,
          color: 'text-yellow-600',
          bg: 'bg-yellow-50',
          border: 'border-yellow-200',
          label: 'Pending'
        };
      default:
        return {
          icon: Edit2,
          color: 'text-gray-600',
          bg: 'bg-gray-50',
          border: 'border-gray-200',
          label: 'Draft'
        };
    }
  };

  const statusConfig = getStatusConfig(entry.status);
  const StatusIcon = statusConfig.icon;

  return (
    <div className="bg-white rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-all duration-200 p-4">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center space-x-3 mb-2">
            <div 
              className="w-3 h-3 rounded-full" 
              style={{ backgroundColor: project.color }}
            ></div>
            <h3 className="font-medium text-gray-900">{project.name}</h3>
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusConfig.bg} ${statusConfig.color} ${statusConfig.border} border`}>
              <StatusIcon className="w-3 h-3 inline mr-1" />
              {statusConfig.label}
            </span>
          </div>
          
          <p className="text-sm text-gray-600 mb-1">{task.name}</p>
          
          <div className="flex items-center space-x-4 text-sm text-gray-500 mb-3">
            <div className="flex items-center space-x-1">
              <Calendar className="w-4 h-4" />
              <span>{formatDate(entry.date)}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Clock className="w-4 h-4" />
              <span>{formatTime(entry.startTime)} - {formatTime(entry.endTime)}</span>
            </div>
            <div className="font-medium text-blue-600">
              {formatDuration(entry.duration)}
            </div>
          </div>
          
          {entry.description && (
            <p className="text-sm text-gray-700 mb-3">{entry.description}</p>
          )}
        </div>

        <div className="flex items-center space-x-2 ml-4">
          {entry.status === 'draft' && (
            <>
              <button
                onClick={() => onEdit(entry)}
                className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                title="Edit entry"
              >
                <Edit2 className="w-4 h-4" />
              </button>
              <button
                onClick={() => onDelete(entry.id)}
                className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                title="Delete entry"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </>
          )}
        </div>
      </div>

      {entry.status === 'draft' && (
        <div className="mt-4 pt-4 border-t border-gray-100">
          <button
            onClick={() => onToggleSubmit(entry.id)}
            className="w-full px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors"
          >
            Submit for Approval
          </button>
        </div>
      )}
    </div>
  );
};

export default TimeEntryCard;