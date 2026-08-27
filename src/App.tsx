import { useState } from 'react';
import { TaskList } from './components/TaskList';
import type { Task, TaskStatus } from './types';

const initialTasks: Task[] = [
  {
    id: '1',
    title: 'Touch Grass',
    description: 'Step away from the computer and spend at least 30 minutes outside.',
    status: 'in-progress',
    priority: 'high',
    dueDate: '2026-08-28'
  },
  {
    id: '2',
    title: 'Build Something Cool in React',
    description: 'Take what I learned this week and create another fun personal project as practice.',
    status: 'in-progress',
    priority: 'medium',
    dueDate: '2026-08-30',
  },
  {
    id: '3',
    title: 'Review TypeScript',
    description: 'Review interfaces, types, and React component props.',
    status: 'completed',
    priority: 'low',
    dueDate: '2026-08-27',
  },
  {
    id: '4',
    title: 'Invest',
    description: 'Put money aside for future self.',
    status: 'pending',
    priority: 'high',
    dueDate: '2026-09-01',
  },
];

function App() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);

  const handleStatusChange = (
    taskId: string,
    newStatus: TaskStatus
  ): void => {
    setTasks((currentTasks) => 
      currentTasks.map((task) => 
        task.id === taskId
          ? {...task, status: newStatus }
          : task
      )
    );
  };


  const handleDelete = (taskId: string): void => {
    setTasks((currentTasks) =>
      currentTasks.filter((task) => task.id !== taskId)
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 via-white to-purple-50 px-4 py-10 sm:px-6">
      <div className="max-w-5xl mx-auto">
        <p className="text-sm font-semibold uppercase tracking-widest text-violet-500 mb-3">
          Productivity Tool
        </p>
        <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-3">
          Task Manager
        </h1>

        <p className="text-gray-500 max-w-xl mx-auto">
          Organize your tasks, track your progress, and stay on top of your priorities.
        </p>

      <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl border-white p-5 sm:p-8">
        <TaskList
          tasks={tasks}
          onStatusChange={handleStatusChange}
          onDelete={handleDelete}
        />
      </div>

      </div>
    </div>
  );
}

export default App;