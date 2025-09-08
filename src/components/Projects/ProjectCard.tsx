import React from 'react';
import { Users, Clock, Calendar } from 'lucide-react';
import { Project, Task, TimeEntry } from '../../types';
import { formatDuration } from '../../utils/timeUtils';

interface ProjectCardProps {
  project: Project;
  tasks: Task[];
  timeEntries: TimeEntry[];
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, tasks, timeEntries }) => {
  const projectTasks = tasks.filter(task => task.projectId === project.id);
  const projectEntries = timeEntries.filter(entry => entry.projectId === project.id);
  const totalHours = projectEntries.reduce((sum, entry) => sum + entry.duration, 0);
  const estimatedHours = projectTasks.reduce((sum, task) => sum + task.estimatedHours, 0) * 60;

  const progress = estimatedHours > 0 ? Math.min((totalHours / estimatedHours) * 100, 100) : 0;

  return (
    <div className="bg-white rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-all duration-200 p-6">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center space-x-2 mb-2">
            <div 
              className="w-4 h-4 rounded-full" 
              style={{ backgroundColor: project.color }}
            ></div>
            <h3 className="text-lg font-semibold text-gray-900">{project.name}</h3>
          </div>
          <p className="text-gray-600 text-sm mb-2">{project.description}</p>
          <p className="text-gray-500 text-sm">Client: {project.client}</p>
        </div>
        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
          project.isActive 
            ? 'bg-green-100 text-green-800' 
            : 'bg-gray-100 text-gray-800'
        }`}>
          {project.isActive ? 'Active' : 'Inactive'}
        </span>
      </div>

      <div className="space-y-4">
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-1 text-gray-500 mb-1">
              <Users className="w-4 h-4" />
              <span className="text-xs">Tasks</span>
            </div>
            <p className="text-lg font-semibold text-gray-900">{projectTasks.length}</p>
          </div>
          
          <div className="text-center">
            <div className="flex items-center justify-center space-x-1 text-gray-500 mb-1">
              <Clock className="w-4 h-4" />
              <span className="text-xs">Logged</span>
            </div>
            <p className="text-lg font-semibold text-gray-900">{formatDuration(totalHours)}</p>
          </div>
          
          <div className="text-center">
            <div className="flex items-center justify-center space-x-1 text-gray-500 mb-1">
              <Calendar className="w-4 h-4" />
              <span className="text-xs">Estimated</span>
            </div>
            <p className="text-lg font-semibold text-gray-900">{formatDuration(estimatedHours)}</p>
          </div>
        </div>

        <div>
          <div className="flex justify-between text-sm mb-2">
            <span className="text-gray-600">Progress</span>
            <span className="font-medium text-gray-900">{Math.round(progress)}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="h-2 rounded-full transition-all duration-500"
              style={{ 
                backgroundColor: project.color,
                width: `${progress}%`
              }}
            ></div>
          </div>
        </div>

        {projectTasks.length > 0 && (
          <div>
            <p className="text-sm font-medium text-gray-700 mb-2">Tasks:</p>
            <div className="space-y-1">
              {projectTasks.slice(0, 3).map(task => (
                <div key={task.id} className="text-sm text-gray-600 truncate">
                  • {task.name}
                </div>
              ))}
              {projectTasks.length > 3 && (
                <div className="text-sm text-gray-500">
                  +{projectTasks.length - 3} more tasks
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProjectCard;