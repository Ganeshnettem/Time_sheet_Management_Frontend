export interface Employee {
  id: string;
  name: string;
  email: string;
  department: string;
  role: string;
  hourlyRate: number;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  client: string;
  isActive: boolean;
  color: string;
}

export interface Task {
  id: string;
  projectId: string;
  name: string;
  description: string;
  estimatedHours: number;
}

export interface TimeEntry {
  id: string;
  employeeId: string;
  projectId: string;
  taskId: string;
  date: string;
  startTime: string;
  endTime: string;
  duration: number; // in minutes
  description: string;
  isSubmitted: boolean;
  status: 'draft' | 'submitted' | 'approved' | 'rejected';
}

export interface TimesheetSummary {
  totalHours: number;
  regularHours: number;
  overtimeHours: number;
  projectBreakdown: Array<{
    projectId: string;
    projectName: string;
    hours: number;
    color: string;
  }>;
}