import React from 'react';
import type { TaskFilterProps, TaskPriority, TaskStatus } from '../types';

export const TaskFilter: React.FC<TaskFilterProps> = ({
    onFilterChange,
}) => {
    const handleStatusChange = (
        event: React.ChangeEvent<HTMLSelectElement>
    ): void => {
        const value = event.target.value;

        onFilterChange({
            status: value ? (value as TaskStatus) : undefined,
        });
    };

    const handlePriorityChange = (
        event: React.ChangeEvent<HTMLSelectElement>
    ): void => {
        const value = event.target.value;

        onFilterChange({
            priority: value ? (value as TaskPriority) : undefined,
        });
    };

    return (
        <div className="flex flex-wrap gap-4 mb-6 p-4 bg-gray-50 rounded-2xl border border-gray-100">
            <div>
                <label 
                    htmlFor="status-filter"
                    className="block text-sm font-medium text-gray-700 mb-1"
                    >
                    Filter by Status
                </label>

                <select 
                    id="status-filter"
                    onChange={handleStatusChange}
                    className="border border-gray-300 rounded-md px-3 py-2"
                    >
                    <option value="">All Statuses</option>
                    <option value="pending">Pending</option>
                    <option value="in-progress">In Progress</option>
                    <option value="completed">Completed</option>
                </select>
            </div>

            <div>
                <label 
                    htmlFor="priority_filter"
                    className="block text-sm font-medium text-gray-700 mb-1"
                    >
                    Filter by Priority
                </label>

                <select 
                    id="priority-filter"
                    onChange={handlePriorityChange}
                    className="border border-gray-200 bg-white rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-violet-300"
                    >

                    <option value="">All Priorities</option>
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                </select>
            </div>
        </div>
    );
};