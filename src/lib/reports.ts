import { api } from './api';
import type { TimesheetSummary } from '../types';

export const Reports = {
  summary: (employeeId: string, start: string, end: string) =>
    api.get<TimesheetSummary>(`/reports/summary?employeeId=${employeeId}&start=${start}&end=${end}`).then(s => ({
      ...s,
      // backend hours already in hours — your ReportsView divides/uses minutes in places,
      // but it also prints hours directly; we keep backend shape as-is here.
    })),
};
