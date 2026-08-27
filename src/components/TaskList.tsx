import React, { useState } from 'react';
import type {
    TaskListProps,
    TaskStatus,
} from '../types';
import { TaskItem } from './TaskItem';
import { TaskFilter } from './TaskFilter';

export const TaskList: React.FC<TaskListProps> = ({
    tasks,
    onStatusChange,
    onDelete,
}) => {
    const [filters, setFilters] = useState<{
        status?: TaskStatus;
        priority?: 'low' | 'medium' | 'high';
    }>({});

    const filteredTasks = tasks.filter((task) => {
        const matchesStatus = 
        !filters.status || task.status === filters.status;

        const matchesPriority =
        !filters.priority || task.priority === filters.priority;

        return matchesStatus && matchesPriority;
    });

    const handleFilterChange = (newFilters: {
        status?: TaskStatus;
        priority?: 'low' | 'medium' | 'high';
    }): void => {
        setFilters(newFilters);
    };

    return (
        <div>
            <TaskFilter onFilterChange={handleFilterChange} />

            {filteredTasks.length > 0 ? (
                <div>
                    {filteredTasks.map((task) => (
                        <TaskItem
                            key={task.id}
                            task={task}
                            onStatusChange={onStatusChange}
                            onDelete={onDelete}
                        />
                    ))}
                </div>
            ) : (
                <p className="text-center text-gray-500 py-8">
                    No tasks match the selected filters.
                </p>
            )}
        </div>
    );
};