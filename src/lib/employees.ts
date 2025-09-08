import { api } from './api';
import type { Employee } from '../types';

export const Employees = {
  list: () =>
    api.get<any[]>('/employees').then(rows =>
      rows.map(e => ({ ...e, id: String(e.id) })) as Employee[]
    ),
  update: (id: string, e: Employee) =>
    api.put<any>(`/employees/${id}`, {
      name: e.name,
      email: e.email,
      department: e.department,
      role: e.role,
      hourlyRate: e.hourlyRate
    }).then(res => ({ ...res, id: String(res.id) }) as Employee),
};
