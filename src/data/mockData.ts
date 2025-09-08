import { Employee, Project, Task, TimeEntry } from '../types';

export const mockEmployee: Employee = {
  id: '1',
  name: 'John Smith',
  email: 'john.smith@company.com',
  department: 'Engineering',
  role: 'Senior Developer',
  hourlyRate: 75
};

export const mockProjects: Project[] = [
  {
    id: '1',
    name: 'E-commerce Platform',
    description: 'Building a new online store platform',
    client: 'Retail Corp',
    isActive: true,
    color: '#2563EB'
  },
  {
    id: '2',
    name: 'Mobile App Development',
    description: 'iOS and Android app for customer engagement',
    client: 'Tech Startup',
    isActive: true,
    color: '#059669'
  },
  {
    id: '3',
    name: 'Database Migration',
    description: 'Legacy system database modernization',
    client: 'Finance Ltd',
    isActive: true,
    color: '#EA580C'
  }
];

export const mockTasks: Task[] = [
  {
    id: '1',
    projectId: '1',
    name: 'Frontend Development',
    description: 'React components and UI implementation',
    estimatedHours: 40
  },
  {
    id: '2',
    projectId: '1',
    name: 'API Integration',
    description: 'Connect frontend with backend services',
    estimatedHours: 20
  },
  {
    id: '3',
    projectId: '2',
    name: 'UI/UX Design',
    description: 'Mobile app interface design and prototyping',
    estimatedHours: 30
  },
  {
    id: '4',
    projectId: '2',
    name: 'Testing & QA',
    description: 'Comprehensive testing across platforms',
    estimatedHours: 25
  },
  {
    id: '5',
    projectId: '3',
    name: 'Schema Design',
    description: 'Database schema planning and optimization',
    estimatedHours: 15
  }
];

export const mockTimeEntries: TimeEntry[] = [
  {
    id: '1',
    employeeId: '1',
    projectId: '1',
    taskId: '1',
    date: '2025-01-20',
    startTime: '09:00',
    endTime: '12:00',
    duration: 180,
    description: 'Working on product listing components',
    isSubmitted: true,
    status: 'approved'
  },
  {
    id: '2',
    employeeId: '1',
    projectId: '1',
    taskId: '2',
    date: '2025-01-20',
    startTime: '13:00',
    endTime: '17:00',
    duration: 240,
    description: 'API integration for user authentication',
    isSubmitted: true,
    status: 'approved'
  },
  {
    id: '3',
    employeeId: '1',
    projectId: '2',
    taskId: '3',
    date: '2025-01-21',
    startTime: '09:30',
    endTime: '12:30',
    duration: 180,
    description: 'Mobile app wireframes and mockups',
    isSubmitted: false,
    status: 'draft'
  }
];