import { useEffect, useState } from 'react';
import { TimeEntry } from '../types';
import { calculateDuration } from '../utils/timeUtils';
import { TimeEntries } from '../lib/timeEntries';

export const useTimeEntries = () => {
  const [timeEntries, setTimeEntries] = useState<TimeEntry[]>([]);
  const [loading, setLoading] = useState(true);

  async function load() {
    setLoading(true);
    try {
      const rows = await TimeEntries.list();
      setTimeEntries(rows);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, []);

  const addTimeEntry = async (entryData: Omit<TimeEntry, 'id' | 'employeeId' | 'duration'>) => {
    // duration computed server-side; we keep local calc just for optimistic UI if you want
    const created = await TimeEntries.create({ ...entryData, employeeId: '1' });
    setTimeEntries(prev => [created, ...prev]);
  };

  const updateTimeEntry = async (updated: TimeEntry) => {
    const saved = await TimeEntries.update(updated.id, updated);
    setTimeEntries(prev => prev.map(e => (e.id === saved.id ? saved : e)));
  };

  const deleteTimeEntry = async (entryId: string) => {
    await TimeEntries.remove(entryId);
    setTimeEntries(prev => prev.filter(e => e.id !== entryId));
  };

  const toggleSubmitEntry = async (entryId: string) => {
    const current = timeEntries.find(e => e.id === entryId);
    if (!current) return;
    const updated = { ...current, isSubmitted: !current.isSubmitted };
    const saved = await TimeEntries.update(entryId, updated);
    setTimeEntries(prev => prev.map(e => (e.id === entryId ? saved : e)));
  };

  return {
    timeEntries,
    addTimeEntry,
    updateTimeEntry,
    deleteTimeEntry,
    toggleSubmitEntry,
    loading,
    refresh: load,
  };
};
