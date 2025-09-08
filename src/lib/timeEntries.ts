import { api } from './api';
import type { TimeEntry } from '../types';

// ensure "HH:mm" -> "HH:mm:ss"
const withSeconds = (t: string) => (t.length === 5 ? `${t}:00` : t);

function mapFromBackend(e: any): TimeEntry {
  return {
    id: String(e.id),
    employeeId: String(e.employee.id),
    projectId: String(e.project.id),
    taskId: String(e.task.id),
    date: e.date,                  // 'YYYY-MM-DD'
    startTime: e.startTime.slice(0, 5), // 'HH:mm:ss' -> 'HH:mm' for the UI inputs
    endTime: e.endTime.slice(0, 5),
    duration: Math.round((e.duration ?? 0) * 60), // backend hours -> minutes
    description: e.notes ?? '',
    isSubmitted: e.isSubmitted,
    status: e.status,
  };
}

type TimeEntryRequest = {
  employeeId: number;
  projectId: number;
  taskId: number;
  date: string;        // 'YYYY-MM-DD'
  startTime: string;   // 'HH:mm:ss'
  endTime: string;     // 'HH:mm:ss'
  notes?: string;
  billable: boolean;
  isSubmitted: boolean;
};

function toBackendPayload(front: Omit<TimeEntry, 'id' | 'duration'>): TimeEntryRequest {
  return {
    employeeId: Number(front.employeeId),
    projectId: Number(front.projectId),
    taskId: Number(front.taskId),
    date: front.date,
    startTime: withSeconds(front.startTime),
    endTime: withSeconds(front.endTime),
    notes: front.description ?? '',
    billable: true,
    isSubmitted: front.isSubmitted,
  };
}

export const TimeEntries = {
  list: () => api.get<any[]>('/time-entries').then(arr => arr.map(mapFromBackend)),
  create: (e: Omit<TimeEntry, 'id' | 'employeeId' | 'duration'> & { employeeId?: string }) => {
    const payload = toBackendPayload({ ...e, employeeId: e.employeeId ?? '1' } as any);
    return api.post<any>('/time-entries', payload).then(mapFromBackend);
  },
  update: (id: string, e: Omit<TimeEntry, 'id' | 'duration'>) => {
    const payload = toBackendPayload(e);
    return api.put<any>(`/time-entries/${id}`, payload).then(mapFromBackend);
  },
  remove: (id: string) => api.del<void>(`/time-entries/${id}`),
};
