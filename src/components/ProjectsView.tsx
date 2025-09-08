import React from 'react';
import { Project, Task, TimeEntry } from '../types';
import ProjectCard from './Projects/ProjectCard';
import { Calendar } from 'lucide-react';

interface ProjectsViewProps {
  projects: Project[];
  tasks: Task[];
  timeEntries: TimeEntry[];
}

const ProjectsView: React.FC<ProjectsViewProps> = ({ projects, tasks, timeEntries }) => {
  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center space-x-2">
          <Calendar className="w-6 h-6" />
          <span>Projects & Tasks</span>
        </h2>

        {projects.length === 0 ? (
          <div className="text-center py-12">
            <Calendar className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500">No projects available</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map(project => (
              <ProjectCard
                key={project.id}
                project={project}
                tasks={tasks}
                timeEntries={timeEntries}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProjectsView;