import { api } from './api';
import type { Project } from '../types';

function map(p: any): Project {
  return {
    id: String(p.id),
    name: p.name,
    description: p.description,
    client: p.client,
    isActive: p.isActive,
    color: p.color,
  };
}
export const Projects = {
  list: () => api.get<any[]>('/projects').then(arr => arr.map(map)),
};
