import React from 'react';
import type { TaskItemProps, TaskStatus } from '../types';

export const TaskItem: React.FC<TaskItemProps> = ({
    task,
    onStatusChange,
    onDelete,
}) => {
    const handleStatusChange = (
        event: React.ChangeEvent<HTMLSelectElement>
    ): void => {
        onStatusChange(task.id, event.target.value as TaskStatus);
    };

    return (
        <div className="p-5 bg-white rounded-2xl border border-gray-100 shadow-sm mb-4 hover:shadow-md transition-shadow duration-200">
            <div className="flex justify-between items-start gap-4">
                <div>
                    <h3 className="text-lg font-bold text-gray-900">
                        {task.title}
                    </h3>

                    <p className="text-gray-600 mt-1">
                        {task.description}
                    </p>
                </div>

                <span
                    className={`px-3 py-1 rounded-full text-sm font-medium ${
                        task.priority === 'high'
                            ? 'bg-red-100 text-red-700'
                            : task.priority === 'medium'
                            ? 'bg-yellow-100 text-yellow-700'
                            : 'bg-green-100 text-green-700'
                    }`}
                >
                    {task.priority}
                </span>
            </div>

            <div className="flex flex-wrap items-center gap-4 mt-4">
                <div>
                    <label 
                    htmlFor={`status-${task.id}`}
                    className="text-sm font-medium text-gray-700 mr-2"
                    >
                        Status:
                    </label>

                    <select 
                    id={`status-${task.id}`}
                    value={task.status}
                    onChange={handleStatusChange}
                    className="border border-gray-300 rounded-md px-3 py-2"                    
                    >
                        <option value="pending">Pending</option>
                        <option value="in-progress">In Progress</option>
                        <option value="completed">Completed</option>
                    </select>
                </div>

                <p className="text-sm text-gray-500">
                Due: {task.dueDate}
                </p>

                <button
                onClick={() => onDelete(task.id)}
                className="px-3 py-2 bg-red-500 text-white rounded-md hover:bg-red-600"
                >
                    Delete
                </button>
            </div>
            
            {task.status === 'completed' && (
                <p className="mt-3 text-sm font-medium text-green-600">
                    This task is completed!
                </p>
            )}
            
        </div>
    );
};