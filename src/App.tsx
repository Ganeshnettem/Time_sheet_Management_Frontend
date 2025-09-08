import React, { useEffect, useState } from 'react';
import Header from './components/Header';
import TimesheetView from './components/TimesheetView';
import ProjectsView from './components/ProjectsView';
import ReportsView from './components/Reports/ReportsView';
import ProfileView from './components/Profile/ProfileView';
import { useTimeEntries } from './hooks/useTimeEntries';
import { Employee, Project, Task } from './types';
import { Employees } from './lib/employees';
import { Projects } from './lib/projects';
import { Tasks } from './lib/tasks';

const CURRENT_EMP_ID_KEY = 'currentEmployeeId';

function App() {
  const [currentView, setCurrentView] = useState('timesheet');
  const { timeEntries, addTimeEntry, updateTimeEntry, deleteTimeEntry, toggleSubmitEntry } = useTimeEntries();

  const [employee, setEmployee] = useState<Employee | null>(null);
  const [projects, setProjects] = useState<Project[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const [emps, projs, tks] = await Promise.all([
          Employees.list(),
          Projects.list(),
          Tasks.list(),
        ]);

        // Try to keep previously selected employee from localStorage
        const savedId = localStorage.getItem(CURRENT_EMP_ID_KEY);
        let current: Employee | null = null;

        if (savedId) {
          const found = emps.find(e => e.id === savedId);
          if (found) current = found;
        }

        // If not found/persisted, pick the first employee if any
        if (!current && emps.length > 0) {
          current = emps[0];
          localStorage.setItem(CURRENT_EMP_ID_KEY, current.id);
        }

        setEmployee(current);   // may be null if DB has no employees yet
        setProjects(projs);
        setTasks(tks);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  // Persist profile changes to backend, then update local state and remember id
  async function saveEmployee(updated: Employee) {
    if (!updated?.id) return;
    const saved = await Employees.update(updated.id, updated);
    setEmployee(saved);
    localStorage.setItem(CURRENT_EMP_ID_KEY, saved.id);
  }

  const renderCurrentView = () => {
    if (!employee) {
      return (
        <div className="rounded-md border p-4 bg-white">
          <h2 className="text-lg font-semibold mb-2">No employees found</h2>
          <p className="text-sm text-gray-600">
            Please create an employee via API/DB seeding first. Once an employee exists, the app will
            auto-select the first one as the current user (until login is implemented).
          </p>
        </div>
      );
    }

    switch (currentView) {
      case 'timesheet':
        return (
          <TimesheetView
            timeEntries={timeEntries}
            projects={projects}
            tasks={tasks}
            onAddTimeEntry={addTimeEntry}
            onUpdateTimeEntry={updateTimeEntry}
            onDeleteTimeEntry={deleteTimeEntry}
            onToggleSubmit={toggleSubmitEntry}
          />
        );
      case 'projects':
        return <ProjectsView projects={projects} tasks={tasks} timeEntries={timeEntries} />;
      case 'reports':
        return <ReportsView timeEntries={timeEntries} projects={projects} tasks={tasks} employee={employee} />;
      case 'profile':
        return <ProfileView employee={employee} onUpdateEmployee={saveEmployee} timeEntries={timeEntries} projects={projects} />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header
        currentView={currentView}
        onViewChange={setCurrentView}
        employeeName={employee?.name ?? '...'}
      />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {loading ? <div>Loading…</div> : renderCurrentView()}
      </main>
    </div>
  );
}

export default App;