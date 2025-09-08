import { api } from './api';
import type { Task } from '../types';

function map(t: any): Task {
  return {
    id: String(t.id),
    projectId: String(t.project?.id ?? t.projectId),
    name: t.name,
    description: t.description,
    estimatedHours: t.estimatedHours,
  };
}
export const Tasks = {
  list: () => api.get<any[]>('/tasks').then(arr => arr.map(map)),
};
